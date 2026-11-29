// Bu fayl "İnklüziv təhsil" səhifəsini qurur: sadə rejimdə açılan simulyator kartları, ehtiyaca görə bələdçi və hər simulyator üçün 5 addımlıq müəllim/valideyn bələdçisi.
(function () {
  yolGosterici([["index.html", "Ana səhifə"], [null, "İnklüziv təhsil"]]);
  document.getElementById("elc-panel-ac").addEventListener("click", function () { ELC.panelAc(); });

  var sade = document.getElementById("sade-sebeke");
  SIMULYATORLAR.forEach(function (s) {
    sade.appendChild(el("a", { class: "sade-kart", href: "sim.html?id=" + s.id + "&sade=1" }, [
      el("span", { class: "ikon", "aria-hidden": "true", text: s.ikon }),
      el("b", { text: s.ad }),
      el("small", { style: "color:var(--zeif)", text: s.sade })
    ]));
  });

  var eh = document.getElementById("ehtiyac-sebeke");
  EHTIYACLAR.forEach(function (e) {
    var k = el("article", { class: "blok ehtiyac-kart" });
    k.appendChild(el("span", { class: "ikon", "aria-hidden": "true", text: e.ikon }));
    k.appendChild(el("h3", { text: e.ad }));
    var dl = el("dl");
    dl.appendChild(el("dt", { text: "Hansı ayarı açım?" }));
    dl.appendChild(el("dd", { "data-oxu": "", text: e.ayar }));
    dl.appendChild(el("dt", { text: "Hansı simulyator daha uyğundur?" }));
    var dd = el("dd", { class: "dugme-qrup" });
    e.sim.forEach(function (id) { var s = simTap(id); dd.appendChild(el("a", { class: "chip", href: "sim.html?id=" + id, text: s.ikon + " " + s.ad })); });
    dl.appendChild(dd);
    k.appendChild(dl);
    k.appendChild(el("p", { style: "margin:0;font-size:.9rem;color:var(--zeif)", text: "💡 " + e.qeyd }));
    eh.appendChild(k);
  });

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
  ELC.oxuTara();
})();
