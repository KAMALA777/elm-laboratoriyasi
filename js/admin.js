// Bu fayl admin səhifəsidir: yalnız "admins" cədvəlində olan istifadəçi ümumi statistikanı görür (şəxsi məlumat göstərilmir),
// müəllim müraciətlərini təsdiqləyir və müəllim simulyatorlarına paylaşma icazəsi verir.
(function () {
  yolGosterici([["index.html", "Ana səhifə"], ["hesab.html", "Hesabım"], [null, "Admin"]]);
  var yer = document.getElementById("admin-yer");
  var ROL = { sagird: "🎒 Şagird", muellim: "🧑‍🏫 Müəllim", valideyn: "👪 Valideyn", secilmeyib: "Seçilməyib" };
  function yox(metn) { yer.textContent = ""; yer.appendChild(el("div", { class: "blok bos-veziyyet" }, [el("p", { style: "font-size:2.4rem;margin:0", text: "🚫" }), el("p", { text: metn })])); }

  document.addEventListener("elm:istifadeci", async function (e) {
    if (!DB.hazir) return yox(DB.qosulmaMesaji());
    if (!e.detail) return yox("Bu səhifəyə giriş yoxdur. Əvvəlcə Google ilə daxil olun.");
    if (!(await DB.adminmi())) return yox("Bu səhifəyə giriş yoxdur.");
    var s = await DB.adminStat();
    if (!s) return yox("Statistikanı yükləmək alınmadı.");
    yer.textContent = "";
    var umumi = (s.views || []).reduce(function (a, v) { return a + Number(v.views); }, 0);
    var testSay = (s.quizzes || []).reduce(function (a, q) { return a + Number(q.count); }, 0);
    yer.appendChild(el("div", { class: "stat-kartlar" }, [
      el("div", { class: "blok" }, [el("b", { text: reqem(s.users_total) }), "istifadəçi"]),
      el("div", { class: "blok" }, [el("b", { text: reqem(s.users_last_7_days) }), "son 7 gündə yeni"]),
      el("div", { class: "blok" }, [el("b", { text: reqem(umumi) }), "ümumi baxış"]),
      el("div", { class: "blok" }, [el("b", { text: reqem(testSay) }), "həll edilmiş test"])
    ]));
    function cedvel(basliq, bas, setirler) {
      var b = el("section", { class: "blok", style: "margin-top:18px" }, [el("h2", { text: basliq })]);
      var t = el("table", { class: "cedvel" });
      t.appendChild(el("thead", null, [el("tr", null, bas.map(function (h) { return el("th", { scope: "col", text: h }); }))]));
      var tb = el("tbody");
      setirler.forEach(function (r) { tb.appendChild(el("tr", null, r.map(function (c) { return el("td", { text: String(c) }); }))); });
      if (!setirler.length) tb.appendChild(el("tr", null, [el("td", { colspan: bas.length, text: "Hələ məlumat yoxdur." })]));
      t.appendChild(tb); b.appendChild(el("div", { class: "cedvel-sarici" }, [t])); yer.appendChild(b);
    }
    function ad(id) { var x = simTap(id); return x ? x.ikon + " " + x.ad : id; }
    cedvel("Simulyatorlara baxış", ["Simulyator", "Baxış"], (s.views || []).map(function (v) { return [ad(v.sim_id), reqem(v.views)]; }));
    cedvel("Mini-testlər", ["Simulyator", "Test sayı", "Orta bal"], (s.quizzes || []).map(function (q) { return [ad(q.sim_id), q.count, q.avg_percent + "%"]; }));
    cedvel("Rol bölgüsü", ["Rol", "Say"], Object.keys(s.roles || {}).map(function (r) { return [ROL[r] || r, s.roles[r]]; }));
    var mb = el("div", { id: "muellim-bolme" });
    yer.appendChild(mb);
    muellimBolmesi(mb);
  });

  // ---- Müəllimlər və onların simulyatorları (supabase/muellim-simulyatorlari.sql lazımdır) ----
  var MST = { gozleyir: "⏳ Gözləyir", tesdiq: "✅ Təsdiqlənib", redd: "↩️ Rədd edilib", qaralama: "📝 Qaralama" };
  function tarix(t) { return new Date(t).toLocaleDateString("az-AZ"); }
  async function muellimBolmesi(mb) {
    mb.textContent = "";
    var mur = await DB.adminMuracietler();
    var sims = await DB.adminMuellimSimleri();
    if (!mur || !sims) {
      mb.appendChild(el("section", { class: "blok qeyd xeberdar", style: "margin-top:18px" }, [
        el("p", { style: "margin:0", text: "Müəllim simulyatorları bölməsi üçün Supabase-də supabase/muellim-simulyatorlari.sql faylını işə salın." })
      ]));
      return;
    }
    function yenile(ok, metn) { toast(ok ? metn : "Alınmadı, yenidən cəhd edin.", ok ? "ugur" : "xeta"); muellimBolmesi(mb); }

    // Müəllim müraciətləri
    var b1 = el("section", { class: "blok", style: "margin-top:18px", "aria-labelledby": "mur-bas" }, [
      el("h2", { id: "mur-bas", text: "🧑‍🏫 Müəllim müraciətləri" }),
      el("p", { style: "color:var(--zeif)", text: "Yalnız təsdiqlənmiş müəllim simulyator hazırlaya bilər. Şəxsi məlumat göstərilmir: e-poçtu yoxlamaq lazımdırsa, Supabase → Authentication → Users bölməsinə baxın." })
    ]);
    if (!mur.length) b1.appendChild(el("p", { class: "bos-veziyyet", text: "Müraciət yoxdur." }));
    else {
      var t = el("table", { class: "cedvel" });
      t.appendChild(el("thead", null, [el("tr", null, ["Ad", "Tarix", "Vəziyyət", "Qərar"].map(function (h) { return el("th", { scope: "col", text: h }); }))]));
      var tb = el("tbody");
      mur.forEach(function (m) {
        var q = el("td", { class: "dugme-qrup" });
        if (m.status !== "tesdiq") q.appendChild(el("button", { type: "button", class: "btn kicik", text: "✅ Təsdiqlə", "aria-label": m.ad + ": müəllim kimi təsdiqlə", onclick: async function () { yenile(await DB.adminMuellimQerar(m.user_id, true), m.ad + " müəllim kimi təsdiqləndi."); } }));
        if (m.status !== "redd") q.appendChild(el("button", { type: "button", class: "btn bos kicik", text: m.status === "tesdiq" ? "İcazəni götür" : "Rədd et", "aria-label": m.ad + ": " + (m.status === "tesdiq" ? "müəllim icazəsini götür" : "müraciəti rədd et"), onclick: async function () {
          if (m.status === "tesdiq" && !window.confirm(m.ad + " artıq simulyator hazırlaya bilməyəcək və paylaşılmış simulyatorları gizlənəcək. Davam edək?")) return;
          yenile(await DB.adminMuellimQerar(m.user_id, false), "Qərar saxlandı.");
        } }));
        tb.appendChild(el("tr", null, [el("td", { text: m.ad }), el("td", { text: tarix(m.created_at) }), el("td", { text: MST[m.status] || m.status }), q]));
      });
      t.appendChild(tb);
      b1.appendChild(el("div", { class: "cedvel-sarici" }, [t]));
    }
    mb.appendChild(b1);

    // Simulyatorlar: paylaşmaq üçün icazə
    var b2 = el("section", { class: "blok", style: "margin-top:18px", "aria-labelledby": "msim-bas" }, [
      el("h2", { id: "msim-bas", text: "📤 Müəllim simulyatorları: paylaşma icazəsi" }),
      el("p", { style: "color:var(--zeif)", text: "Əvvəl “Önizlə” ilə açıb mətnləri və mənbələri yoxlayın: elmi düzgünlük, uşaq üçün uyğun dil, şəxsi məlumat olmaması, müəllif hüququ (kitab və videolardan icazəsiz böyük hissə köçürülməsin)." })
    ]);
    if (!sims.length) b2.appendChild(el("p", { class: "bos-veziyyet", text: "Yoxlanılacaq simulyator yoxdur." }));
    sims.forEach(function (x) {
      var f = FENNLER[x.fenn] || { ad: x.fenn, ikon: "" };
      var k = el("article", { class: "ms-kart blok", style: "margin-top:12px", "aria-labelledby": "as-" + x.id }, [
        el("div", { class: "ms-ust" }, [el("span", { class: "ikon", "aria-hidden": "true", text: x.ikon }), el("span", { class: "etiket ms-st ms-" + x.status, text: MST[x.status] || x.status })]),
        el("h3", { id: "as-" + x.id, text: x.ad }),
        el("p", { style: "margin:0", text: x.qisa }),
        el("p", { style: "margin:0;color:var(--zeif);font-size:.9rem", text: f.ikon + " " + f.ad + " · " + (SEVIYYELER[x.seviyye] || { ad: x.seviyye }).ad + " · " + x.addim_sayi + " addım · 📚 " + (x.menbe_sayi || 0) + " mənbə · Müəllim: " + x.muellim + " · " + tarix(x.updated_at) })
      ]);
      var q = el("div", { class: "dugme-qrup" });
      q.appendChild(el("a", { class: "btn ikinci kicik", href: "tsim.html?id=" + x.id, text: "👁 Önizlə" }));
      if (x.status !== "tesdiq") q.appendChild(el("button", { type: "button", class: "btn kicik", text: "✅ Paylaşmağa icazə ver", "aria-label": x.ad + ": paylaşmağa icazə ver", onclick: async function () { yenile(await DB.adminSimQerar(x.id, true), "Simulyator paylaşıldı."); } }));
      if (x.status !== "redd") {
        var sid = "sebeb-" + x.id;
        var inp = el("input", { type: "text", id: sid, maxlength: "300", placeholder: "Məsələn: 2-ci addımdakı izahı düzəldin." });
        k.appendChild(el("div", { class: "ms-sahe" }, [el("label", { for: sid, text: "Geri qaytarmaq səbəbi (müəllim görəcək)" }), inp]));
        q.appendChild(el("button", { type: "button", class: "btn bos kicik", text: x.status === "tesdiq" ? "Paylaşımı dayandır" : "↩️ Geri qaytar", "aria-label": x.ad + ": " + (x.status === "tesdiq" ? "paylaşımı dayandır" : "geri qaytar"), onclick: async function () {
          if (!inp.value.trim()) { inp.setAttribute("aria-invalid", "true"); inp.focus(); toast("Müəllim nəyi düzəldəcəyini bilsin: səbəbi yazın.", "xeta"); return; }
          yenile(await DB.adminSimQerar(x.id, false, inp.value.trim()), "Müəllimə geri qaytarıldı.");
        } }));
      }
      k.appendChild(q);
      b2.appendChild(k);
    });
    mb.appendChild(b2);
  }
})();
