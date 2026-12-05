// Bu fayl "İnklüziv təhsil" səhifəsini qurur: ehtiyaca görə bələdçi (bir düymə ilə ayarlar), sadə rejimdə açılan simulyator kartları, sadə lüğət, çap olunan vizual cədvəl və müəllim/valideyn bələdçisi.
(function () {
  yolGosterici([["index.html", "Ana səhifə"], [null, "İnklüziv təhsil"]]);
  document.getElementById("elc-panel-ac").addEventListener("click", function () { ELC.panelAc(); });

  // ---- Hazırda açıq olan ayarlar (istifadəçi nəyin açıq olduğunu bir baxışda görsün) ----
  var AYAR_ADLARI = {
    high_contrast: "yüksək kontrast", dyslexia_font: "disleksiya şrifti", tts_enabled: "səsli oxuma",
    simple_mode: "sadə rejim", beledci: "addım-addım bələdçi", calm_mode: "sakit rejim"
  };
  var vez = document.getElementById("ayar-veziyyet");
  function vezYaz() {
    var a = ELC.ayar(), acig = [];
    if (a.font_scale !== 100) acig.push("şrift " + a.font_scale + "%");
    Object.keys(AYAR_ADLARI).forEach(function (k) { if (a[k]) acig.push(AYAR_ADLARI[k]); });
    vez.textContent = acig.length ? "✔ Hazırda açıq: " + acig.join(", ") + "." : "Hazırda heç bir xüsusi ayar açıq deyil.";
    // Hansı ehtiyacın bütün ayarları açıqdırsa, onun düyməsi "açıqdır" göstərir
    document.querySelectorAll("[data-ehtiyac]").forEach(function (b) {
      var e = EHTIYACLAR.find(function (x) { return x.id === b.dataset.ehtiyac; });
      var hamisi = Object.keys(e.hazir).every(function (k) { return a[k] === e.hazir[k]; });
      b.setAttribute("aria-pressed", hamisi ? "true" : "false");
      b.textContent = hamisi ? "✔ Ayarlar açıqdır" : "⚙️ Bu ayarları aç";
    });
  }
  document.addEventListener("elm:ayar", vezYaz);
  document.getElementById("ayar-sifirla").addEventListener("click", function () {
    ELC.toplu({ font_scale: 100, high_contrast: false, dyslexia_font: false, tts_enabled: false, simple_mode: false, beledci: false, calm_mode: false });
    toast("Ayarlar sıfırlandı.");
  });

  // ---- Ehtiyaca görə bələdçi ----
  var eh = document.getElementById("ehtiyac-sebeke");
  EHTIYACLAR.forEach(function (e) {
    var k = el("article", { class: "blok ehtiyac-kart", "aria-labelledby": "eh-" + e.id });
    k.appendChild(el("span", { class: "ikon", "aria-hidden": "true", text: e.ikon }));
    k.appendChild(el("h3", { id: "eh-" + e.id, text: e.ad }));
    var dl = el("dl");
    dl.appendChild(el("dt", { text: "Hansı ayarı açım?" }));
    dl.appendChild(el("dd", { "data-oxu": "", text: e.ayar }));
    dl.appendChild(el("dt", { text: "Hansı simulyator daha uyğundur?" }));
    var dd = el("dd", { class: "dugme-qrup" });
    e.sim.forEach(function (id) {
      var s = simTap(id);
      dd.appendChild(el("a", { class: "chip", href: "sim.html?id=" + id + (e.sade ? "&sade=1" : ""), text: s.ikon + " " + s.ad + (e.sade ? " (sadə)" : "") }));
    });
    if (e.id === "autizm") dd.appendChild(el("a", { class: "chip", href: "autizm.html", text: "🧩 Autizm üçün xüsusi simulyatorlar" }));
    dl.appendChild(dd);
    dl.appendChild(el("dt", { text: "Sinifdə nə edim?" }));
    dl.appendChild(el("dd", { "data-oxu": "", text: e.sinifde }));
    k.appendChild(dl);
    k.appendChild(el("p", { style: "margin:0;font-size:.9rem;color:var(--zeif)", text: "💡 " + e.qeyd }));
    var b = el("button", { type: "button", class: "btn", "data-ehtiyac": e.id, "aria-describedby": "eh-" + e.id, onclick: function () {
      ELC.toplu(e.hazir);
      toast(e.ad + " üçün ayarlar açıldı. Dəyişmək üçün ♿ düyməsini basın.", "ugur");
    } });
    k.appendChild(b);
    eh.appendChild(k);
  });

  // ---- Autizm üçün xüsusi simulyatorlar ----
  var az = document.getElementById("autizm-sebeke");
  AUTIZM_SIM.forEach(function (s) {
    az.appendChild(el("a", { class: "sade-kart", href: "autizm.html?id=" + s.id }, [
      el("span", { class: "ikon", "aria-hidden": "true", text: s.ikon }),
      el("b", { text: s.ad }),
      el("span", { class: "etiket boz", text: FENNLER[s.fenn].ad + " · " + s.addimlar.length + " addım" }),
      el("small", { style: "color:var(--zeif)", text: s.qisa })
    ]));
  });

  // ---- Sadələşdirilmiş simulyatorlar ----
  var sade = document.getElementById("sade-sebeke");
  SIMULYATORLAR.forEach(function (s) {
    sade.appendChild(el("a", { class: "sade-kart", href: "sim.html?id=" + s.id + "&sade=1" }, [
      el("span", { class: "ikon", "aria-hidden": "true", text: s.ikon }),
      el("b", { text: s.ad }),
      el("span", { class: "etiket boz", text: FENNLER[s.fenn].ad + " · " + s.sinif }),
      el("small", { style: "color:var(--zeif)", text: s.sade })
    ]));
  });

  // ---- Sadə lüğət (axtarışla) ----
  var lug = document.getElementById("luget-siyahi"), lq = document.getElementById("luget-q"), lsay = document.getElementById("luget-say");
  function lugetCek() {
    var q = normallasdir(lq.value);
    lug.textContent = "";
    var n = 0;
    SADE_LUGET.forEach(function (x) {
      var s = simTap(x.sim);
      if (q && normallasdir(x.s + " " + x.t + " " + s.ad).indexOf(q) < 0) return;
      n++;
      var d = el("div", { class: "luget-soz" });
      d.appendChild(el("dt", null, [el("span", { "aria-hidden": "true", text: x.i + " " }), x.s]));
      d.appendChild(el("dd", null, [
        el("span", { "data-oxu": "", text: x.t }),
        el("a", { class: "luget-sim", href: "sim.html?id=" + s.id, text: s.ikon + " " + s.ad })
      ]));
      lug.appendChild(d);
    });
    lsay.textContent = q ? (n ? n + " söz tapıldı." : "Söz tapılmadı. Başqa söz yazın.") : "";
    ELC.oxuTara(lug);
  }
  lq.addEventListener("input", lugetCek);

  // ---- Mənim planım: vizual cədvəl ----
  var vp = document.getElementById("vizual-plan");
  VIZUAL_PLAN.forEach(function (a, i) {
    vp.appendChild(el("li", null, [
      el("span", { class: "nom", "aria-hidden": "true", text: String(i + 1) }),
      el("span", { class: "plan-ikon", "aria-hidden": "true", text: a.i }),
      el("span", { "data-oxu": "", text: a.t })
    ]));
  });
  document.getElementById("plan-cap").addEventListener("click", function () { window.print(); });

  // ---- Müəllim və valideyn üçün: hər simulyator üçün 5 addım ----
  var as = document.getElementById("addim-siyahi");
  SIMULYATORLAR.forEach(function (s) {
    var d = el("details", { class: "akkordeon" });
    d.appendChild(el("summary", null, [el("span", { "aria-hidden": "true", text: s.ikon }), s.ad + " · " + FENNLER[s.fenn].ad]));
    var ic = el("div");
    var ol = el("ol", { class: "addim-5" });
    s.addimlar.forEach(function (a) { ol.appendChild(el("li", { "data-oxu": "", text: a })); });
    ic.appendChild(ol);
    ic.appendChild(el("div", { class: "dugme-qrup", style: "margin-top:12px" }, [
      el("a", { class: "btn kicik", href: "sim.html?id=" + s.id, text: "Simulyatoru aç" }),
      el("a", { class: "btn ikinci kicik", href: "sim.html?id=" + s.id + "&sade=1", text: "🧸 Sadə rejimdə aç" }),
      el("a", { class: "btn ikinci kicik", href: "vereq.html?id=" + s.id, text: "🖨 İş vərəqi" })
    ]));
    d.appendChild(ic);
    as.appendChild(d);
  });

  lugetCek();
  vezYaz();
  ELC.oxuTara();
})();
