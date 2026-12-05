// Bu fayl müəllimin hazırladığı simulyatoru (tsim.html?id=...) bazadan yükləyib addım-addım mühərriklə (js/addim-sim.js) göstərir.
// Təsdiqlənməmiş simulyatoru yalnız onu hazırlayan müəllim və admin görür (bunu bazadakı RLS qaydası yoxlayır).
(function () {
  var esas = document.getElementById("esas");
  var id = new URLSearchParams(location.search).get("id");

  function mesaj(ikon, metn) {
    esas.textContent = "";
    esas.appendChild(el("div", { class: "konteyner bolme" }, [
      el("div", { class: "blok bos-veziyyet" }, [
        el("p", { style: "font-size:3rem;margin:0", "aria-hidden": "true", text: ikon }),
        el("h1", { text: metn }),
        el("a", { class: "btn", href: "index.html#muellim-simler", text: "Müəllim simulyatorlarına bax" })
      ])
    ]));
  }

  var yuklendi = false;
  document.addEventListener("elm:istifadeci", async function () {
    if (yuklendi) return; yuklendi = true;
    yolGosterici([["index.html", "Ana səhifə"], ["index.html#muellim-simler", "Müəllim simulyatorları"], [null, "Simulyator"]]);
    if (!DB.hazir) return mesaj("🔌", DB.qosulmaMesaji());
    var t = await DB.muellimSim(id);
    if (!t || !Array.isArray(t.addimlar) || t.addimlar.length < 2) return mesaj("🔍", "Simulyator tapılmadı və ya hələ paylaşılmayıb.");

    var f = FENNLER[t.fenn] || { ad: "", ikon: "" };
    document.title = t.ad + " · Müəllim simulyatoru · Elm Laboratoriyası";
    yolGosterici([["index.html", "Ana səhifə"], ["index.html#muellim-simler", "Müəllim simulyatorları"], [null, t.ad]]);
    esas.textContent = "";
    if (t.status !== "tesdiq") {
      var ad = { qaralama: "qaralamadır", gozleyir: "admin yoxlayır", redd: "geri qaytarılıb" }[t.status] || t.status;
      esas.appendChild(el("div", { class: "konteyner", style: "padding-top:16px" }, [
        el("p", { class: "qeyd xeberdar", role: "note", text: "👁 Önizləmə: bu simulyator hələ paylaşılmayıb (" + ad + "). Onu yalnız siz və admin görürsünüz." })
      ]));
    }
    esas.appendChild(el("div", { class: "konteyner az-sim", style: "padding-top:16px" }, [
      el("span", { class: "etiket fenn", style: "--fc:" + (f.reng || "var(--esas)"), text: "🧑‍🏫 Müəllim simulyatoru · " + f.ikon + " " + f.ad })
    ]));
    addimSimQur(esas, {
      id: "t-" + t.id, ad: t.ad, ikon: t.ikon, baslangic: t.baslangic,
      addimlar: t.addimlar.map(function (a) { return { ikon: String(a.ikon || ""), dugme: String(a.dugme), metn: String(a.metn) }; }),
      son: t.son
    }, { siyahiUrl: "index.html#muellim-simler", siyahiAd: "Başqa simulyator", ulduzAcar: "elm_muellim_ulduz" });
    // Müəllimin əlavə etdiyi mənbələr (PDF, şəkil, video, YouTube, TRIMS, elektron dərslik, mətn)
    if (Array.isArray(t.menbeler) && t.menbeler.length) {
      var my = el("div", { class: "konteyner az-sim", style: "margin-top:18px" });
      esas.appendChild(my);
      MENBE.goster(my, t.menbeler);
    }
  });
})();
