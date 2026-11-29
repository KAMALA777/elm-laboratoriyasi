// Bu fayl admin səhifəsidir: yalnız "admins" cədvəlində olan istifadəçi ümumi statistikanı görür (şəxsi məlumat göstərilmir).
(function () {
  yolGosterici([["index.html", "Ana səhifə"], ["hesab.html", "Hesabım"], [null, "Admin"]]);
  var yer = document.getElementById("admin-yer");
  var ROL = { sagird: "🎒 Şagird", muellim: "🧑‍🏫 Müəllim", valideyn: "👪 Valideyn", secilmeyib: "Seçilməyib" };
  function yox(metn) { yer.textContent = ""; yer.appendChild(el("div", { class: "blok bos-veziyyet" }, [el("p", { style: "font-size:2.4rem;margin:0", text: "🚫" }), el("p", { text: metn })])); }

  document.addEventListener("elm:istifadeci", async function (e) {
    if (!DB.hazir) return yox("Baza hələ qoşulmayıb.");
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
  });
})();
