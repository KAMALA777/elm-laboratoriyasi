// Bu fayl "addım-addım" simulyator mühərrikidir: autizm üçün simulyatorlar və müəllimlərin hazırladığı simulyatorlar bununla işləyir.
// Qaydalar: hər dəfə yalnız bir əsas düymə, bütün addımlar əvvəlcədən görünür ("İndi / Sonra"), qəfil səs və animasiya yoxdur,
// səs yalnız istəyə görə açılır, istənilən vaxt fasilə vermək olur, sonda sakit mükafat (ulduz) var. Vaxt məhdudiyyəti yoxdur.
// İstifadə: addimSimQur(esas, sim, { siyahiUrl: "...", siyahiAd: "...", ulduzAcar: "..." })
// sim: { id, ad, ikon, baslangic, addimlar: [{ ikon, dugme, metn }], son, sehne?(i) }. Bütün mətnlər DOM-a textContent ilə yazılır.
(function () {
  var SES_ACAR = "elm_autizm_ses";
  window.addimSimUlduzlar = function (acar) { try { return JSON.parse(localStorage.getItem(acar) || "{}"); } catch (e) { return {}; } };

  window.addimSimQur = function (esas, sim, o) {
  var ULDUZ_ACAR = o.ulduzAcar || "elm_autizm_ulduz";
  function ulduzlar() { return addimSimUlduzlar(ULDUZ_ACAR); }
  if (!sim.baslangic) sim.baslangic = "Hazırsan? Birinci düyməni bas.";
  var N = sim.addimlar.length;
  var addim = 0; // neçə addım bitib (0 = başlanğıc vəziyyəti)
  var ses = localStorage.getItem(SES_ACAR) === "1";
  var sayildi = false; // bu dəfəki keçid ulduz qazandımı? ("Geri" ilə qayıdıb yenidən bitirəndə ikinci ulduz verilmir)

  var kont = el("div", { class: "konteyner bolme az-sim" });
  kont.appendChild(el("h1", null, [el("span", { "aria-hidden": "true", text: sim.ikon + " " }), sim.ad]));

  // Addımlar zolağı (vizual cədvəl): hamısı əvvəlcədən görünür
  var zolaq = el("ol", { class: "az-zolaq", "aria-label": "Addımlar" });
  sim.addimlar.forEach(function (a, i) {
    zolaq.appendChild(el("li", null, [
      el("span", { class: "az-z-ikon", "aria-hidden": "true", text: a.ikon }),
      el("span", { class: "az-z-ad", text: a.dugme }),
      el("span", { class: "az-z-vez" })
    ]));
  });
  kont.appendChild(zolaq);

  // İndi / Sonra lövhəsi
  var indiEl = el("b"), sonraEl = el("b");
  kont.appendChild(el("div", { class: "az-indi-sonra" }, [
    el("div", { class: "az-indi" }, [el("small", { text: "İNDİ" }), indiEl]),
    el("div", { class: "az-sonra" }, [el("small", { text: "SONRA" }), sonraEl])
  ]));

  // Şəkil və söz
  var sehne = el("div", { class: "az-sehne", role: "img" });
  kont.appendChild(sehne);
  var soz = el("p", { class: "az-soz", "aria-live": "polite" });
  kont.appendChild(soz);

  // Əsas düymə (hər dəfə yalnız bu)
  var esasBtn = el("button", { type: "button", class: "btn boyuk az-esas" });
  kont.appendChild(esasBtn);

  // Köməkçi düymələr
  var geriBtn = el("button", { type: "button", class: "btn ikinci", text: "← Geri" });
  var yenidenBtn = el("button", { type: "button", class: "btn ikinci", text: "🔁 Yenidən başla" });
  var sesBtn = el("button", { type: "button", class: "btn ikinci" });
  var fasileBtn = el("button", { type: "button", class: "btn ikinci", text: "⏸ Fasilə" });
  kont.appendChild(el("div", { class: "dugme-qrup az-alet" }, [geriBtn, fasileBtn, sesBtn, yenidenBtn]));

  // Son kartı (mükafat)
  var son = el("section", { class: "blok az-son", hidden: true, "aria-labelledby": "az-son-bas" });
  kont.appendChild(son);

  esas.appendChild(kont);

  function sesYaz() {
    sesBtn.setAttribute("aria-pressed", ses ? "true" : "false");
    sesBtn.textContent = ses ? "🔊 Səs: açıq" : "🔈 Səs: bağlı";
  }
  function de(metn) { if (ses) ELC.oxu(metn, null); }

  function goster(elan) {
    // Zolaq: bitən addımlarda ✓ və "bitdi" sözü (rəng yeganə işarə deyil)
    zolaq.querySelectorAll("li").forEach(function (li, i) {
      var v = i < addim ? "bitdi" : i === addim ? "indi" : "sonra";
      li.className = "az-" + v;
      li.querySelector(".az-z-vez").textContent = v === "bitdi" ? "✓ bitdi" : v === "indi" ? "● indi" : "sonra";
      if (v === "indi") li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current");
    });
    var cari = sim.addimlar[addim], novbeti = sim.addimlar[addim + 1];
    indiEl.textContent = cari ? cari.ikon + " " + cari.dugme : "⭐ Bitdi!";
    sonraEl.textContent = novbeti ? novbeti.ikon + " " + novbeti.dugme : cari ? "⭐ Bitdi!" : "🔁 İstəsən, yenidən";

    var metn = addim === 0 ? sim.baslangic : sim.addimlar[addim - 1].metn;
    if (sim.sehne) {
      sehne.innerHTML = sim.sehne(addim); // şəkil yalnız bizim sabit SVG mətnimizdir, istifadəçi məlumatı deyil
    } else {
      // Müəllim simulyatoru: şəkil əvəzinə böyük emoji (yalnız textContent ilə yazılır)
      sehne.textContent = "";
      sehne.appendChild(el("div", { class: "az-emoji-sehne" }, [el("span", { text: addim === 0 ? sim.ikon : sim.addimlar[addim - 1].ikon || sim.ikon })]));
    }
    sehne.setAttribute("aria-label", metn);
    soz.textContent = metn;

    esasBtn.hidden = addim >= N;
    if (cari) esasBtn.textContent = cari.ikon + " " + cari.dugme;
    geriBtn.disabled = addim === 0;
    son.hidden = addim < N;
    if (elan) de(metn);
  }

  function bitir() {
    var u = ulduzlar();
    if (!sayildi) { u[sim.id] = (u[sim.id] || 0) + 1; localStorage.setItem(ULDUZ_ACAR, JSON.stringify(u)); sayildi = true; }
    son.textContent = "";
    son.appendChild(el("p", { class: "az-ulduz", "aria-hidden": "true", text: "⭐" }));
    son.appendChild(el("h2", { id: "az-son-bas", text: "Bacardın! Bütün addımları bitirdin." }));
    son.appendChild(el("p", { "data-oxu": "", text: sim.son }));
    son.appendChild(el("p", { style: "color:var(--zeif)", text: "Bu simulyatoru " + u[sim.id] + " dəfə bitirmisən." }));
    son.appendChild(el("h3", { id: "az-hiss", text: "Necə hiss edirsən?" }));
    var hq = el("div", { class: "dugme-qrup", role: "group", "aria-labelledby": "az-hiss" });
    var hissCavab = el("p", { role: "status" });
    [["😊", "Yaxşı"], ["😐", "Belə-belə"], ["😟", "Yoruldum"]].forEach(function (h) {
      hq.appendChild(el("button", { type: "button", class: "btn ikinci az-hiss", "aria-pressed": "false", onclick: function (e) {
        hq.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", b === e.currentTarget ? "true" : "false"); });
        hissCavab.textContent = h[1] === "Yoruldum" ? "Yaxşı ki, dedin. İndi fasilə vaxtıdır." : "Təşəkkür edirəm ki, dedin.";
        de(hissCavab.textContent);
      } }, [el("span", { "aria-hidden": "true", text: h[0] + " " }), h[1]]));
    });
    son.appendChild(hq);
    son.appendChild(hissCavab);
    son.appendChild(el("div", { class: "dugme-qrup", style: "margin-top:12px" }, [
      el("button", { type: "button", class: "btn", text: "🔁 Yenidən et", onclick: function () { addim = 0; sayildi = false; goster(true); esasBtn.focus(); } }),
      el("a", { class: "btn ikinci", href: o.siyahiUrl, text: o.siyahiAd || "Başqa simulyator" })
    ]));
    ELC.oxuTara(son);
  }

  esasBtn.addEventListener("click", function () {
    if (addim >= N) return;
    addim++;
    goster(true);
    if (addim >= N) { bitir(); de("Bacardın! " + sim.son); son.querySelector("h2").setAttribute("tabindex", "-1"); son.querySelector("h2").focus(); }
  });
  geriBtn.addEventListener("click", function () { if (addim > 0) { addim--; goster(true); if (!esasBtn.hidden) esasBtn.focus(); } });
  yenidenBtn.addEventListener("click", function () { addim = 0; sayildi = false; goster(true); esasBtn.focus(); });
  sesBtn.addEventListener("click", function () {
    ses = !ses; localStorage.setItem(SES_ACAR, ses ? "1" : "0"); sesYaz();
    if (!ses && window.speechSynthesis) speechSynthesis.cancel();
  });

  // Fasilə: sakit ekran, yavaş nəfəs dairəsi (sakit rejimdə və "hərəkəti azalt" ayarında dairə hərəkət etmir)
  var fasile = el("dialog", { class: "az-fasile", "aria-labelledby": "az-f-bas" }, [
    el("div", { class: "az-nefes", "aria-hidden": "true" }),
    el("h2", { id: "az-f-bas", text: "⏸ Fasilə" }),
    el("p", { text: "Yavaş nəfəs al. Nəfəs ver. Hazır olanda davam et." }),
    el("button", { type: "button", class: "btn boyuk", text: "▶ Davam et", onclick: function () { fasile.close(); } })
  ]);
  document.body.appendChild(fasile);
  fasileBtn.addEventListener("click", function () { if (window.speechSynthesis) speechSynthesis.cancel(); fasile.showModal(); });
  fasile.addEventListener("close", function () { fasileBtn.focus(); });

  sesYaz();
  goster(false);
  ELC.oxuTara(kont);
  };
})();
