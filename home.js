// Bu fayl ana səhifəni idarə edir: axtarış (Azərbaycan hərflərinə həssas deyil), sinif və fənn filtrləri, sıralama, URL-də saxlama, simulyator kartları və canlı "Ən çox açılanlar" sayğacı.
(function () {
  var baxislar = {};          // sim_id → baxış sayı
  var bazaVar = false;
  var url = new URLSearchParams(location.search);
  var v = {
    q: url.get("q") || "",
    seviyye: url.get("sinif") || "",
    fenn: url.get("fenn") || "",
    sade: url.get("sade") === "1",
    sira: url.get("sira") || "populyar"
  };

  var inp = document.getElementById("axtar");
  var sel = document.getElementById("sirala");
  inp.value = v.q; sel.value = v.sira;

  // ---- Filtr çipləri ----
  function chip(yer, metn, aktiv, klik, rengi) {
    var b = el("button", { type: "button", class: "chip", "aria-pressed": aktiv ? "true" : "false", onclick: klik });
    if (rengi) { b.style.setProperty("--fc", rengi); b.appendChild(el("span", { class: "noqte", "aria-hidden": "true" })); }
    b.appendChild(document.createTextNode(metn));
    yer.appendChild(b);
    return b;
  }
  function filtrleriQur() {
    var fs = document.getElementById("filtr-seviyye"), ff = document.getElementById("filtr-fenn"), fsd = document.getElementById("filtr-sade");
    [fs, ff].forEach(function (x) { while (x.children.length > 1) x.removeChild(x.lastChild); });
    fsd.textContent = "";
    chip(fs, "Hamısı", !v.seviyye, function () { v.seviyye = ""; yenile(); });
    Object.keys(SEVIYYELER).forEach(function (k) { chip(fs, SEVIYYELER[k].ad, v.seviyye === k, function () { v.seviyye = v.seviyye === k ? "" : k; yenile(); }); });
    chip(ff, "Hamısı", !v.fenn, function () { v.fenn = ""; yenile(); });
    Object.keys(FENNLER).forEach(function (k) { chip(ff, FENNLER[k].ad, v.fenn === k, function () { v.fenn = v.fenn === k ? "" : k; yenile(); }, FENNLER[k].reng); });
    chip(fsd, "🧸 Sadə rejimi olanlar", v.sade, function () { v.sade = !v.sade; yenile(); }, "var(--ugur)");
  }

  // ---- Axtarış ----
  var indeks = SIMULYATORLAR.map(function (s) {
    return { s: s, metn: normallasdir([s.ad, s.qisa, FENNLER[s.fenn].ad, s.sinif, s.acar.join(" "), s.seviyye.map(function (x) { return SEVIYYELER[x].ad; }).join(" ")].join(" ")) };
  });
  function uygunlar() {
    var sozler = normallasdir(v.q).split(" ").filter(Boolean);
    var r = indeks.filter(function (x) {
      if (v.fenn && x.s.fenn !== v.fenn) return false;
      if (v.seviyye && x.s.seviyye.indexOf(v.seviyye) < 0) return false;
      // hər söz ya tam, ya da sözün başlanğıcı kimi uyğun gəlməlidir
      return sozler.every(function (w) { return x.metn.indexOf(w) >= 0; });
    }).map(function (x) { return x.s; });
    // v.sade: hazırda bütün simulyatorlarda sadə rejim var, filtr yenə də işləyir
    if (v.sade) r = r.filter(function (s) { return !!s.sade; });
    if (v.sira === "ad") r.sort(function (a, b) { return a.ad.localeCompare(b.ad, "az"); });
    else if (v.sira === "sinif") r.sort(function (a, b) { return SEVIYYELER[a.seviyye[0]].sira - SEVIYYELER[b.seviyye[0]].sira || a.ad.localeCompare(b.ad, "az"); });
    else r.sort(function (a, b) { return (baxislar[b.id] || 0) - (baxislar[a.id] || 0); });
    return r;
  }

  // ---- Kartlar ----
  function kart(s) {
    var f = FENNLER[s.fenn];
    var a = el("article", { class: "sim-kart", "data-id": s.id });
    a.style.setProperty("--fc", f.reng);
    var ust = el("div", { class: "ust" }, [el("span", { class: "ikon", "aria-hidden": "true", text: s.ikon })]);
    if (bazaVar) ust.appendChild(el("span", { class: "baxis", "data-baxis": s.id, text: "👁 " + reqem(baxislar[s.id] || 0) }));
    if (s.sade) ust.appendChild(el("span", { class: "sade-nisan", text: "🧸 Sadə rejim" }));
    a.appendChild(ust);
    var ic = el("div", { class: "ic" });
    ic.appendChild(el("h3", null, [el("a", { href: "sim.html?id=" + s.id, text: s.ad })]));
    ic.appendChild(el("p", { text: s.qisa }));
    var et = el("div", { class: "etiketler" });
    et.appendChild(el("span", { class: "etiket fenn", text: f.ikon + " " + f.ad }));
    et.appendChild(el("span", { class: "etiket boz", text: "🎓 " + s.sinif }));
    ic.appendChild(et);
    a.appendChild(ic);
    return a;
  }

  function cek() {
    var r = uygunlar();
    var seb = document.getElementById("sebeke"); seb.textContent = "";
    r.forEach(function (s) { seb.appendChild(kart(s)); });
    var say = document.getElementById("netice-say"); say.textContent = "";
    if (!r.length) {
      seb.appendChild(el("div", { class: "blok bos-veziyyet", style: "grid-column:1/-1" }, [
        el("p", { style: "font-size:2.4rem;margin:0", text: "🔍" }),
        el("p", { text: "Heç nə tapılmadı. Başqa söz yazın və ya filtrləri təmizləyin." }),
        el("button", { type: "button", class: "btn ikinci", text: "Filtrləri təmizlə", onclick: function () { v = { q: "", seviyye: "", fenn: "", sade: false, sira: v.sira }; inp.value = ""; yenile(); inp.focus(); } })
      ]));
      say.textContent = "Nəticə tapılmadı.";
      return;
    }
    say.appendChild(document.createTextNode(r.length + " simulyator tapıldı"));
    if (v.q || v.fenn || v.seviyye || v.sade) {
      var tm = el("button", { type: "button", class: "btn bos kicik", text: "✕ Filtrləri təmizlə", onclick: function () { v = { q: "", seviyye: "", fenn: "", sade: false, sira: v.sira }; inp.value = ""; yenile(); } });
      say.appendChild(tm);
      var paylas = el("button", { type: "button", class: "btn bos kicik", text: "🔗 Bu seçimin linkini kopyala", onclick: async function () {
        try { await navigator.clipboard.writeText(location.href); toast("Link kopyalandı.", "ugur"); } catch (e) { window.prompt("Linki kopyalayın:", location.href); }
      } });
      say.appendChild(paylas);
    }
  }

  // Seçimləri URL-də saxlayır: ?fenn=kimya&q=pH
  function urlYaz() {
    var p = new URLSearchParams();
    if (v.q) p.set("q", v.q);
    if (v.seviyye) p.set("sinif", v.seviyye);
    if (v.fenn) p.set("fenn", v.fenn);
    if (v.sade) p.set("sade", "1");
    if (v.sira !== "populyar") p.set("sira", v.sira);
    var s = p.toString();
    history.replaceState(null, "", location.pathname + (s ? "?" + s : "") + location.hash);
  }
  function yenile() { urlYaz(); filtrleriQur(); cek(); }

  var gecikme;
  inp.addEventListener("input", function () { clearTimeout(gecikme); gecikme = setTimeout(function () { v.q = inp.value.trim(); urlYaz(); cek(); }, 120); });
  sel.addEventListener("change", function () { v.sira = sel.value; yenile(); });

  // ---- Ən çox açılanlar ----
  function topCek(yeniId) {
    var ol = document.getElementById("top-siyahi"); ol.textContent = "";
    var list = SIMULYATORLAR.slice().sort(function (a, b) { return (baxislar[b.id] || 0) - (baxislar[a.id] || 0); }).slice(0, 5);
    var max = Math.max(1, baxislar[list[0].id] || 0);
    list.forEach(function (s) {
      var n = baxislar[s.id] || 0;
      var li = el("li", null, [
        el("a", { href: "sim.html?id=" + s.id, text: s.ikon + " " + s.ad }),
        el("b", { text: reqem(n), "aria-label": reqem(n) + " baxış" }),
        el("span", { class: "zolaq", "aria-hidden": "true" }, [el("i", { style: "width:" + Math.round(100 * n / max) + "%" })])
      ]);
      if (s.id === yeniId) li.classList.add("parilti");
      ol.appendChild(li);
    });
  }

  async function bazaYukle() {
    var b = await DB.baxislar();
    var qeyd = document.getElementById("pop-qeyd");
    if (!b) {
      qeyd.hidden = false;
      qeyd.textContent = DB.hazir ? "Sayğacı yükləmək alınmadı. Simulyatorlar yenə də işləyir." : DB.qosulmaMesaji();
      document.getElementById("top-siyahi").hidden = true;
      return;
    }
    bazaVar = true; baxislar = b;
    topCek(); cek();
    var c = DB.baxislariIzle(function (yeni) {
      baxislar[yeni.sim_id] = yeni.views;
      topCek(yeni.sim_id);
      var x = document.querySelector('[data-baxis="' + yeni.sim_id + '"]');
      if (x) { x.textContent = "👁 " + reqem(yeni.views); x.classList.add("parilti"); }
    });
    if (c) document.getElementById("canli-nisan").appendChild(el("span", { class: "canli", text: "Canlı" }));
  }

  // Simulyator sayını avtomatik yazır (yeni simulyator əlavə olunanda HTML-i dəyişmək lazım deyil)
  var sayP = document.querySelector("#simulyatorlar .bolme-bas p");
  if (sayP) sayP.textContent = Object.keys(FENNLER).length + " fənn, " + SIMULYATORLAR.length + " interaktiv laboratoriya. Hamısı girişsiz açılır.";
  // ---- Müəllimlərin hazırladığı (admin təsdiqli) simulyatorlar ----
  async function muellimSimleri() {
    var seb = document.getElementById("muellim-sebeke"), qeyd = document.getElementById("muellim-qeyd");
    var list = await DB.paylasilanSimler();
    if (!list || !list.length) {
      qeyd.hidden = false;
      qeyd.textContent = !DB.hazir ? DB.qosulmaMesaji() : list ? "Hələ paylaşılmış müəllim simulyatoru yoxdur." : "Müəllim simulyatorlarını yükləmək alınmadı.";
      return;
    }
    list.forEach(function (t) {
      var f = FENNLER[t.fenn] || { ad: t.fenn, ikon: "", reng: "var(--esas)" };
      var a = el("article", { class: "sim-kart" });
      a.style.setProperty("--fc", f.reng);
      a.appendChild(el("div", { class: "ust" }, [el("span", { class: "ikon", "aria-hidden": "true", text: t.ikon }), el("span", { class: "sade-nisan", text: "🧑‍🏫 Müəllimdən" })]));
      var ic = el("div", { class: "ic" });
      ic.appendChild(el("h3", null, [el("a", { href: "tsim.html?id=" + t.id, text: t.ad })]));
      ic.appendChild(el("p", { text: t.qisa }));
      ic.appendChild(el("div", { class: "etiketler" }, [
        el("span", { class: "etiket fenn", text: f.ikon + " " + f.ad }),
        el("span", { class: "etiket boz", text: "🎓 " + ((SEVIYYELER[t.seviyye] || {}).ad || "") }),
        el("span", { class: "etiket boz", text: (Array.isArray(t.addimlar) ? t.addimlar.length : 0) + " addım" })
      ]));
      a.appendChild(ic);
      seb.appendChild(a);
    });
  }

  // ---- "Haradan başlamalı?" düymələri ----
  // 1: axtarışa keçir; 2 və 3: ən çox açılan (baza yoxdursa, təsadüfi) simulyatoru və onun testini açır
  function baslaQur() {
    var list = SIMULYATORLAR.slice();
    var s = bazaVar ? list.sort(function (a, b) { return (baxislar[b.id] || 0) - (baxislar[a.id] || 0); })[0] : list[Math.floor(Math.random() * list.length)];
    document.getElementById("addim-sina").href = "sim.html?id=" + s.id;
    document.getElementById("addim-sina-ad").textContent = s.ikon + " " + s.ad + " →";
    document.getElementById("addim-test").href = "sim.html?id=" + s.id + "#test";
  }
  document.getElementById("addim-tap").addEventListener("click", function (e) {
    e.preventDefault();
    document.getElementById("simulyatorlar").scrollIntoView({ behavior: ELC.sakitmi() ? "auto" : "smooth" });
    setTimeout(function () { inp.focus({ preventScroll: true }); }, ELC.sakitmi() ? 0 : 400);
  });
  baslaQur();

  filtrleriQur(); cek(); bazaYukle().then(baslaQur); muellimSimleri();
  if (location.hash === "#simulyatorlar" && (v.fenn || v.q)) setTimeout(function () { document.getElementById("simulyatorlar").scrollIntoView(); }, 50);
})();
