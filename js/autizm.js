// Bu fayl autizm spektrində olan uşaqlar üçün xüsusi simulyator səhifəsini (autizm.html) idarə edir: siyahı və seçilmiş simulyator.
// Simulyatorun özü js/addim-sim.js mühərriki ilə işləyir.
(function () {
  var esas = document.getElementById("esas");
  var params = new URLSearchParams(location.search);
  var sim = AUTIZM_SIM.find(function (s) { return s.id === params.get("id"); });

  var ULDUZ_ACAR = "elm_autizm_ulduz";
  function ulduzlar() { return addimSimUlduzlar(ULDUZ_ACAR); }

  // ---- Siyahı: hansı simulyatoru seçim ----
  if (!sim) {
    yolGosterici([["index.html", "Ana səhifə"], ["inkluziv.html", "İnklüziv təhsil"], [null, "Autizm üçün simulyatorlar"]]);
    var k = el("div", { class: "konteyner bolme" });
    k.appendChild(el("h1", { text: "🧩 Autizm üçün xüsusi simulyatorlar" }));
    k.appendChild(el("p", { class: "az-giris", "data-oxu": "", text: "Bu simulyatorlar sakit və addım-addımdır. Hər dəfə yalnız bir düymə basılır. Bütün addımlar əvvəlcədən görünür, səs isə yalnız siz açanda çıxır." }));
    var seb = el("div", { class: "sebeke az-siyahi" });
    var u = ulduzlar();
    AUTIZM_SIM.forEach(function (s) {
      var f = FENNLER[s.fenn];
      seb.appendChild(el("a", { class: "sade-kart", href: "autizm.html?id=" + s.id }, [
        el("span", { class: "ikon", "aria-hidden": "true", text: s.ikon }),
        el("b", { text: s.ad }),
        el("span", { class: "etiket boz", text: f.ikon + " " + f.ad + " · " + s.addimlar.length + " addım" }),
        el("small", { style: "color:var(--zeif)", text: s.qisa }),
        u[s.id] ? el("small", { class: "az-ulduz-say", text: "⭐ " + u[s.id] + " dəfə bitirdin" }) : null
      ]));
    });
    k.appendChild(seb);
    var q = el("section", { class: "blok qeyd", style: "margin-top:22px", "aria-labelledby": "az-nece" });
    q.appendChild(el("h2", { id: "az-nece", style: "font-size:1.1rem", text: "Müəllim və valideyn üçün: bu simulyatorlar necə qurulub?" }));
    var ul = el("ul", { style: "margin:.4em 0 0" });
    [
      "Proqnozlaşdırıla bilən: bütün addımlar yuxarıda şəkillə görünür, “İndi” və “Sonra” lövhəsi növbəti addımı əvvəlcədən deyir.",
      "Bir dəfəyə bir iş: ekranda yalnız bir böyük əsas düymə var.",
      "Sakit: yanıb-sönmə, qəfil hərəkət və avtomatik səs yoxdur. Səsi “🔊 Səs” düyməsi ilə özünüz açırsınız.",
      "Vaxt məhdudiyyəti yoxdur. “⏸ Fasilə” düyməsi istənilən vaxt sakit fasilə ekranı açır.",
      "Səhv etmək mümkün deyil: “← Geri” ilə əvvəlki addıma qayıtmaq olur.",
      "Sonda sakit mükafat (⭐) və “Necə hiss edirsən?” sualı var. Cavab heç yerdə saxlanılmır."
    ].forEach(function (t) { ul.appendChild(el("li", { "data-oxu": "", text: t })); });
    q.appendChild(ul);
    k.appendChild(q);
    esas.appendChild(k);
    ELC.oxuTara(k);
    return;
  }

  // ---- Simulyator ----
  document.title = sim.ad + " · Autizm üçün simulyatorlar · Elm Laboratoriyası";
  yolGosterici([["index.html", "Ana səhifə"], ["inkluziv.html", "İnklüziv təhsil"], ["autizm.html", "Autizm üçün simulyatorlar"], [null, sim.ad]]);
  addimSimQur(esas, sim, { siyahiUrl: "autizm.html", siyahiAd: "Başqa simulyator", ulduzAcar: ULDUZ_ACAR });
})();
