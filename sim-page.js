// Bu fayl simulyator səhifəsini (sim.html?id=...) qurur: simulyatoru yükləyir, sadə rejim, seçilmişlər, şəkli saxla, linki kopyala, tam ekran, bələdçi, tapşırıqlar və mini-test.
(function () {
  var params = new URLSearchParams(location.search);
  var id = params.get("id");
  var sim = simTap(id);
  var esas = document.getElementById("esas");

  if (!sim) {
    yolGosterici([["index.html", "Ana səhifə"], [null, "Simulyator tapılmadı"]]);
    esas.appendChild(el("div", { class: "konteyner bolme" }, [
      el("div", { class: "blok bos-veziyyet" }, [
        el("p", { style: "font-size:3rem;margin:0", text: "🔍" }),
        el("h1", { text: "Simulyator tapılmadı" }),
        el("p", { text: "Keçid səhv ola bilər. Ana səhifədən axtarışla tapın." }),
        el("a", { class: "btn", href: "index.html#simulyatorlar", text: "Bütün simulyatorlar" })
      ])
    ]));
    return;
  }

  var fenn = FENNLER[sim.fenn];
  document.title = sim.ad + " · Elm Laboratoriyası";
  var sade = params.get("sade") === "1" || (params.get("sade") !== "0" && ELC.ayar().simple_mode);
  yolGosterici([["index.html", "Ana səhifə"], ["index.html#simulyatorlar", "Simulyatorlar"], ["index.html?fenn=" + sim.fenn + "#simulyatorlar", fenn.ad], [null, sim.ad]]);

  var kont = el("div", { class: "konteyner sim-sarici", id: "sim-sarici" });
  kont.style.setProperty("--fc", fenn.reng);
  esas.appendChild(kont);

  // ---- Başlıq və alətlər ----
  var bas = el("div", { class: "sim-bas" });
  var sol = el("div");
  var h1 = el("h1", null, [el("span", { class: "ikon", "aria-hidden": "true", text: sim.ikon }), el("span", { text: sim.ad })]);
  sol.appendChild(h1);
  var et = el("div", { class: "etiketler" });
  et.appendChild(el("span", { class: "etiket fenn", style: "--fc:" + fenn.reng, text: fenn.ikon + " " + fenn.ad }));
  et.appendChild(el("span", { class: "etiket boz", text: "🎓 " + sim.sinif }));
  var baxisEt = el("span", { class: "etiket boz", hidden: true });
  et.appendChild(baxisEt);
  sol.appendChild(et);
  bas.appendChild(sol);

  var alet = el("div", { class: "sim-alet", role: "toolbar", "aria-label": "Simulyator alətləri" });
  var sadeBtn = el("button", { type: "button", class: "btn ikinci kicik", "aria-pressed": sade ? "true" : "false", text: "🧸 Sadə rejim" });
  var secBtn = el("button", { type: "button", class: "btn ikinci kicik", "aria-pressed": "false", text: "☆ Seçilmişlərə əlavə et" });
  var sekilBtn = el("button", { type: "button", class: "btn ikinci kicik", text: "📷 Şəkli saxla" });
  var linkBtn = el("button", { type: "button", class: "btn ikinci kicik", text: "🔗 Linki kopyala" });
  var tamBtn = el("button", { type: "button", class: "btn ikinci kicik", text: "⛶ Tam ekran" });
  var capA = el("a", { class: "btn ikinci kicik", href: "vereq.html?id=" + sim.id, text: "🖨 İş vərəqi" });
  [sadeBtn, secBtn, sekilBtn, linkBtn, tamBtn, capA].forEach(function (b) { alet.appendChild(b); });
  bas.appendChild(alet);
  kont.appendChild(bas);

  // ---- Sadə rejimin izahı ----
  var sadeIzah = el("div", { class: "blok sade-izah", style: "margin-bottom:16px" }, [
    el("span", { class: "boyuk-ikon", "aria-hidden": "true", text: sim.ikon }),
    el("p", { style: "margin:0", "data-oxu": "", text: sim.sade })
  ]);
  kont.appendChild(sadeIzah);

  // ---- Simulyator sahəsi ----
  var izgara = el("div", { class: "sim-izgara" });
  var sahe = el("div", { class: "sim-sahe", id: "sim-sahe" });
  var idare = el("div", { class: "sim-idare", id: "sim-idare" });
  izgara.appendChild(sahe); izgara.appendChild(idare);
  kont.appendChild(izgara);

  var api = null, modul = null;
  function qur() {
    if (api) api._bitir();
    sahe.textContent = ""; idare.textContent = "";
    kont.classList.toggle("sim-sade", sade);
    sadeIzah.hidden = !sade;
    sadeBtn.setAttribute("aria-pressed", sade ? "true" : "false");
    sadeBtn.textContent = sade ? "🔬 Normal rejim" : "🧸 Sadə rejim";
    beledciBlok = el("div", { class: "blok beledci", hidden: true });
    idare.appendChild(beledciBlok);
    api = KIT.api(sahe, idare, { sade: sade });
    try { modul = SIM_MODUL[sim.id](api) || {}; }
    catch (e) { console.error(e); sahe.appendChild(el("p", { class: "bos-veziyyet", text: "Simulyatoru yükləmək alınmadı. Səhifəni yeniləyin." })); return; }
    var sb = el("div", { class: "blok" });
    var sifirla = el("button", { type: "button", class: "btn ikinci", text: "↺ Sıfırla", onclick: function () { if (modul.sifirla) modul.sifirla(); toast("Simulyator sıfırlandı."); } });
    sb.appendChild(sifirla);
    idare.appendChild(sb);
    beledciAddim = 0; beledciGoster();
    ELC.oxuTara(kont);
  }

  // ---- Addım-addım bələdçi ----
  var beledciBlok, beledciAddim = 0;
  function ipuclari() {
    if (!sade) return sim.ipucu;
    return api.qeydler().map(function (e, i) {
      var ad = e.tagName === "BUTTON" ? e.textContent : (e.querySelector("span") || e).textContent;
      return { k: i, t: "Bunu sına: “" + ad.trim() + "”" };
    }).slice(0, 4);
  }
  function beledciGoster() {
    document.querySelectorAll(".beledci-vurgu").forEach(function (x) { x.classList.remove("beledci-vurgu"); });
    if (!ELC.ayar().beledci || !api) { beledciBlok.hidden = true; return; }
    var ip = ipuclari();
    if (!ip.length) { beledciBlok.hidden = true; return; }
    beledciAddim = Math.max(0, Math.min(beledciAddim, ip.length - 1));
    var cari = ip[beledciAddim];
    beledciBlok.hidden = false; beledciBlok.textContent = "";
    beledciBlok.appendChild(el("h2", { text: "👣 Bələdçi · addım " + (beledciAddim + 1) + " / " + ip.length }));
    var p = el("p", { style: "margin:0;font-size:1.05rem;font-weight:600", "aria-live": "polite", "data-oxu": "", text: cari.t });
    beledciBlok.appendChild(p);
    var q = el("div", { class: "dugme-qrup" });
    q.appendChild(el("button", { type: "button", class: "btn ikinci kicik", text: "← Əvvəlki", disabled: beledciAddim === 0, onclick: function () { beledciAddim--; beledciGoster(); } }));
    if (beledciAddim < ip.length - 1) q.appendChild(el("button", { type: "button", class: "btn kicik", text: "Növbəti →", onclick: function () { beledciAddim++; beledciGoster(); } }));
    else q.appendChild(el("button", { type: "button", class: "btn kicik", text: "✓ Bitdi, testə keç", onclick: function () { document.getElementById("test").scrollIntoView(); document.querySelector("#test input").focus(); } }));
    beledciBlok.appendChild(q);
    var hedef = api.qeydler()[cari.k];
    if (hedef) hedef.classList.add("beledci-vurgu");
    ELC.oxuTara(beledciBlok);
  }

  // ---- Məqsəd, tapşırıqlar, test ----
  var melumat = el("div", { class: "sim-melumat" });
  var sol2 = el("section", { class: "blok", "aria-labelledby": "meqsed-bas" });
  sol2.appendChild(el("h2", { id: "meqsed-bas", text: "🎯 Məqsəd" }));
  sol2.appendChild(el("p", { "data-oxu": "", text: sim.meqsed }));
  sol2.appendChild(el("h2", { text: "🧪 Təcrübə tapşırıqları" }));
  var ol = el("ol", { class: "tapsiriqlar" });
  var tapAcar = "elm_tap_" + sim.id;
  var tapVez = {}; try { tapVez = JSON.parse(localStorage.getItem(tapAcar) || "{}"); } catch (e) {}
  sim.tapsiriq.forEach(function (t, i) {
    var cb = el("input", { type: "checkbox", id: "tap" + i, "aria-label": (i + 1) + "-ci tapşırığı bitirdim" });
    cb.checked = !!tapVez[i];
    cb.addEventListener("change", function () { tapVez[i] = cb.checked; localStorage.setItem(tapAcar, JSON.stringify(tapVez)); if (cb.checked) toast("Afərin! " + (i + 1) + "-ci tapşırıq bitdi."); });
    // Qutucuq 44×44 px-lik etiketin içindədir ki, barmaqla rahat basılsın
    ol.appendChild(el("li", null, [el("span", { "data-oxu": "", text: t }), el("label", { class: "tap-qutu" }, [cb])]));
  });
  sol2.appendChild(ol);
  melumat.appendChild(sol2);

  // ---- Mini-test: hər dəfə sual bankından fərqli suallar, variantların yeri də qarışdırılır ----
  var SUAL_SAYI = 5;
  var hovuz = sim.test.concat((window.SUAL_BANKI && SUAL_BANKI[sim.id]) || []);
  var sonAcar = "elm_son_suallar_" + sim.id;
  function qarisdir(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function suallariSec() {
    var evvelki = []; try { evvelki = JSON.parse(localStorage.getItem(sonAcar) || "[]"); } catch (e) {}
    var n = Math.min(SUAL_SAYI, hovuz.length);
    var indeksler = hovuz.map(function (_, i) { return i; });
    // Əvvəlki dəfə çıxmayan suallara üstünlük verilir, sonra qalanları
    var yeni = qarisdir(indeksler.filter(function (i) { return evvelki.indexOf(i) < 0; }));
    var kohne = qarisdir(indeksler.filter(function (i) { return evvelki.indexOf(i) >= 0; }));
    var secilen = yeni.concat(kohne).slice(0, n);
    localStorage.setItem(sonAcar, JSON.stringify(secilen));
    return secilen.map(function (i) {
      var q = hovuz[i];
      var sira = qarisdir(q.v.map(function (_, j) { return j; }));
      return { s: q.s, i: q.i, v: sira.map(function (j) { return q.v[j]; }), d: sira.indexOf(q.d) };
    });
  }
  var suallar = [];

  var testBlok = el("section", { class: "blok", id: "test", "aria-labelledby": "test-bas" });
  testBlok.appendChild(el("h2", { id: "test-bas", text: "✅ Mini-test: özünü yoxla" }));
  var testIzah = el("p", { style: "color:var(--zeif)" });
  testBlok.appendChild(testIzah);
  var form = el("form", { novalidate: true });
  var sualYeri = el("div");
  form.appendChild(sualYeri);
  function testQur() {
    suallar = suallariSec();
    sualYeri.textContent = "";
    testIzah.textContent = suallar.length + " sualın hamısına cavab ver, sonra “Yoxla” düyməsini bas. Hər dəfə " + hovuz.length + " suallıq bankdan fərqli suallar çıxır.";
    suallar.forEach(function (q, i) {
      var fs = el("fieldset", { class: "test-sual" });
      fs.appendChild(el("legend", { "data-oxu": "", text: (i + 1) + ". " + q.s }));
      q.v.forEach(function (v, j) {
        var inp = el("input", { type: "radio", name: "q" + i, value: j });
        fs.appendChild(el("label", null, [inp, el("span", { text: v })]));
      });
      fs.appendChild(el("p", { class: "izah", hidden: true, role: "status" }));
      sualYeri.appendChild(fs);
    });
    ELC.oxuTara(sualYeri);
  }
  var testNetice = el("p", { class: "test-netice", role: "status", "aria-live": "polite" });
  var testQrup = el("div", { class: "dugme-qrup" });
  var yoxla = el("button", { type: "submit", class: "btn", text: "Yoxla" });
  var yeniden = el("button", { type: "button", class: "btn ikinci", hidden: true, text: "↺ Yeni suallarla yenidən həll et" });
  testQrup.appendChild(yoxla); testQrup.appendChild(yeniden);
  form.appendChild(testNetice); form.appendChild(testQrup);
  testBlok.appendChild(form);
  melumat.appendChild(testBlok);
  kont.appendChild(melumat);
  testQur();

  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    var fs = sualYeri.querySelectorAll("fieldset"), cavab = [], eksik = null;
    fs.forEach(function (f, i) {
      var s = f.querySelector("input:checked");
      f.classList.toggle("eksik", !s);
      if (!s && eksik == null) eksik = i;
      cavab.push(s ? +s.value : null);
    });
    if (eksik != null) {
      testNetice.textContent = "Zəhmət olmasa, " + suallar.length + " sualın hamısına cavab ver.";
      fs[eksik].querySelector("input").focus();
      return;
    }
    var bal = 0, cem = suallar.length;
    suallar.forEach(function (q, i) {
      var duz = cavab[i] === q.d; if (duz) bal++;
      fs[i].classList.remove("eksik"); fs[i].classList.add(duz ? "duz" : "sehv");
      var iz = fs[i].querySelector(".izah"); iz.hidden = false;
      iz.textContent = (duz ? "✔ Düzdür. " : "✘ Səhvdir. Düzgün cavab: " + q.v[q.d] + ". ") + q.i;
      fs[i].querySelectorAll("input").forEach(function (x) { x.disabled = true; });
    });
    var faiz = bal / cem;
    var mesaj = bal === cem ? "🏆 Əla! " + bal + " / " + cem : faiz >= 0.6 ? "👍 Yaxşı! " + bal + " / " + cem : "💪 " + bal + " / " + cem + ". Simulyatorda yenidən sına və testi yeni suallarla təkrarla.";
    testNetice.textContent = mesaj;
    yoxla.hidden = true; yeniden.hidden = false;
    if (DB.cari()) {
      var ok = await DB.neticeYaz(sim.id, bal, cem);
      toast(ok ? "Nəticə saxlanıldı." : "Nəticəni saxlamaq alınmadı.", ok ? "ugur" : "xeta");
    } else if (DB.hazir) {
      testNetice.appendChild(el("small", { style: "display:block;font-weight:500;color:var(--zeif)", text: "Nəticəni saxlamaq üçün Google ilə daxil olun." }));
    }
  });
  yeniden.addEventListener("click", function () {
    testQur();
    testNetice.textContent = ""; yoxla.hidden = false; yeniden.hidden = true;
    sualYeri.querySelector("input").focus();
  });
  if (location.hash === "#test") setTimeout(function () { testBlok.scrollIntoView(); }, 300);

  // ---- Alətlər ----
  sadeBtn.addEventListener("click", function () {
    sade = !sade;
    var u = new URL(location.href); u.searchParams.set("sade", sade ? "1" : "0");
    history.replaceState(null, "", u);
    qur();
    toast(sade ? "Sadə rejim açıldı." : "Normal rejim açıldı.");
  });

  var secilmisdir = false;
  function secYenile() { secBtn.setAttribute("aria-pressed", secilmisdir ? "true" : "false"); secBtn.textContent = secilmisdir ? "★ Seçilmişlərdədir" : "☆ Seçilmişlərə əlavə et"; }
  secBtn.addEventListener("click", async function () {
    if (!DB.hazir) { toast(DB.qosulmaMesaji(), "xeta"); return; }
    if (!DB.cari()) {
      // Xəbərdarlıqsız başqa səhifəyə keçməsin: əvvəlcə soruşuruq
      if (window.confirm("Seçilmişləri saxlamaq üçün Google ilə daxil olmaq lazımdır. İndi daxil olaq?")) DB.googleIleDaxil();
      return;
    }
    var ok = await DB.secilmisDeyis(sim.id, !secilmisdir);
    if (ok) { secilmisdir = !secilmisdir; secYenile(); toast(secilmisdir ? "Seçilmişlərə əlavə olundu." : "Seçilmişlərdən çıxarıldı.", "ugur"); }
    else toast("Alınmadı, yenidən cəhd edin.", "xeta");
  });
  document.addEventListener("elm:istifadeci", async function (e) {
    if (!e.detail) return;
    var s = await DB.secilmisler();
    secilmisdir = s.some(function (x) { return x.sim_id === sim.id; }); secYenile();
  });

  sekilBtn.addEventListener("click", function () {
    var cv = sahe.querySelector("canvas");
    if (!cv) return;
    var a = document.createElement("a");
    a.download = "elm-lab-" + sim.id + ".png";
    a.href = cv.toDataURL("image/png");
    document.body.appendChild(a); a.click(); a.remove();
    toast("Şəkil yükləndi.");
  });
  linkBtn.addEventListener("click", async function () {
    var u = location.href.split("#")[0];
    try { await navigator.clipboard.writeText(u); toast("Link kopyalandı. Şagirdlərə göndərə bilərsiniz.", "ugur"); }
    catch (e) { window.prompt("Linki kopyalayın:", u); }
  });
  tamBtn.addEventListener("click", function () {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (kont.requestFullscreen) kont.requestFullscreen().catch(function () { toast("Tam ekran bu brauzerdə işləmir."); });
    else toast("Tam ekran bu brauzerdə işləmir.");
  });
  document.addEventListener("fullscreenchange", function () { tamBtn.textContent = document.fullscreenElement ? "✕ Tam ekrandan çıx" : "⛶ Tam ekran"; });

  document.addEventListener("elm:ayar", function (e) {
    if (e.detail && (e.detail.acar === "beledci" || e.detail.acar === "hamisi")) beledciGoster();
  });

  // ---- Baxış sayğacı (bir seansda bir dəfə) ----
  (async function () {
    var acar = "elm_baxis_" + sim.id, v = null;
    if (!sessionStorage.getItem(acar)) { v = await DB.baxisArtir(sim.id); if (v != null) sessionStorage.setItem(acar, "1"); }
    if (v == null) { var hamisi = await DB.baxislar(); v = hamisi ? hamisi[sim.id] || 0 : null; }
    if (v != null) { baxisEt.hidden = false; baxisEt.textContent = "👁 " + reqem(v) + " baxış"; }
  })();

  // ---- Simulyator faylını yükləyirik ----
  var sc = document.createElement("script");
  sc.src = "js/sims/" + sim.id + ".js";
  sc.onload = qur;
  sc.onerror = function () { sahe.appendChild(el("p", { class: "bos-veziyyet", text: "Simulyator faylı yüklənmədi. İnternet bağlantısını yoxlayın." })); };
  document.body.appendChild(sc);
})();
