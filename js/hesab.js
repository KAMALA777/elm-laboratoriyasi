// Bu fayl "Hesabım" səhifəsini qurur: profil (rol, sinif səviyyəsi), seçilmişlər, test nəticələri (CSV endirmə), ayarlar, çıxış və "Hesabımı sil".
(function () {
  yolGosterici([["index.html", "Ana səhifə"], [null, "Hesabım"]]);
  var yer = document.getElementById("hesab-yer");
  var ROLLAR = [["sagird", "🎒 Şagird"], ["muellim", "🧑‍🏫 Müəllim"], ["valideyn", "👪 Valideyn"]];
  var SINIF = [["", "Seçilməyib"], ["ibtidai", "İbtidai (1–4)"], ["orta", "Orta (5–9)"], ["yuxari", "Yuxarı (10–11)"]];

  function tarix(s) { var d = new Date(s); return d.toLocaleDateString("az-AZ") + " " + d.toLocaleTimeString("az-AZ", { hour: "2-digit", minute: "2-digit" }); }

  function girisYoxdur() {
    yer.textContent = "";
    var b = el("div", { class: "blok", style: "max-width:640px" });
    b.appendChild(el("p", { style: "font-size:2.6rem;margin:0", "aria-hidden": "true", text: "🔐" }));
    b.appendChild(el("h2", { text: "Google ilə daxil olun" }));
    b.appendChild(el("p", { "data-oxu": "", text: "Saytın hamısı girişsiz işləyir. Daxil olsanız, seçilmiş simulyatorlarınız, test nəticələriniz və əlçatanlıq ayarlarınız bütün cihazlarınızda saxlanılır." }));
    if (!DB.hazir) {
      b.appendChild(el("p", { class: "qeyd xeberdar", text: DB.qosulmaMesaji() }));
    } else {
      var g = el("button", { type: "button", class: "btn btn-google boyuk" });
      g.innerHTML = GOOGLE_IKON + "<span>Google ilə daxil ol</span>";
      g.querySelector("span").style.display = "inline";
      g.addEventListener("click", DB.googleIleDaxil);
      b.appendChild(g);
    }
    b.appendChild(el("p", { style: "font-size:.9rem;color:var(--zeif);margin-top:16px", text: "Biz yalnız adınızı və profil şəklinizi saxlayırıq. Ətraflı: Haqqımızda → Məxfilik." }));
    yer.appendChild(b);
    ELC.oxuTara(yer);
  }

  async function goster(user) {
    yer.textContent = "";
    var md = user.user_metadata || {};
    var p = (await DB.profil()) || {};
    var izgara = el("div", { class: "hesab-izgara" });
    var sol = el("div", { style: "display:grid;gap:18px" });
    var sag = el("div", { style: "display:grid;gap:18px" });
    izgara.appendChild(sol); izgara.appendChild(sag);

    // Profil
    var pb = el("section", { class: "blok", "aria-labelledby": "profil-bas" });
    var ad = p.full_name || md.full_name || md.name || "İstifadəçi";
    var bas = el("div", { class: "profil-bas" });
    var sekil = p.avatar_url || md.avatar_url;
    if (sekil && /^https:\/\//.test(sekil)) bas.appendChild(el("img", { src: sekil, alt: "", referrerpolicy: "no-referrer" }));
    else bas.appendChild(el("span", { class: "bas-herf", "aria-hidden": "true", text: ad.charAt(0).toUpperCase() }));
    bas.appendChild(el("div", null, [el("h2", { id: "profil-bas", style: "margin:0", text: ad }), el("small", { style: "color:var(--zeif)", text: "Google hesabı ilə daxil olmusunuz" })]));
    pb.appendChild(bas);
    var rolQ = el("div", { class: "secim", style: "margin-top:16px" }, [el("span", { text: "Mən kiməm?" })]);
    var rq = el("div", { class: "dugme-qrup", role: "group", "aria-label": "Rol" });
    ROLLAR.forEach(function (r) {
      var b = el("button", { type: "button", class: "btn ikinci kicik", "aria-pressed": p.role === r[0] ? "true" : "false", text: r[1], onclick: async function () {
        var ok = await DB.profilYenile({ role: r[0] });
        if (ok) { p.role = r[0]; rq.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); toast("Rol yadda saxlandı.", "ugur"); document.dispatchEvent(new Event("elm:rol")); goster(user); }
        else toast("Saxlamaq alınmadı.", "xeta");
      } });
      rq.appendChild(b);
    });
    rolQ.appendChild(rq); pb.appendChild(rolQ);
    var sinif = el("label", { class: "secim", style: "margin-top:12px" }, [el("span", { text: "Sinif səviyyəsi (istəyə bağlı)" })]);
    var ss = el("select");
    SINIF.forEach(function (s) { ss.appendChild(el("option", { value: s[0], text: s[1] })); });
    ss.value = p.grade_level || "";
    ss.addEventListener("change", async function () {
      var ok = await DB.profilYenile({ grade_level: ss.value || null });
      toast(ok ? "Sinif səviyyəsi yadda saxlandı." : "Saxlamaq alınmadı.", ok ? "ugur" : "xeta");
    });
    sinif.appendChild(ss); pb.appendChild(sinif);
    if (p.grade_level) pb.appendChild(el("p", { style: "margin:12px 0 0" }, [el("a", { href: "index.html?sinif=" + p.grade_level + "#simulyatorlar", text: "→ Mənim səviyyəmə uyğun simulyatorlar" })]));
    pb.appendChild(el("div", { class: "dugme-qrup", style: "margin-top:16px" }, [el("button", { type: "button", class: "btn ikinci", text: "Çıxış", onclick: DB.cixis })]));
    sol.appendChild(pb);

    // Ayarlar
    var ab = el("section", { class: "blok", "aria-labelledby": "ayar-bas" });
    ab.appendChild(el("h2", { id: "ayar-bas", text: "♿ Əlçatanlıq ayarları" }));
    ab.appendChild(el("p", { style: "color:var(--zeif)", text: "Ayarlarınız hesabınızda saxlanılır və başqa cihazda daxil olanda avtomatik açılır." }));
    ab.appendChild(el("button", { type: "button", class: "btn", text: "Ayarları dəyiş", onclick: function () { ELC.panelAc(); } }));
    sol.appendChild(ab);

    // Müəllim studiyası: yalnız "Müəllim" rolunu seçənlərə və təsdiqlənmiş müəllimlərə görünür (şagirdə yox)
    var muellim = await DB.muellimmi();
    if (muellim || p.role === "muellim") {
      sol.appendChild(el("section", { class: "blok", "aria-labelledby": "studiya-bas" }, [
        el("h2", { id: "studiya-bas", text: "🧑‍🏫 Müəllim studiyası" }),
        el("p", { style: "color:var(--zeif)", text: muellim
          ? "Addım-addım simulyator hazırlayın. Admin icazə verəndən sonra hamı görəcək."
          : "Simulyator hazırlamaq üçün müəllim olduğunuzu admin təsdiqləməlidir. Studiyada müraciət edə bilərsiniz." }),
        el("a", { class: "btn", href: "muellim.html", text: muellim ? "Studiyanı aç" : "Müraciət et" })
      ]));
    }

    // Admin keçidi
    if (await DB.adminmi()) sol.appendChild(el("div", { class: "blok" }, [el("a", { class: "btn ikinci", href: "admin.html", text: "📊 Admin statistikası" })]));

    // Hesabı sil
    var sb = el("section", { class: "blok", "aria-labelledby": "sil-bas", style: "border-color:var(--xeta)" });
    sb.appendChild(el("h2", { id: "sil-bas", text: "Hesabı silmək" }));
    sb.appendChild(el("p", { style: "color:var(--zeif)", text: "Profiliniz, ayarlarınız, seçilmişləriniz və test nəticələriniz tamamilə silinəcək. Bunu geri qaytarmaq olmur." }));
    sb.appendChild(el("button", { type: "button", class: "btn tehluke", text: "🗑 Hesabımı sil", onclick: async function () {
      if (!window.confirm("Hesabınızı və bütün məlumatlarınızı həmişəlik silmək istəyirsiniz?")) return;
      var ok = await DB.hesabiSil();
      if (ok) { toast("Hesabınız silindi.", "ugur"); setTimeout(function () { location.href = "index.html"; }, 1200); }
      else toast("Silmək alınmadı. Yenidən cəhd edin.", "xeta");
    } }));
    sol.appendChild(sb);

    // Seçilmişlər
    var fb = el("section", { class: "blok", "aria-labelledby": "sec-bas" });
    fb.appendChild(el("h2", { id: "sec-bas", text: "★ Seçilmiş simulyatorlar" }));
    var fav = await DB.secilmisler();
    if (!fav.length) fb.appendChild(el("p", { class: "bos-veziyyet", text: "Hələ seçilmiş simulyator yoxdur. Simulyator səhifəsində “☆ Seçilmişlərə əlavə et” düyməsini basın." }));
    else {
      var fl = el("div", { class: "secilmis-siyahi" });
      fav.forEach(function (f) {
        var s = simTap(f.sim_id); if (!s) return;
        var row = el("div", { style: "display:flex;gap:8px;align-items:center" });
        row.appendChild(el("a", { href: "sim.html?id=" + s.id, style: "flex:1" }, [el("span", { "aria-hidden": "true", text: s.ikon }), s.ad]));
        row.appendChild(el("button", { type: "button", class: "btn bos kicik", "aria-label": s.ad + " seçilmişlərdən çıxar", text: "✕", onclick: async function () {
          if (await DB.secilmisDeyis(s.id, false)) { row.remove(); toast("Seçilmişlərdən çıxarıldı."); }
        } }));
        fl.appendChild(row);
      });
      fb.appendChild(fl);
    }
    sag.appendChild(fb);

    // Nəticələr
    var nb = el("section", { class: "blok", "aria-labelledby": "net-bas" });
    var nbas = el("div", { class: "bolme-bas", style: "margin-bottom:10px" }, [el("h2", { id: "net-bas", style: "margin:0", text: "✅ Test nəticələrim" })]);
    nb.appendChild(nbas);
    var nets = await DB.neticeler();
    if (!nets.length) nb.appendChild(el("p", { class: "bos-veziyyet", text: "Hələ test həll etməmisiniz. Simulyatoru açın və mini-testi həll edin." }));
    else {
      var orta = Math.round(100 * nets.reduce(function (a, n) { return a + n.score / n.total; }, 0) / nets.length);
      var st = el("div", { class: "stat-kartlar", style: "margin-bottom:14px" }, [
        el("div", { class: "blok" }, [el("b", { text: String(nets.length) }), "həll edilmiş test"]),
        el("div", { class: "blok" }, [el("b", { text: orta + "%" }), "orta nəticə"]),
        el("div", { class: "blok" }, [el("b", { text: String(nets.filter(function (n) { return n.score === n.total; }).length) }), "tam bal"])
      ]);
      nb.appendChild(st);
      var tw = el("div", { class: "cedvel-sarici" });
      var t = el("table", { class: "cedvel" });
      t.appendChild(el("caption", { class: "gizli", text: "Test nəticələri" }));
      t.appendChild(el("thead", null, [el("tr", null, [el("th", { scope: "col", text: "Simulyator" }), el("th", { scope: "col", text: "Bal" }), el("th", { scope: "col", text: "Tarix" })])]));
      var tb = el("tbody");
      nets.forEach(function (n) {
        var s = simTap(n.sim_id);
        tb.appendChild(el("tr", null, [el("td", { text: s ? s.ikon + " " + s.ad : n.sim_id }), el("td", { text: n.score + " / " + n.total }), el("td", { text: tarix(n.created_at) })]));
      });
      t.appendChild(tb); tw.appendChild(t); nb.appendChild(tw);
      var q = el("div", { class: "dugme-qrup", style: "margin-top:14px" });
      q.appendChild(el("button", { type: "button", class: "btn ikinci", text: "⬇ CSV kimi endir", onclick: function () {
        var setirler = [["Simulyator", "Bal", "Cəmi", "Tarix"]].concat(nets.map(function (n) { var s = simTap(n.sim_id); return [s ? s.ad : n.sim_id, n.score, n.total, tarix(n.created_at)]; }));
        var csv = "﻿" + setirler.map(function (r) { return r.map(function (x) { return '"' + String(x).replace(/"/g, '""') + '"'; }).join(","); }).join("\r\n");
        var a = el("a", { href: URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" })), download: "test-neticelerim.csv" });
        document.body.appendChild(a); a.click(); a.remove();
      } }));
      q.appendChild(el("button", { type: "button", class: "btn bos", text: "Tarixçəni təmizlə", onclick: async function () {
        if (!window.confirm("Bütün test nəticələriniz silinsin?")) return;
        var ok = await DB.neticeleriSil();
        if (ok) { toast("Tarixçə təmizləndi.", "ugur"); goster(user); }
        else toast("Təmizləmək alınmadı. Bazada silmə icazəsi əlavə olunmayıb (README-yə baxın).", "xeta");
      } }));
      nb.appendChild(q);
    }
    sag.appendChild(nb);

    yer.appendChild(izgara);
  }

  document.addEventListener("elm:istifadeci", function (e) { if (e.detail) goster(e.detail); else girisYoxdur(); });
})();
