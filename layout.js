// Bu fayl hər səhifədə ortaq olan hissələri qurur: başlıq və menyu, giriş düyməsi, yol göstəricisi, altlıq, toast mesajları və "Mən kiməm?" sualı.
(function () {
  // Kiçik köməkçi: element yaradır. Mətn həmişə textContent ilə yazılır (XSS-dən qorunma).
  window.el = function (teq, attrs, usaqlar) {
    var e = document.createElement(teq);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k === "text") e.textContent = v;
      else if (k === "class") e.className = v;
      else if (k === "style") e.style.cssText = v;
      else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? "" : v);
    });
    (usaqlar || []).forEach(function (c) { if (c != null) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return e;
  };

  // Azərbaycan hərflərini sadələşdirir ki, axtarışda "cereyan" = "cərəyan" olsun
  window.normallasdir = function (s) {
    return String(s || "").toLocaleLowerCase("az")
      .replace(/ə/g, "e").replace(/ı/g, "i").replace(/i̇/g, "i").replace(/ö/g, "o").replace(/ü/g, "u")
      .replace(/ç/g, "c").replace(/ş/g, "s").replace(/ğ/g, "g").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
  };

  window.simTap = function (id) { return (window.SIMULYATORLAR || []).find(function (s) { return s.id === id; }); };
  window.reqem = function (n) { return Number(n || 0).toLocaleString("az-AZ"); };

  // ---- Toast mesajları (ekran oxuyucusu üçün aria-live) ----
  var toastYer;
  window.toast = function (metn, nov) {
    if (!toastYer) return;
    var t = el("div", { class: "toast " + (nov || ""), text: metn });
    toastYer.appendChild(t);
    setTimeout(function () { t.remove(); }, 4200);
  };

  var LOGO = '<svg viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1F6FEB"/><stop offset="1" stop-color="#7048E8"/></linearGradient></defs>' +
    '<rect width="48" height="48" rx="13" fill="url(#lg)"/><path d="M19 11h10M21 11v9l-8 13a4 4 0 0 0 3.4 6h15.2a4 4 0 0 0 3.4-6l-8-13v-9" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M16.5 30h15l2.5 4.2a1.6 1.6 0 0 1-1.4 2.3H15.4a1.6 1.6 0 0 1-1.4-2.3z" fill="#9ff0c4"/><circle cx="22" cy="33" r="1.5" fill="#fff"/><circle cx="27" cy="31.5" r="1" fill="#fff"/></svg>';

  var MENYU = [
    ["index.html", "Ana səhifə", "ana"],
    ["index.html#simulyatorlar", "Simulyatorlar", "sim"],
    ["inkluziv.html", "İnklüziv təhsil", "inkluziv"],
    ["muellim.html", "Simulyator hazırla", "muellim"],
    ["hesab.html", "Hesabım", "hesab"],
    ["haqqimizda.html", "Haqqımızda", "haqqimizda"]
  ];

  var GOOGLE = '<svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.5l6.7-6.7C35.6 2.4 30.2 0 24 0 14.6 0 6.6 5.4 2.7 13.3l7.8 6C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.7c4.3-4 6.9-9.9 6.9-17.1z"/><path fill="#FBBC05" d="M10.5 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.8-6C1 16.6 0 20.2 0 24s1 7.4 2.7 10.7l7.8-6z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.8-5.8l-7.4-5.7c-2.1 1.4-4.8 2.2-8.4 2.2-6.3 0-11.6-4.1-13.5-9.8l-7.8 6C6.6 42.6 14.6 48 24 48z"/></svg>';
  window.GOOGLE_IKON = GOOGLE;

  function basliqQur() {
    var sehife = document.body.getAttribute("data-sehife");
    var h = el("header", { class: "basliq" });
    var k = el("div", { class: "konteyner" });
    var logo = el("a", { class: "logo", href: "index.html", "aria-label": "Elm Laboratoriyası, ana səhifə" });
    logo.innerHTML = LOGO + "<span>Elm Laboratoriyası<small>İnteraktiv virtual laboratoriya</small></span>";
    var nav = el("nav", { class: "menyu", id: "esas-menyu", "aria-label": "Əsas menyu" });
    MENYU.forEach(function (m) {
      var a = el("a", { href: m[0], text: m[1] });
      if (m[2] === sehife) a.setAttribute("aria-current", "page");
      nav.appendChild(a);
    });
    var alet = el("div", { class: "ust-alet" });
    var elcBtn = el("button", { type: "button", class: "ikon-btn", id: "elc-ac", "aria-label": "Əlçatanlıq ayarlarını aç", "aria-expanded": "false", "aria-controls": "elc-panel" });
    elcBtn.innerHTML = '<span aria-hidden="true" style="font-size:1.25rem">♿</span>';
    var menyuBtn = el("button", { type: "button", class: "ikon-btn menyu-ac", "aria-expanded": "false", "aria-controls": "esas-menyu" });
    menyuBtn.innerHTML = '<span aria-hidden="true">☰</span><span>Menyu</span>';
    menyuBtn.addEventListener("click", function () {
      var acik = nav.classList.toggle("acik");
      menyuBtn.setAttribute("aria-expanded", acik ? "true" : "false");
    });
    var giris = el("div", { id: "giris-yeri" });
    alet.appendChild(elcBtn); alet.appendChild(giris); alet.appendChild(menyuBtn);
    k.appendChild(logo); k.appendChild(nav); k.appendChild(alet);
    h.appendChild(k);
    document.body.insertBefore(h, document.body.firstChild);
    var atla = el("a", { class: "kecid-atla", href: "#esas", text: "Əsas məzmuna keç" });
    document.body.insertBefore(atla, h);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("acik")) { nav.classList.remove("acik"); menyuBtn.setAttribute("aria-expanded", "false"); menyuBtn.focus(); }
    });
  }

  function altliqQur() {
    var f = el("footer", { class: "altliq" });
    var k = el("div", { class: "konteyner" });
    k.appendChild(el("div", null, [
      el("b", { text: "Elm Laboratoriyası" }),
      el("div", { text: "Pulsuz, reklamsız, inklüziv virtual laboratoriya. © " + new Date().getFullYear() + " AiLab komandası" })
    ]));
    var nav = el("nav", { "aria-label": "Altlıq menyusu" });
    [["inkluziv.html", "İnklüziv təhsil"], ["vereq.html", "İş vərəqləri"], ["haqqimizda.html#mexfilik", "Məxfilik"], ["haqqimizda.html", "Haqqımızda"]].forEach(function (m) {
      nav.appendChild(el("a", { href: m[0], text: m[1] }));
    });
    k.appendChild(nav);
    f.appendChild(k);
    document.body.appendChild(f);
    toastYer = el("div", { class: "toast-yer", role: "status", "aria-live": "polite" });
    document.body.appendChild(toastYer);
  }

  // Yol göstəricisi: yolGosterici([["index.html","Ana səhifə"], [null,"Cari"]])
  window.yolGosterici = function (hisseler) {
    var yer = document.getElementById("yol");
    if (!yer) return;
    yer.textContent = "";
    var nav = el("nav", { class: "yol konteyner", "aria-label": "Yol göstəricisi" });
    var ol = el("ol");
    hisseler.forEach(function (h, i) {
      var li = el("li");
      if (h[0] && i < hisseler.length - 1) li.appendChild(el("a", { href: h[0], text: h[1] }));
      else li.appendChild(el("span", { "aria-current": "page", text: h[1] }));
      ol.appendChild(li);
    });
    nav.appendChild(ol); yer.appendChild(nav);
  };

  // Başlıqdakı giriş hissəsi
  async function girisHissesi() {
    var yer = document.getElementById("giris-yeri");
    var user = await DB.istifadeci();
    yer.textContent = "";
    if (user) {
      var md = user.user_metadata || {};
      var ad = md.full_name || md.name || "Hesabım";
      var a = el("a", { class: "hesab-link", href: "hesab.html", title: "Hesabım" });
      if (md.avatar_url && /^https:\/\//.test(md.avatar_url)) a.appendChild(el("img", { src: md.avatar_url, alt: "", referrerpolicy: "no-referrer" }));
      else a.appendChild(el("span", { class: "bas-herf", "aria-hidden": "true", text: ad.charAt(0).toUpperCase() }));
      a.appendChild(el("span", { text: ad.split(" ")[0] }));
      var rolNisan = el("span", { class: "rol-nisan", id: "rol-nisan", hidden: true });
      a.appendChild(rolNisan);
      yer.appendChild(a);
      rolNisaniYaz();
      if (sessionStorage.getItem("elm_giris_gozle")) {
        sessionStorage.removeItem("elm_giris_gozle");
        toast("Giriş uğurlu oldu. Xoş gəldiniz, " + ad.split(" ")[0] + "!", "ugur");
      }
      DB.sonGirisYaz();
      rolSualı();
    } else {
      // Google-dan qayıtdıq, amma giriş alınmadı: səbəbi URL-dən oxuyub göstəririk
      var url = new URLSearchParams(location.search + "&" + location.hash.replace(/^#/, ""));
      var xeta = url.get("error_description") || url.get("error");
      if (xeta || sessionStorage.getItem("elm_giris_gozle")) {
        sessionStorage.removeItem("elm_giris_gozle");
        if (xeta) {
          toast("Google ilə giriş alınmadı: " + xeta.replace(/\+/g, " "), "xeta");
          history.replaceState(null, "", location.pathname + location.search.replace(/[?&](error|error_code|error_description)=[^&]*/g, "").replace(/^&/, "?"));
        } else if (DB.hazir) {
          toast("Giriş tamamlanmadı. Supabase → Authentication → URL Configuration bölməsində saytın ünvanı (Site URL və Redirect URLs) yazılmalıdır.", "xeta");
        }
      }
      var b = el("button", { type: "button", class: "btn btn-google", "aria-label": "Google ilə daxil ol" });
      b.innerHTML = GOOGLE + "<span>Google ilə daxil ol</span>";
      b.addEventListener("click", DB.googleIleDaxil);
      yer.appendChild(b);
    }
    document.dispatchEvent(new CustomEvent("elm:istifadeci", { detail: user }));
    return user;
  }

  // Başlıqda istifadəçinin rolunu göstərir: Admin, Müəllim, Şagird və ya Valideyn
  var ROLLAR = {
    admin: ["🛡️", "Admin"], muellim: ["🧑‍🏫", "Müəllim"], sagird: ["🎒", "Şagird"], valideyn: ["👪", "Valideyn"]
  };
  async function rolNisaniYaz() {
    var n = document.getElementById("rol-nisan");
    if (!n || !DB.cari()) return;
    var adminmi = false, p = null;
    try { adminmi = await DB.adminmi(); } catch (e) {}
    try { p = await DB.profil(); } catch (e) {}
    var r = adminmi ? "admin" : p && ROLLAR[p.role] ? p.role : null;
    n.hidden = false;
    n.className = "rol-nisan" + (r ? " rol-" + r : " rol-yox");
    n.textContent = r ? ROLLAR[r][0] + " " + ROLLAR[r][1] : "❔ Rol seçilməyib";
    var a = n.parentNode;
    a.setAttribute("title", "Hesabım · " + (r ? ROLLAR[r][1] : "rol seçilməyib"));
    a.setAttribute("aria-label", "Hesabım. Rolunuz: " + (r ? ROLLAR[r][1] : "seçilməyib"));
  }
  window.rolNisaniYaz = rolNisaniYaz;
  document.addEventListener("elm:rol", rolNisaniYaz);

  // İlk girişdə bir dəfə "Mən kiməm?" sualı
  async function rolSualı() {
    var user = DB.cari();
    if (!user || localStorage.getItem("elm_rol_sonra_" + user.id)) return;
    var p = await DB.profil();
    if (!p || p.role) return;
    var d = el("dialog", { "aria-labelledby": "rol-bas" });
    d.appendChild(el("h2", { id: "rol-bas", text: "Mən kiməm?" }));
    d.appendChild(el("p", { text: "Bu, yalnız sizə uyğun məzmunu tövsiyə etmək üçündür. İstənilən vaxt “Hesabım” səhifəsində dəyişə bilərsiniz." }));
    var s = el("div", { class: "rol-secim" });
    [["sagird", "🎒", "Şagird"], ["muellim", "🧑‍🏫", "Müəllim"], ["valideyn", "👪", "Valideyn"]].forEach(function (r) {
      var b = el("button", { type: "button", class: "btn ikinci", onclick: async function () {
        var ok = await DB.profilYenile({ role: r[0] });
        d.close(); d.remove();
        rolNisaniYaz();
        toast(ok ? "Yadda saxlandı: " + r[2] : "Saxlamaq alınmadı, sonra yenidən cəhd edin.", ok ? "ugur" : "xeta");
      } }, [el("span", { "aria-hidden": "true", text: r[1] }), r[2]]);
      s.appendChild(b);
    });
    d.appendChild(s);
    d.appendChild(el("button", { type: "button", class: "btn bos", text: "Sonra", onclick: function () {
      localStorage.setItem("elm_rol_sonra_" + user.id, "1"); d.close(); d.remove();
    } }));
    document.body.appendChild(d);
    d.showModal();
  }

  window.girisHissesi = girisHissesi;

  document.addEventListener("DOMContentLoaded", function () {
    basliqQur();
    altliqQur();
    if (window.ELC) ELC.qur();
    girisHissesi().then(function () { if (window.ELC) ELC.bazadanYukle(); });
    DB.girisDeyisende(function (u, hadise) { if (hadise === "SIGNED_IN" && !DB.cari()) girisHissesi().then(function () { ELC.bazadanYukle(); }); });
  });
})();
