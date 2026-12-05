// Bu fayl çap üçün iş vərəqlərini qurur: hər simulyator üçün bir səhifəlik vərəq (məqsəd, tapşırıqlar, müşahidə cədvəli, test, özünüqiymətləndirmə).
(function () {
  yolGosterici([["index.html", "Ana səhifə"], ["inkluziv.html", "İnklüziv təhsil"], [null, "İş vərəqləri"]]);
  var params = new URLSearchParams(location.search);
  var sec = document.getElementById("vereq-sec"), yer = document.getElementById("vereqler"), cavab = document.getElementById("cavab-acar");
  sec.appendChild(el("option", { value: "", text: "Hamısı (" + SIMULYATORLAR.length + " vərəq)" }));
  SIMULYATORLAR.forEach(function (s) { sec.appendChild(el("option", { value: s.id, text: s.ikon + " " + s.ad })); });
  sec.value = simTap(params.get("id")) ? params.get("id") : "";

  // Müşahidə cədvəlinin sütunları (simulyatora görə)
  var SUTUN = {
    ohm: ["Gərginlik U (V)", "Müqavimət R (Ω)", "Cərəyan I (A)"],
    atis: ["Bucaq (°)", "Sürət (m/s)", "Məsafə (m)"],
    ph: ["Maddə", "pH", "Mühit"],
    bitki: ["İşıq / su / temperatur", "10 gündən sonra boy", "Vəziyyət"],
    ekosistem: ["Vaxt (ay)", "Dovşan sayı", "Tülkü sayı"],
    kesrler: ["Birinci kəsr", "İşarə (>, <, =)", "İkinci kəsr"],
    fesiller: ["Ay", "Günün uzunluğu (saat)", "Fəsil"],
    robot: ["Səviyyə", "Proqramım", "Neçə blok?"],
    qics: ["İl", "CD4 sayı", "Müalicə var / yox"],
    sulfat: ["Maddə", "Turşu (seyr. / qatı)", "Nə müşahidə etdim?"],
    qicsyol: ["Vəziyyət", "Keçir / keçmir", "Qorunma yolu"]
  };

  function vereq(s) {
    var v = el("article", { class: "vereq" });
    v.appendChild(el("span", { class: "vereq-ikon", "aria-hidden": "true", text: s.ikon }));
    v.appendChild(el("small", { text: "Elm Laboratoriyası · " + FENNLER[s.fenn].ad + " · " + s.sinif }));
    v.appendChild(el("h1", { text: s.ad }));
    v.appendChild(el("p", { text: "Ad, soyad: ______________________   Sinif: ______   Tarix: ____________" }));
    v.appendChild(el("div", { class: "kutu" }, [el("b", { text: "🎯 Məqsəd: " }), s.meqsed]));
    v.appendChild(el("p", { text: "💡 Qısaca: " + s.sade }));
    v.appendChild(el("h2", { text: "1. Təcrübə apar" }));
    var ol = el("ol");
    s.tapsiriq.forEach(function (t) { ol.appendChild(el("li", null, [t, el("div", { class: "sahe-xett" })])); });
    v.appendChild(ol);
    v.appendChild(el("h2", { text: "2. Müşahidə cədvəli" }));
    var t = el("table"); var tr = el("tr");
    SUTUN[s.id].forEach(function (c) { tr.appendChild(el("th", { text: c })); });
    t.appendChild(tr);
    for (var i = 0; i < 4; i++) { var r = el("tr"); SUTUN[s.id].forEach(function () { r.appendChild(el("td")); }); t.appendChild(r); }
    v.appendChild(t);
    v.appendChild(el("h2", { text: "3. Özünü yoxla" }));
    var ol2 = el("ol");
    s.test.forEach(function (q) {
      var li = el("li", null, [el("b", { text: q.s }), el("br")]);
      q.v.forEach(function (x, j) { li.appendChild(el("span", { class: "secim-variant", text: "◯ " + "ABCD"[j] + ") " + x })); });
      ol2.appendChild(li);
    });
    v.appendChild(ol2);
    v.appendChild(el("p", { text: "Bu gün necə oldu?   😊 Asan   😐 Orta   ☹️ Çətin" }));
    if (cavab.checked) {
      v.appendChild(el("p", { style: "font-size:.85em;border-top:1px dashed #999;padding-top:8px", text: "Cavab açarı: " + s.test.map(function (q, i) { return (i + 1) + ") " + "ABCD"[q.d]; }).join("   ") }));
    }
    return v;
  }

  function cek() {
    yer.textContent = "";
    (sec.value ? [simTap(sec.value)] : SIMULYATORLAR).forEach(function (s) { yer.appendChild(vereq(s)); });
    var u = new URL(location.href); if (sec.value) u.searchParams.set("id", sec.value); else u.searchParams.delete("id");
    history.replaceState(null, "", u);
  }
  sec.addEventListener("change", cek);
  cavab.addEventListener("change", cek);
  document.getElementById("cap-et").addEventListener("click", function () { window.print(); });
  cek();
})();
