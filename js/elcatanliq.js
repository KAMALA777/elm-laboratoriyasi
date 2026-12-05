// Bu fayl bütün saytda işləyən əlçatanlıq panelini idarə edir: böyük şrift, kontrast, qaranlıq rejim, disleksiya şrifti, sadə rejim, sakit rejim, səsli oxuma və addım-addım bələdçi.
// Ayarlar brauzerdə (localStorage) saxlanılır, istifadəçi daxil olubsa, bazaya da yazılır.
(function () {
  var ACAR = "elm_ayarlar";
  var STANDART = { font_scale: 100, high_contrast: false, dark_mode: null, dyslexia_font: false, simple_mode: false, calm_mode: false, tts_enabled: false, beledci: false, tts_dil: "az" };
  var ayar = Object.assign({}, STANDART);
  try { Object.assign(ayar, JSON.parse(localStorage.getItem(ACAR) || "{}")); } catch (e) {}

  var cihazQaranliq = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)");
  var cihazSakit = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");

  // Ayarları <html> elementinə sinif kimi tətbiq edir
  function tetbiq() {
    var h = document.documentElement;
    h.classList.toggle("srift-125", ayar.font_scale === 125);
    h.classList.toggle("srift-150", ayar.font_scale === 150);
    h.classList.toggle("kontrast", !!ayar.high_contrast);
    var qaranliq = ayar.dark_mode == null ? !!(cihazQaranliq && cihazQaranliq.matches) : ayar.dark_mode;
    h.classList.toggle("qaranliq", qaranliq && !ayar.high_contrast);
    h.classList.toggle("disleksiya", !!ayar.dyslexia_font);
    h.classList.toggle("sakit", !!ayar.calm_mode);
    h.classList.toggle("tts", !!ayar.tts_enabled);
    h.classList.toggle("sade-umumi", !!ayar.simple_mode);
  }
  tetbiq(); // səhifə çəkilməmişdən əvvəl (titrəmə olmasın)
  if (cihazQaranliq && cihazQaranliq.addEventListener) cihazQaranliq.addEventListener("change", tetbiq);

  var bazaTaymer = null;
  function deyis(acar, deyer) {
    ayar[acar] = deyer;
    localStorage.setItem(ACAR, JSON.stringify(ayar));
    tetbiq();
    panelYenile();
    document.dispatchEvent(new CustomEvent("elm:ayar", { detail: { acar: acar, deyer: deyer } }));
    // Daxil olmuş istifadəçi üçün bazaya yazılır (tez-tez dəyişəndə bir dəfə)
    if (window.DB && DB.cari()) {
      clearTimeout(bazaTaymer);
      bazaTaymer = setTimeout(function () { DB.ayarYaz(ayar); }, 600);
    }
  }

  // Bir neçə ayarı birdən dəyişir (məs. inklüziv bölmədəki "Bu ayarları aç" düyməsi): {font_scale: 150, high_contrast: true}
  function toplu(deyisiklik) {
    Object.keys(deyisiklik).forEach(function (k) { ayar[k] = deyisiklik[k]; });
    var acarlar = Object.keys(deyisiklik);
    deyis(acarlar[0], deyisiklik[acarlar[0]]); // yaddaşa yazır, tətbiq edir, bazaya göndərir
    document.dispatchEvent(new CustomEvent("elm:ayar", { detail: { acar: "hamisi" } }));
  }

  // ---- Səsli oxuma (Web Speech API) ----
  var sesler = [];
  var trXeberdarliq = false;
  function sesleriYukle() { if (window.speechSynthesis) sesler = speechSynthesis.getVoices(); }
  if (window.speechSynthesis) { sesleriYukle(); speechSynthesis.onvoiceschanged = sesleriYukle; }

  // Səsli oxuma dili: az (Azərbaycan), en (ingilis), ru (rus)
  var DILLER = { az: ["az", "Azərbaycan dili", "az-AZ"], en: ["en", "English", "en-US"], ru: ["ru", "Русский", "ru-RU"] };
  function dil() { return DILLER[ayar.tts_dil] ? ayar.tts_dil : "az"; }
  function sesSec() {
    var d = dil();
    var s = sesler.find(function (v) { return v.lang.toLowerCase().indexOf(d) === 0; });
    if (s) return s;
    if (d !== "az") { if (!trXeberdarliq) { trXeberdarliq = true; window.toast && toast("Cihazda " + DILLER[d][1] + " səsi tapılmadı. Cihazın dil ayarlarından səs əlavə edin."); } return null; }
    var tr = sesler.find(function (v) { return /^tr/i.test(v.lang); });
    if (tr && !trXeberdarliq) { trXeberdarliq = true; window.toast && toast("Cihazda Azərbaycan səsi tapılmadı, türk səsi istifadə olunur."); }
    return tr || null;
  }
  // İngilis və rus dilində oxuyanda mətnin tərcüməsi (varsa) oxunur: window.TERCUME["az mətn"] = { en: "...", ru: "..." }
  function tercume(metn) {
    var d = dil();
    if (d === "az" || !window.TERCUME) return metn;
    var t = TERCUME[metn];
    return t && t[d] ? t[d] : metn;
  }

  var oxuyanDugme = null;
  function oxu(metn, dugme) {
    if (!window.speechSynthesis) { window.toast && toast("Bu brauzer səsli oxumanı dəstəkləmir.", "xeta"); return; }
    var eyni = oxuyanDugme && oxuyanDugme === dugme;
    speechSynthesis.cancel();
    if (oxuyanDugme) oxuyanDugme.classList.remove("oxuyur");
    oxuyanDugme = null;
    if (eyni || !metn) return; // ikinci basış dayandırır
    var u = new SpeechSynthesisUtterance(tercume(metn));
    var s = sesSec();
    if (s) { u.voice = s; u.lang = s.lang; } else u.lang = DILLER[dil()][2];
    u.rate = 0.95;
    if (dugme) { dugme.classList.add("oxuyur"); oxuyanDugme = dugme; }
    u.onend = u.onerror = function () { if (dugme) dugme.classList.remove("oxuyur"); if (oxuyanDugme === dugme) oxuyanDugme = null; };
    speechSynthesis.speak(u);
  }

  // [data-oxu] olan hər blokun sonuna 🔊 düyməsi əlavə edir
  function oxuTara(kok) {
    (kok || document).querySelectorAll("[data-oxu]:not([data-oxu-hazir])").forEach(function (blok) {
      blok.setAttribute("data-oxu-hazir", "1");
      var b = document.createElement("button");
      b.type = "button"; b.className = "oxu-btn"; b.textContent = "🔊";
      b.setAttribute("aria-label", "Bu mətni səslə oxu");
      b.addEventListener("click", function (e) {
        e.preventDefault(); e.stopPropagation();
        var kopya = blok.cloneNode(true);
        kopya.querySelectorAll(".oxu-btn").forEach(function (x) { x.remove(); });
        oxu(kopya.textContent.replace(/\s+/g, " ").trim(), b);
      });
      blok.appendChild(b);
    });
  }

  // ---- Panel ----
  var panel, ortu, acDugme;
  var SETIRLER = [
    ["tts_enabled", "🔊 Mətni səsli oxu", "Hər mətnin yanında 🔊 düyməsi görünür"],
    ["high_contrast", "◐ Yüksək kontrast", "Qara fon, açıq və sarı mətn"],
    ["dark_mode", "🌙 Qaranlıq rejim", "Gözü yormayan tünd fon"],
    ["dyslexia_font", "🔤 Disleksiyaya uyğun şrift", "Geniş hərf və sətir aralığı"],
    ["simple_mode", "🧸 Sadə rejim", "Simulyatorlar az düymə ilə, şəkilli açılır"],
    ["beledci", "👣 Addım-addım bələdçi", "Simulyatorda “indi bunu et” ipucuları"],
    ["calm_mode", "🍃 Sakit rejim", "Animasiyalar yavaşlayır, səs effektləri sönür"]
  ];

  function panelQur() {
    acDugme = document.getElementById("elc-ac");
    ortu = document.createElement("div"); ortu.className = "elc-ortu"; ortu.hidden = true;
    panel = document.createElement("aside");
    panel.className = "elc-panel"; panel.id = "elc-panel";
    panel.setAttribute("role", "dialog"); panel.setAttribute("aria-modal", "true"); panel.setAttribute("aria-labelledby", "elc-bas");
    var h = document.createElement("h2"); h.id = "elc-bas";
    h.appendChild(document.createTextNode("♿ Əlçatanlıq"));
    var bagla = document.createElement("button");
    bagla.type = "button"; bagla.className = "ikon-btn"; bagla.textContent = "✕"; bagla.setAttribute("aria-label", "Paneli bağla");
    bagla.addEventListener("click", panelBagla);
    h.appendChild(bagla);
    panel.appendChild(h);
    var izah = document.createElement("p");
    izah.style.color = "var(--zeif)";
    izah.textContent = "Ayarlar bu cihazda yadda qalır. Google ilə daxil olsanız, bütün cihazlarınızda saxlanılır.";
    panel.appendChild(izah);

    // Şrift ölçüsü
    var s = document.createElement("div"); s.className = "elc-setir";
    s.innerHTML = "<div><b>🔎 Şrift ölçüsü</b><small>100%, 125% və ya 150%</small></div>";
    var sg = document.createElement("div"); sg.className = "srift-secim"; sg.setAttribute("role", "group"); sg.setAttribute("aria-label", "Şrift ölçüsü");
    [100, 125, 150].forEach(function (v) {
      var b = document.createElement("button"); b.type = "button"; b.className = "btn ikinci kicik"; b.textContent = v + "%";
      b.dataset.srift = v;
      b.addEventListener("click", function () { deyis("font_scale", v); });
      sg.appendChild(b);
    });
    s.appendChild(sg); panel.appendChild(s);

    // Səsli oxuma dili
    var ds = document.createElement("div"); ds.className = "elc-setir";
    ds.innerHTML = "<div><b>🗣️ Səsli oxuma dili</b><small>Azərbaycan, ingilis və ya rus dili</small></div>";
    var dg = document.createElement("div"); dg.className = "srift-secim"; dg.setAttribute("role", "group"); dg.setAttribute("aria-label", "Səsli oxuma dili");
    [["az", "AZ"], ["en", "EN"], ["ru", "RU"]].forEach(function (x) {
      var b = document.createElement("button"); b.type = "button"; b.className = "btn ikinci kicik"; b.textContent = x[1];
      b.dataset.dil = x[0]; b.setAttribute("aria-label", DILLER[x[0]][1]);
      b.addEventListener("click", function () { trXeberdarliq = false; deyis("tts_dil", x[0]); if (!ayar.tts_enabled) deyis("tts_enabled", true); oxu({ az: "Səsli oxuma Azərbaycan dilindədir.", en: "Read aloud is now in English.", ru: "Озвучивание теперь на русском языке." }[x[0]], null); });
      dg.appendChild(b);
    });
    ds.appendChild(dg); panel.appendChild(ds);

    SETIRLER.forEach(function (r) {
      var d = document.createElement("div"); d.className = "elc-setir";
      var m = document.createElement("div");
      var b1 = document.createElement("b"); b1.textContent = r[1]; b1.id = "elc-" + r[0];
      var sm = document.createElement("small"); sm.textContent = r[2];
      m.appendChild(b1); m.appendChild(sm);
      var a = document.createElement("button");
      a.type = "button"; a.className = "acar"; a.setAttribute("role", "switch"); a.dataset.acar = r[0];
      a.setAttribute("aria-labelledby", "elc-" + r[0]);
      a.addEventListener("click", function () {
        var cari = r[0] === "dark_mode" ? document.documentElement.classList.contains("qaranliq") : !!ayar[r[0]];
        deyis(r[0], !cari);
      });
      d.appendChild(m); d.appendChild(a); panel.appendChild(d);
    });

    var klav = document.createElement("div"); klav.className = "qeyd"; klav.style.marginTop = "16px";
    klav.innerHTML = "<b>⌨️ Klaviatura ilə idarə</b><br><kbd>Tab</kbd> növbəti element, <kbd>Shift+Tab</kbd> əvvəlki, <kbd>Enter</kbd> / <kbd>Space</kbd> basmaq, ox düymələri sürgünü hərəkət etdirir, <kbd>Esc</kbd> paneli bağlayır.";
    panel.appendChild(klav);

    var sifirla = document.createElement("button"); sifirla.type = "button"; sifirla.className = "btn bos"; sifirla.style.marginTop = "12px";
    sifirla.textContent = "↺ Bütün ayarları sıfırla";
    sifirla.addEventListener("click", function () { Object.keys(STANDART).forEach(function (k) { ayar[k] = STANDART[k]; }); deyis("font_scale", 100); toast("Ayarlar sıfırlandı."); });
    panel.appendChild(sifirla);

    document.body.appendChild(ortu); document.body.appendChild(panel);
    acDugme.addEventListener("click", panelAc);
    ortu.addEventListener("click", panelBagla);
    panel.addEventListener("keydown", function (e) {
      if (e.key === "Escape") panelBagla();
      if (e.key === "Tab") { // fokus paneldən çıxmasın
        var f = panel.querySelectorAll("button");
        var ilk = f[0], son = f[f.length - 1];
        if (e.shiftKey && document.activeElement === ilk) { e.preventDefault(); son.focus(); }
        else if (!e.shiftKey && document.activeElement === son) { e.preventDefault(); ilk.focus(); }
      }
    });
    panelYenile();
  }

  function panelYenile() {
    if (!panel) return;
    panel.querySelectorAll("[data-dil]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.dil === dil() ? "true" : "false"); });
    panel.querySelectorAll("[data-srift]").forEach(function (b) { b.setAttribute("aria-pressed", +b.dataset.srift === ayar.font_scale ? "true" : "false"); });
    panel.querySelectorAll(".acar").forEach(function (a) {
      var k = a.dataset.acar;
      var v = k === "dark_mode" ? document.documentElement.classList.contains("qaranliq") : !!ayar[k];
      a.setAttribute("aria-checked", v ? "true" : "false");
    });
  }
  function panelAc() { panel.classList.add("acik"); ortu.hidden = false; acDugme.setAttribute("aria-expanded", "true"); panel.querySelector("button").focus(); }
  function panelBagla() { panel.classList.remove("acik"); ortu.hidden = true; acDugme.setAttribute("aria-expanded", "false"); acDugme.focus(); }

  // Daxil olmuş istifadəçinin ayarlarını bazadan yükləyir
  async function bazadanYukle() {
    if (!window.DB || !DB.cari()) return;
    var b = await DB.ayarlar();
    if (b) {
      ["font_scale", "high_contrast", "dark_mode", "dyslexia_font", "simple_mode", "calm_mode", "tts_enabled"].forEach(function (k) { if (b[k] !== undefined) ayar[k] = b[k]; });
      localStorage.setItem(ACAR, JSON.stringify(ayar));
      tetbiq(); panelYenile();
      document.dispatchEvent(new CustomEvent("elm:ayar", { detail: { acar: "hamisi" } }));
    } else {
      DB.ayarYaz(ayar); // ilk dəfə: cari ayarlar bazaya yazılır
    }
  }

  window.ELC = {
    ayar: function () { return ayar; },
    deyis: deyis,
    toplu: toplu,
    oxu: oxu,
    oxuTara: oxuTara,
    dil: dil,
    sakitmi: function () { return !!ayar.calm_mode || !!(cihazSakit && cihazSakit.matches); },
    qur: function () { panelQur(); oxuTara(); },
    panelAc: function () { panelAc(); },
    bazadanYukle: bazadanYukle
  };
})();
