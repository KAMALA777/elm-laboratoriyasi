// Bu fayl "Loqopedik və psixoloji testlər" səhifəsini (nitq.html) idarə edir:
// testlər: loqopedik yoxlama (valideyn/müəllim üçün), diqqət (Şulte cədvəli), yaddaş, emosional vəziyyət;
// simulyatorlar: səsi tap, hecalara böl, artikulyasiya gimnastikası (addım-addım mühərrik: js/addim-sim.js).
// Heç bir cavab bazaya yazılmır. Testlər diaqnoz deyil, ilkin yoxlamadır.
(function () {
  var esas = document.getElementById("esas");
  var params = new URLSearchParams(location.search);
  var bolme = params.get("b");

  var BOLMELER = [
    { id: "loqo", qrup: "test", ikon: "🗣️", ad: "Loqopedik yoxlama", qisa: "Valideyn və müəllim üçün: uşağın nitqi yaşına uyğun inkişaf edirmi? 8 sual, 3–10 yaş.", kim: "Valideyn, müəllim" },
    { id: "sulte", qrup: "test", ikon: "🔢", ad: "Diqqət testi: Şulte cədvəli", qisa: "1-dən 25-ə qədər rəqəmləri sıra ilə tap. Diqqəti və sürəti yoxlayır.", kim: "7 yaşdan" },
    { id: "yaddas", qrup: "test", ikon: "🧠", ad: "Yaddaş testi", qisa: "10 şəkli yadda saxla, sonra onları 20 şəklin içindən tap.", kim: "5 yaşdan" },
    { id: "emosiya", qrup: "test", ikon: "💛", ad: "Necə hiss edirəm?", qisa: "Uşağın özü üçün 8 sual: əhval, qorxu, dostluq. Cavablar heç yerdə saxlanılmır.", kim: "7 yaşdan" },
    { id: "ses", qrup: "sim", ikon: "🔤", ad: "Səsi tap", qisa: "Səsi seç (R, L, Ş, S, Z, Ç) və de: bu sözdə o səs varmı? Sözü səslə dinlə.", kim: "5–9 yaş" },
    { id: "heca", qrup: "sim", ikon: "👏", ad: "Hecalara böl", qisa: "Sözü əl çalaraq hecalara böl: neçə heca var? Sonra düzgün bölgünü gör.", kim: "5–9 yaş" },
    { id: "artik", qrup: "sim", ikon: "👅", ad: "Artikulyasiya gimnastikası", qisa: "Güzgü qarşısında dil və dodaq üçün 7 əyləncəli məşq, addım-addım.", kim: "3–8 yaş" }
  ];

  function qarisdir(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function xeberdarliq() {
    return el("p", { class: "blok qeyd", style: "margin:14px 0", "data-oxu": "", text: "⚠️ Bu test diaqnoz deyil, yalnız ilkin yoxlamadır. Narahatlığınız varsa, loqopedə, məktəb psixoloquna və ya həkimə müraciət edin. Cavablar heç yerdə saxlanılmır." });
  }
  function bas(b) {
    document.title = b.ad + " · Loqopedik və psixoloji testlər · Elm Laboratoriyası";
    yolGosterici([["index.html", "Ana səhifə"], ["inkluziv.html", "İnklüziv təhsil"], ["nitq.html", "Loqopedik və psixoloji testlər"], [null, b.ad]]);
    var k = el("div", { class: "konteyner bolme", style: "max-width:900px" });
    k.appendChild(el("h1", null, [el("span", { "aria-hidden": "true", text: b.ikon + " " }), b.ad]));
    k.appendChild(el("p", { class: "az-giris", "data-oxu": "", text: b.qisa }));
    esas.appendChild(k);
    return k;
  }
  function geri(k) {
    k.appendChild(el("div", { class: "dugme-qrup", style: "margin-top:18px" }, [el("a", { class: "btn ikinci", href: "nitq.html", text: "← Bütün testlər və simulyatorlar" })]));
    ELC.oxuTara(k);
  }

  // ================= Siyahı =================
  if (!bolme || !BOLMELER.some(function (b) { return b.id === bolme; })) {
    yolGosterici([["index.html", "Ana səhifə"], ["inkluziv.html", "İnklüziv təhsil"], [null, "Loqopedik və psixoloji testlər"]]);
    var k = el("div", { class: "konteyner bolme" });
    k.appendChild(el("h1", { text: "🗣️ Loqopedik və psixoloji testlər" }));
    k.appendChild(el("p", { class: "az-giris", "data-oxu": "", text: "Nitq, diqqət, yaddaş və emosiyalar üçün qısa testlər və oyun-simulyatorlar. Valideyn, müəllim, loqoped və uşaq birlikdə istifadə edə bilər." }));
    k.appendChild(xeberdarliq());
    [["test", "🧪 Testlər"], ["sim", "🎮 Nitq simulyatorları"]].forEach(function (q) {
      k.appendChild(el("h2", { style: "margin-top:22px", text: q[1] }));
      var seb = el("div", { class: "sebeke", style: "grid-template-columns:repeat(auto-fill,minmax(min(220px,100%),1fr))" });
      BOLMELER.filter(function (b) { return b.qrup === q[0]; }).forEach(function (b) {
        seb.appendChild(el("a", { class: "sade-kart", href: "nitq.html?b=" + b.id }, [
          el("span", { class: "ikon", "aria-hidden": "true", text: b.ikon }),
          el("b", { text: b.ad }),
          el("span", { class: "etiket boz", text: b.kim }),
          el("small", { style: "color:var(--zeif)", text: b.qisa })
        ]));
      });
      k.appendChild(seb);
    });
    esas.appendChild(k);
    ELC.oxuTara(k);
    return;
  }
  var B = BOLMELER.find(function (b) { return b.id === bolme; });
  var K = bas(B);

  // ================= Loqopedik yoxlama =================
  if (bolme === "loqo") {
    var SUALLAR = {
      "3–4 yaş": [
        "Uşaq 3–4 sözlü cümlələrlə danışırmı?",
        "Yad adamlar uşağın danışığının yarıdan çoxunu başa düşürmü?",
        "İki addımlı tapşırığı (“topu götür, stolun üstünə qoy”) yerinə yetirirmi?",
        "“Nə?”, “harada?” kimi suallar verirmi?",
        "M, P, B, T, D, N, K, Q səslərini düzgün deyirmi?",
        "Danışarkən sözün əvvəlini dəfələrlə təkrarlamadan (kəkələmədən) danışırmı?",
        "Ağzı çox vaxt bağlı olur, ağzından su axmır?",
        "Sadə şeir və ya mahnını təkrarlaya bilirmi?"
      ],
      "5–6 yaş": [
        "Gördüyü hadisəni ardıcıl danışa bilirmi?",
        "S, Z, Ş, J, Ç, C səslərini qarışdırmadan deyirmi?",
        "L və R səslərini düzgün tələffüz edirmi?",
        "Sözün ilk səsini ayıra bilirmi (“top” hansı səslə başlayır)?",
        "Sözləri hecalara bölə bilirmi (al-ma)?",
        "Böyüklərin danışığını yaxşı başa düşür, tez-tez təkrar soruşmur?",
        "Səsi burundan və ya xırıltılı gəlmir?",
        "Uzun sözləri (“velosiped”, “televizor”) səsləri buraxmadan deyirmi?"
      ],
      "7–10 yaş": [
        "Bütün səsləri düzgün tələffüz edirmi?",
        "Oxuyarkən oxşar hərfləri (b–d, p–b) qarışdırmır?",
        "Yazıda hərfləri buraxmır, yerini dəyişmir?",
        "Oxuduğunu öz sözləri ilə danışa bilirmi?",
        "Danışarkən kəkələmə, uzun duruxma olmur?",
        "Dərsdə şifahi tapşırığı dərhal başa düşürmü?",
        "Fikrini tam cümlələrlə ifadə edə bilirmi?",
        "Söz ehtiyatı yaşıdlarınınkına yaxındırmı?"
      ]
    };
    K.appendChild(xeberdarliq());
    var yasSec = el("div", { class: "dugme-qrup", role: "group", "aria-label": "Uşağın yaşı" });
    var formYer = el("div");
    K.appendChild(el("h2", { text: "1. Uşağın yaşını seçin" }));
    K.appendChild(yasSec);
    K.appendChild(formYer);
    Object.keys(SUALLAR).forEach(function (y) {
      yasSec.appendChild(el("button", { type: "button", class: "btn ikinci", "aria-pressed": "false", text: y, onclick: function (e) {
        yasSec.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", b === e.currentTarget ? "true" : "false"); });
        loqoForm(y);
      } }));
    });
    function loqoForm(y) {
      formYer.textContent = "";
      formYer.appendChild(el("h2", { style: "margin-top:20px", text: "2. Suallara cavab verin (" + y + ")" }));
      var f = el("form", { novalidate: true });
      SUALLAR[y].forEach(function (s, i) {
        var fs = el("fieldset", { class: "test-sual" });
        fs.appendChild(el("legend", { "data-oxu": "", text: (i + 1) + ". " + s }));
        [["0", "Bəli"], ["1", "Bəzən"], ["2", "Xeyr"]].forEach(function (v) {
          fs.appendChild(el("label", null, [el("input", { type: "radio", name: "l" + i, value: v[0] }), el("span", { text: v[1] })]));
        });
        f.appendChild(fs);
      });
      var net = el("div", { role: "status", "aria-live": "polite" });
      f.appendChild(el("button", { type: "submit", class: "btn", text: "Nəticəni göstər" }));
      f.appendChild(net);
      f.addEventListener("submit", function (e) {
        e.preventDefault();
        var cem = 0, eksik = null, diqqet = [];
        f.querySelectorAll("fieldset").forEach(function (fs, i) {
          var c = fs.querySelector("input:checked");
          fs.classList.toggle("eksik", !c);
          if (!c) { if (eksik == null) eksik = fs; return; }
          cem += +c.value;
          if (+c.value === 2) diqqet.push(SUALLAR[y][i]);
        });
        net.textContent = "";
        if (eksik) { net.appendChild(el("p", { class: "test-netice", text: "Zəhmət olmasa, bütün suallara cavab verin." })); eksik.querySelector("input").focus(); return; }
        var sev = cem <= 3 ? ["🟢", "Nitq yaşa uyğun inkişaf edir.", "Uşaqla çox danışın, kitab oxuyun, şəkillər haqqında sual verin."]
          : cem <= 7 ? ["🟡", "Bəzi sahələrə diqqət etmək lazımdır.", "Evdə “Səsi tap”, “Hecalara böl” və artikulyasiya gimnastikası ilə hər gün 5–10 dəqiqə məşq edin. 2–3 aydan sonra testi təkrarlayın."]
          : ["🟠", "Loqopedlə məsləhətləşməyiniz tövsiyə olunur.", "Erkən kömək çox təsirlidir. Məktəbdəki və ya poliklinikadakı loqopedə müraciət edin, bu nəticəni ona göstərin."];
        var b = el("div", { class: "blok", style: "margin-top:14px" });
        b.appendChild(el("h2", { text: sev[0] + " " + sev[1] }));
        b.appendChild(el("p", { "data-oxu": "", text: "Bal: " + cem + " / " + SUALLAR[y].length * 2 + ". " + sev[2] }));
        if (diqqet.length) {
          b.appendChild(el("b", { text: "Diqqət ediləcək sahələr:" }));
          var ul = el("ul"); diqqet.forEach(function (d) { ul.appendChild(el("li", { text: d })); }); b.appendChild(ul);
        }
        b.appendChild(el("div", { class: "dugme-qrup" }, [
          el("a", { class: "btn ikinci kicik", href: "nitq.html?b=ses", text: "🔤 Səsi tap" }),
          el("a", { class: "btn ikinci kicik", href: "nitq.html?b=heca", text: "👏 Hecalara böl" }),
          el("a", { class: "btn ikinci kicik", href: "nitq.html?b=artik", text: "👅 Artikulyasiya" })
        ]));
        net.appendChild(b);
        ELC.oxuTara(b);
        b.scrollIntoView({ behavior: ELC.sakitmi() ? "auto" : "smooth", block: "start" });
      });
      formYer.appendChild(f);
      ELC.oxuTara(formYer);
    }
  }

  // ================= Şulte cədvəli =================
  if (bolme === "sulte") {
    var ACAR = "elm_sulte_en_yaxsi";
    K.appendChild(el("p", { "data-oxu": "", text: "Qayda: rəqəmlərə 1-dən 25-ə qədər sıra ilə bas. Gözlərini cədvəlin ortasında saxlamağa çalış. Tələsmə: səhv bassan, qorxulu deyil, sadəcə səhv sayılır." }));
    var info = el("p", { class: "test-netice", role: "status", "aria-live": "polite" });
    var izg = el("div", { class: "sulte", role: "grid", "aria-label": "Şulte cədvəli" });
    var basBtn = el("button", { type: "button", class: "btn boyuk", text: "▶ Başla" });
    K.appendChild(el("div", { class: "dugme-qrup" }, [basBtn]));
    K.appendChild(info); K.appendChild(izg);
    var novbeti = 1, bas0 = 0, sehv = 0, taymer = null;
    function enYaxsi() { return +localStorage.getItem(ACAR) || 0; }
    function yaz() { info.textContent = (novbeti <= 25 ? "Tap: " + novbeti + " · " : "") + "Vaxt: " + ((Date.now() - bas0) / 1000).toFixed(1) + " san · Səhv: " + sehv; }
    function basla() {
      novbeti = 1; sehv = 0; bas0 = Date.now(); izg.textContent = "";
      qarisdir(Array.from({ length: 25 }, function (_, i) { return i + 1; })).forEach(function (n) {
        var b = el("button", { type: "button", class: "sulte-x", text: String(n), "aria-label": String(n), onclick: function () {
          if (n === novbeti) {
            b.classList.add("tapildi"); b.disabled = true; novbeti++;
            if (novbeti > 25) bitdi();
          } else { sehv++; b.classList.add("sehv"); setTimeout(function () { b.classList.remove("sehv"); }, 400); }
          yaz();
        } });
        izg.appendChild(b);
      });
      clearInterval(taymer); taymer = setInterval(yaz, 200); yaz();
      basBtn.textContent = "↺ Yenidən başla";
      izg.querySelector("button").focus();
    }
    function bitdi() {
      clearInterval(taymer);
      var san = (Date.now() - bas0) / 1000, e = enYaxsi();
      var yeni = !e || san < e;
      if (yeni) localStorage.setItem(ACAR, san.toFixed(1));
      setTimeout(function () {
        info.textContent = "🎉 Bitdi! Vaxt: " + san.toFixed(1) + " saniyə, səhv: " + sehv + ". " + (yeni ? "Bu, sənin ən yaxşı nəticəndir!" : "Ən yaxşı nəticən: " + e + " saniyə.") + " Hər gün 1–2 dəfə məşq etsən, diqqətin güclənəcək.";
      }, 250);
    }
    basBtn.addEventListener("click", basla);
    if (enYaxsi()) info.textContent = "Ən yaxşı nəticən: " + enYaxsi() + " saniyə.";
  }

  // ================= Yaddaş testi =================
  if (bolme === "yaddas") {
    var HAMISI = ["🍎", "🐶", "🚗", "⚽", "🌞", "🎈", "🐟", "🌳", "📚", "✏️", "🍌", "🐱", "🚲", "⭐", "🌙", "🎁", "🐸", "🍓", "🏠", "⏰", "🦋", "🍦", "🚀", "🎵", "🐘", "☂️", "🧸", "🍕", "🌈", "🔑"];
    var yer = el("div");
    K.appendChild(yer);
    function yaddasBasla() {
      var sec = qarisdir(HAMISI), goster = sec.slice(0, 10), diger = sec.slice(10, 20);
      var vaxt = 20;
      yer.textContent = "";
      var sayac = el("p", { class: "test-netice", role: "status", "aria-live": "polite" });
      yer.appendChild(el("h2", { text: "1. Bu 10 şəkli yadda saxla" }));
      yer.appendChild(sayac);
      var g = el("div", { class: "yaddas-izgara" });
      goster.forEach(function (x) { g.appendChild(el("span", { class: "yaddas-x", text: x })); });
      yer.appendChild(g);
      var hazir = el("button", { type: "button", class: "btn", text: "Yadda saxladım →" });
      yer.appendChild(el("div", { class: "dugme-qrup", style: "margin-top:12px" }, [hazir]));
      var t = setInterval(function () { vaxt--; sayac.textContent = "Qalan vaxt: " + vaxt + " saniyə"; if (vaxt <= 0) sec2(); }, 1000);
      sayac.textContent = "Qalan vaxt: " + vaxt + " saniyə";
      hazir.addEventListener("click", sec2);
      var bitib = false;
      function sec2() {
        if (bitib) return; bitib = true; clearInterval(t);
        yer.textContent = "";
        yer.appendChild(el("h2", { text: "2. Gördüyün 10 şəkli seç" }));
        var say = el("p", { class: "test-netice", role: "status", "aria-live": "polite", text: "Seçilib: 0 / 10" });
        yer.appendChild(say);
        var g2 = el("div", { class: "yaddas-izgara" }), secilen = [];
        qarisdir(goster.concat(diger)).forEach(function (x) {
          var b = el("button", { type: "button", class: "yaddas-x", "aria-pressed": "false", text: x, onclick: function () {
            var i = secilen.indexOf(x);
            if (i >= 0) secilen.splice(i, 1); else if (secilen.length < 10) secilen.push(x); else { toast("Artıq 10 şəkil seçmisən. Birini çıxarmaq üçün yenidən bas."); return; }
            b.setAttribute("aria-pressed", secilen.indexOf(x) >= 0 ? "true" : "false");
            say.textContent = "Seçilib: " + secilen.length + " / 10";
          } });
          g2.appendChild(b);
        });
        yer.appendChild(g2);
        var yox = el("button", { type: "button", class: "btn", text: "Yoxla" });
        yer.appendChild(el("div", { class: "dugme-qrup", style: "margin-top:12px" }, [yox]));
        yox.addEventListener("click", function () {
          var duz = secilen.filter(function (x) { return goster.indexOf(x) >= 0; }).length;
          g2.querySelectorAll("button").forEach(function (b) {
            var x = b.textContent; b.disabled = true;
            if (goster.indexOf(x) >= 0) b.classList.add(secilen.indexOf(x) >= 0 ? "tapildi" : "unudulub");
            else if (secilen.indexOf(x) >= 0) b.classList.add("sehv");
          });
          say.textContent = (duz >= 8 ? "🏆 Əla yaddaş! " : duz >= 5 ? "👍 Yaxşıdır! " : "💪 Məşq et! ") + duz + " / 10 düz. Yaşıl: tapdığın, sarı: unutduğun, qırmızı: səhv seçdiyin şəkillər.";
          yox.replaceWith(el("button", { type: "button", class: "btn ikinci", text: "🔁 Yeni şəkillərlə yenidən", onclick: yaddasBasla }));
        });
      }
    }
    K.appendChild(el("p", { "data-oxu": "", text: "Məsləhət: şəkilləri hekayəyə çevir. Məsələn: “İt maşına minib top oynamağa getdi…” Belə yadda saxlamaq asandır." }));
    yaddasBasla();
  }

  // ================= Emosional vəziyyət =================
  if (bolme === "emosiya") {
    var EM = [
      ["Məktəbə (bağçaya) getmək xoşuma gəlir.", true],
      ["Dostlarımla oynamaq mənə sevinc verir.", true],
      ["Gecələr rahat yatıram.", true],
      ["Evdə məni dinləyirlər.", true],
      ["Tez-tez qəmgin oluram.", false],
      ["Tez əsəbiləşirəm.", false],
      ["Nəsə pis olacağından qorxuram.", false],
      ["Özümü tək hiss edirəm.", false]
    ];
    K.appendChild(el("p", { "data-oxu": "", text: "Burada düz və ya səhv cavab yoxdur. Hər cümləni oxu və özünə ən uyğun cavabı seç. Cavabların heç yerdə saxlanılmır." }));
    var f = el("form", { novalidate: true });
    EM.forEach(function (s, i) {
      var fs = el("fieldset", { class: "test-sual" });
      fs.appendChild(el("legend", { "data-oxu": "", text: (i + 1) + ". " + s[0] }));
      [["Bəli, çox vaxt", "😊"], ["Bəzən", "😐"], ["Xeyr", "🙁"]].forEach(function (v, j) {
        var bal = s[1] ? j : 2 - j;
        fs.appendChild(el("label", null, [el("input", { type: "radio", name: "e" + i, value: bal }), el("span", { text: v[0] })]));
      });
      f.appendChild(fs);
    });
    var net = el("div", { role: "status", "aria-live": "polite" });
    f.appendChild(el("button", { type: "submit", class: "btn", text: "Nəticəni göstər" }));
    f.appendChild(net);
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var cem = 0, eksik = null;
      f.querySelectorAll("fieldset").forEach(function (fs) { var c = fs.querySelector("input:checked"); fs.classList.toggle("eksik", !c); if (!c && !eksik) eksik = fs; if (c) cem += +c.value; });
      net.textContent = "";
      if (eksik) { net.appendChild(el("p", { class: "test-netice", text: "Bütün cümlələrə cavab ver." })); eksik.querySelector("input").focus(); return; }
      var m = cem <= 4 ? ["🌞", "Əhvalın yaxşıdır!", "Belə davam et: dostlarınla oyna, sevdiyin işlə məşğul ol, kifayət qədər yat."]
        : cem <= 9 ? ["⛅", "Bəzən çətin olur, bu normaldır.", "Hisslərini güvəndiyin böyüyə danış. Dərindən nəfəs al: 4-ə qədər say, nəfəs al, 4-ə qədər say, nəfəs ver."]
        : ["🌧️", "Deyəsən, son vaxtlar sənə çətindir.", "Bu hissləri tək daşıma. Valideyninə, müəlliminə və ya məktəb psixoloquna danış. Kömək istəmək cəsarətdir."];
      var b = el("div", { class: "blok", style: "margin-top:14px" }, [el("h2", { text: m[0] + " " + m[1] }), el("p", { "data-oxu": "", text: m[2] })]);
      net.appendChild(b); ELC.oxuTara(b);
    });
    K.appendChild(f);
    K.appendChild(el("p", { class: "blok qeyd", style: "margin-top:14px", "data-oxu": "", text: "Valideyn və müəllim üçün: bu sorğu uşağın əhvalı haqqında söhbətə başlamaq üçündür. Uşaq uzun müddət qəmgin, qorxulu və ya tək görünürsə, məktəb psixoloqu ilə məsləhətləşin." }));
  }

  // ================= Söz bazası (səs və heca oyunları üçün) =================
  var SOZLER = [["🐸", "qurbağa"], ["🦒", "zürafə"], ["🍎", "alma"], ["🐟", "balıq"], ["🐺", "canavar"], ["🦁", "şir"], ["🐍", "ilan"], ["🍐", "armud"], ["🐻", "ayı"], ["🐱", "pişik"],
    ["🌞", "günəş"], ["⭐", "ulduz"], ["🚗", "maşın"], ["🍞", "çörək"], ["🥛", "süd"], ["🧀", "pendir"], ["🐔", "toyuq"], ["🐄", "inək"], ["🦆", "ördək"], ["🍉", "qarpız"],
    ["🍋", "limon"], ["🥕", "yerkökü"], ["🌳", "ağac"], ["📚", "kitab"], ["✏️", "qələm"], ["🪑", "stul"], ["🧦", "corab"], ["🐝", "arı"], ["🦋", "kəpənək"], ["🐘", "fil"],
    ["🦔", "kirpi"], ["🍯", "bal"], ["🐌", "ilbiz"], ["🦊", "tülkü"], ["☂️", "çətir"], ["🐢", "tısbağa"], ["🚂", "qatar"], ["✈️", "təyyarə"], ["🍬", "konfet"], ["🎈", "şar"],
    ["🥚", "yumurta"], ["🌊", "dəniz"], ["🧊", "buz"], ["🐇", "dovşan"], ["🦓", "zebr"], ["🍇", "üzüm"], ["🧹", "süpürgə"], ["🌹", "qızılgül"], ["🐿️", "dələ"], ["🚲", "velosiped"]];
  var SAITLER = "aıoueəiöü";
  function hecala(s) {
    var h = [], cari = "", i = 0;
    var harf = s.split("");
    var saitYerleri = []; harf.forEach(function (c, j) { if (SAITLER.indexOf(c) >= 0) saitYerleri.push(j); });
    if (saitYerleri.length < 2) return [s];
    var bolgu = [];
    for (var k = 0; k < saitYerleri.length - 1; k++) {
      var a = saitYerleri[k], b = saitYerleri[k + 1], samit = b - a - 1;
      bolgu.push(samit <= 1 ? a + 1 : b - 1); // 1 samit: sonrakı hecaya; 2+: sonuncu samit sonrakı hecaya
    }
    var son = 0; bolgu.forEach(function (x) { h.push(s.slice(son, x)); son = x; }); h.push(s.slice(son));
    return h;
  }
  function sozuDe(s) { ELC.oxu(s, null); }

  // ================= Səsi tap =================
  if (bolme === "ses") {
    var SESLER = ["r", "l", "ş", "s", "z", "ç"];
    var hedef = null, raund = 0, xal = 0, sira = [], cariSoz = null;
    K.appendChild(el("h2", { text: "1. Hansı səsi məşq edirik?" }));
    var sg = el("div", { class: "dugme-qrup", role: "group", "aria-label": "Səs seçimi" });
    SESLER.forEach(function (x) {
      sg.appendChild(el("button", { type: "button", class: "btn ikinci boyuk", "aria-pressed": "false", text: x.toLocaleUpperCase("az"), onclick: function (e) {
        sg.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", b === e.currentTarget ? "true" : "false"); });
        hedef = x; basla();
      } }));
    });
    K.appendChild(sg);
    var oyun = el("div", { class: "blok", style: "margin-top:16px;text-align:center", hidden: true });
    K.appendChild(oyun);
    function basla() {
      var var_ = qarisdir(SOZLER.filter(function (w) { return w[1].indexOf(hedef) >= 0; })).slice(0, 5);
      var yox = qarisdir(SOZLER.filter(function (w) { return w[1].indexOf(hedef) < 0; })).slice(0, 10 - var_.length);
      sira = qarisdir(var_.concat(yox)); raund = 0; xal = 0;
      oyun.hidden = false; goster();
    }
    function goster() {
      oyun.textContent = "";
      var H = hedef.toLocaleUpperCase("az");
      if (raund >= sira.length) {
        oyun.appendChild(el("p", { style: "font-size:3rem;margin:0", text: "🎉" }));
        oyun.appendChild(el("h2", { text: "Bitdi! " + xal + " / " + sira.length }));
        oyun.appendChild(el("p", { text: xal >= 8 ? "Afərin! “" + H + "” səsini yaxşı eşidirsən." : "Yaxşıdır! Sözləri ucadan, yavaş de və yenidən sına." }));
        oyun.appendChild(el("button", { type: "button", class: "btn", text: "🔁 Yeni sözlərlə", onclick: basla }));
        return;
      }
      cariSoz = sira[raund];
      oyun.appendChild(el("p", { style: "color:var(--zeif);margin:0", text: "Söz " + (raund + 1) + " / " + sira.length + " · Xal: " + xal }));
      oyun.appendChild(el("p", { style: "font-size:4.5rem;margin:6px 0", "aria-hidden": "true", text: cariSoz[0] }));
      oyun.appendChild(el("p", { style: "font-size:1.8rem;font-weight:800;margin:0 0 10px", text: cariSoz[1] }));
      oyun.appendChild(el("button", { type: "button", class: "btn ikinci", text: "🔊 Dinlə", onclick: function () { sozuDe(cariSoz[1]); } }));
      oyun.appendChild(el("h3", { style: "margin-top:16px", text: "Bu sözdə “" + H + "” səsi varmı?" }));
      var net = el("p", { class: "test-netice", role: "status", "aria-live": "polite" });
      var q = el("div", { class: "dugme-qrup", style: "justify-content:center" });
      function cvb(beli) {
        var duz = (cariSoz[1].indexOf(hedef) >= 0) === beli;
        if (duz) xal++;
        var yer = cariSoz[1].indexOf(hedef);
        net.textContent = (duz ? "✔ Düzdür! " : "✘ Bir də qulaq as. ") + (yer >= 0 ? "“" + cariSoz[1] + "” sözündə “" + H + "” səsi " + (yer === 0 ? "əvvəldədir." : yer === cariSoz[1].length - 1 ? "sondadır." : "ortadadır.") : "“" + cariSoz[1] + "” sözündə “" + H + "” səsi yoxdur.");
        q.querySelectorAll("button").forEach(function (b) { b.disabled = true; });
        q.appendChild(el("button", { type: "button", class: "btn", text: "Növbəti →", onclick: function () { raund++; goster(); } }));
        q.lastChild.focus();
      }
      q.appendChild(el("button", { type: "button", class: "btn boyuk", text: "✅ Var", onclick: function () { cvb(true); } }));
      q.appendChild(el("button", { type: "button", class: "btn boyuk ikinci", text: "❌ Yoxdur", onclick: function () { cvb(false); } }));
      oyun.appendChild(q); oyun.appendChild(net);
    }
  }

  // ================= Hecalara böl =================
  if (bolme === "heca") {
    var sira2 = [], r2 = 0, xal2 = 0;
    K.appendChild(el("p", { "data-oxu": "", text: "Sözü ucadan de və hər hecada bir dəfə əl çal. Neçə dəfə əl çaldın? Bil: Azərbaycan dilində sözdə neçə sait varsa, o qədər heca var." }));
    var oyun2 = el("div", { class: "blok", style: "margin-top:16px;text-align:center" });
    K.appendChild(oyun2);
    function basla2() { sira2 = qarisdir(SOZLER).slice(0, 10); r2 = 0; xal2 = 0; goster2(); }
    function goster2() {
      oyun2.textContent = "";
      if (r2 >= sira2.length) {
        oyun2.appendChild(el("p", { style: "font-size:3rem;margin:0", text: "👏" }));
        oyun2.appendChild(el("h2", { text: "Bitdi! " + xal2 + " / " + sira2.length }));
        oyun2.appendChild(el("button", { type: "button", class: "btn", text: "🔁 Yeni sözlərlə", onclick: basla2 }));
        return;
      }
      var w = sira2[r2], h = hecala(w[1]);
      oyun2.appendChild(el("p", { style: "color:var(--zeif);margin:0", text: "Söz " + (r2 + 1) + " / " + sira2.length + " · Xal: " + xal2 }));
      oyun2.appendChild(el("p", { style: "font-size:4.5rem;margin:6px 0", "aria-hidden": "true", text: w[0] }));
      var sozEl = el("p", { style: "font-size:1.8rem;font-weight:800;margin:0 0 10px;letter-spacing:.04em", text: w[1] });
      oyun2.appendChild(sozEl);
      oyun2.appendChild(el("button", { type: "button", class: "btn ikinci", text: "🔊 Dinlə", onclick: function () { sozuDe(w[1]); } }));
      oyun2.appendChild(el("h3", { style: "margin-top:16px", text: "Neçə heca var?" }));
      var q = el("div", { class: "dugme-qrup", style: "justify-content:center" });
      var net = el("p", { class: "test-netice", role: "status", "aria-live": "polite" });
      [1, 2, 3, 4, 5].forEach(function (n) {
        q.appendChild(el("button", { type: "button", class: "btn boyuk ikinci", text: String(n), "aria-label": n + " heca", onclick: function () {
          var duz = n === h.length; if (duz) xal2++;
          sozEl.textContent = h.join(" - ");
          net.textContent = (duz ? "✔ Düzdür! " : "✘ Düzgün cavab: " + h.length + ". ") + "“" + w[1] + "” = " + h.join(" - ") + " (" + h.length + " heca).";
          sozuDe(h.join(", "));
          q.querySelectorAll("button").forEach(function (b) { b.disabled = true; });
          q.appendChild(el("button", { type: "button", class: "btn", text: "Növbəti →", onclick: function () { r2++; goster2(); } }));
          q.lastChild.focus();
        } }));
      });
      oyun2.appendChild(q); oyun2.appendChild(net);
    }
    basla2();
  }

  // ================= Artikulyasiya gimnastikası =================
  if (bolme === "artik") {
    K.remove();
    addimSimQur(esas, {
      id: "artik", ad: "Artikulyasiya gimnastikası", ikon: "👅",
      baslangic: "Güzgünün qarşısında rahat otur. Hər məşqi yavaş et və 5-ə qədər say.",
      addimlar: [
        { ikon: "😁", dugme: "Qurbağa: gülümsə", metn: "Dodaqlarını geniş gülüşlə dart, dişlər görünsün. 5-ə qədər saxla, sonra rahatla. 5 dəfə." },
        { ikon: "😗", dugme: "Fil xortumu", metn: "Dodaqlarını qabağa uzat, fil xortumu kimi. 5-ə qədər saxla. Sonra gülümsə. Növbə ilə 5 dəfə." },
        { ikon: "🕰️", dugme: "Saat əqrəbi", metn: "Ağzını aç. Dilin ucunu ağzın sağ küncünə, sonra sol küncünə apar: “tik-tak”. 10 dəfə." },
        { ikon: "🎢", dugme: "Yelləncək", metn: "Ağzını aç. Dilin ucunu yuxarı dişlərə, sonra aşağı dişlərə toxundur. 10 dəfə." },
        { ikon: "🐴", dugme: "Atcığaz", metn: "Dilini damağa yapışdır və şaqqıldat, at kimi: “klik-klak”. 10 dəfə." },
        { ikon: "🍄", dugme: "Göbələk", metn: "Dilini bütöv damağa yapışdır, ağzını geniş aç. Dil göbələk papağı kimi qalsın. 5-ə qədər say." },
        { ikon: "🍯", dugme: "Dadlı mürəbbə", metn: "Dilin ucu ilə yuxarı dodağı soldan sağa yala, sanki mürəbbə yalayırsan. 5 dəfə." }
      ],
      son: "Afərin! Bu məşqləri hər gün güzgü qarşısında 5 dəqiqə et: dil və dodaqlar güclənir, səslər daha aydın çıxır."
    }, { siyahiUrl: "nitq.html", siyahiAd: "Başqa test və simulyator", ulduzAcar: "elm_nitq_ulduz" });
    yolGosterici([["index.html", "Ana səhifə"], ["inkluziv.html", "İnklüziv təhsil"], ["nitq.html", "Loqopedik və psixoloji testlər"], [null, "Artikulyasiya gimnastikası"]]);
    return;
  }

  geri(K);
})();
