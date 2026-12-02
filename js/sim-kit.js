// Bu fayl bütün simulyatorlar üçün ortaq alətləri verir: kətan (canvas), sürgü, düymə, seçim, ölçü göstəriciləri, sözlü təsvir (aria-live) və animasiya dövrü.
// Hər simulyator js/sims/<id>.js faylında SIM_MODUL[id] = function (api) { ... } kimi yazılır.
window.SIM_MODUL = {};

window.KIT = (function () {
  // CSS dəyişənindən rəng oxuyur (qaranlıq və kontrast rejimlərinə uyğun)
  function reng(ad) { return getComputedStyle(document.documentElement).getPropertyValue("--" + ad).trim() || "#000"; }
  function eded(v, n) { return (+v).toFixed(n == null ? 1 : n).replace(".", ","); }
  var sayac = 0;

  // Simulyator üçün "api" obyektini yaradır
  function api(sahe, idare, secenek) {
    var qeydler = [];       // bələdçi üçün idarəetmə elementləri (sıra ilə)
    var dovrler = [];       // aktiv animasiya dövrləri
    var yenidenler = [];    // rəng rejimi dəyişəndə yenidən çəkmə funksiyaları
    var tesvirEl = null, elanTaymer = null, olcuEl = null;

    var A = {
      sade: !!secenek.sade,
      sahe: sahe,
      reng: reng,
      eded: eded,
      sakit: function () { return window.ELC ? ELC.sakitmi() : false; },
      qeyd: function (e) { qeydler.push(e); return e; },
      qeydler: function () { return qeydler; },

      // Məntiqi ölçüdə (W x H) kətan, ekran ölçüsünə görə miqyaslanır
      katan: function (W, H, etiket) {
        var cv = document.createElement("canvas");
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        cv.width = W * dpr; cv.height = H * dpr;
        cv.setAttribute("role", "img");
        cv.setAttribute("aria-label", etiket || "Simulyatorun vizual sahəsi");
        var ctx = cv.getContext("2d");
        ctx.scale(dpr, dpr);
        sahe.appendChild(cv);
        return {
          cv: cv, ctx: ctx, W: W, H: H,
          // Toxunma/siçan mövqeyini məntiqi koordinata çevirir
          noqte: function (e) {
            var r = cv.getBoundingClientRect();
            return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height };
          },
          temizle: function (fon) { ctx.clearRect(0, 0, W, H); if (fon) { ctx.fillStyle = fon; ctx.fillRect(0, 0, W, H); } }
        };
      },

      // İdarəetmə paneli: başlıqlı blok
      blok: function (basliq) {
        var b = document.createElement("div"); b.className = "blok";
        if (basliq) { var h = document.createElement("h2"); h.textContent = basliq; b.appendChild(h); }
        idare.appendChild(b); return b;
      },

      surgu: function (yer, o, deyisende) {
        var d = document.createElement("div"); d.className = "surgu";
        var idx = "s" + (++sayac);
        var lab = document.createElement("label"); lab.htmlFor = idx;
        var sp = document.createElement("span"); sp.textContent = o.ad;
        var out = document.createElement("output"); out.htmlFor = idx;
        lab.appendChild(sp); lab.appendChild(out);
        var inp = document.createElement("input");
        inp.type = "range"; inp.id = idx; inp.min = o.min; inp.max = o.max; inp.step = o.step || 1; inp.value = o.val;
        var fmt = o.fmt || function (v) { return v + (o.vahid ? " " + o.vahid : ""); };
        function yaz() { var m = fmt(+inp.value); out.textContent = m; inp.setAttribute("aria-valuetext", m); }
        inp.addEventListener("input", function () { yaz(); if (deyisende) deyisende(+inp.value); });
        yaz();
        d.appendChild(lab); d.appendChild(inp); yer.appendChild(d);
        inp.qoy = function (v) { inp.value = v; yaz(); };
        A.qeyd(d);
        return inp;
      },

      dugme: function (yer, metn, cls, klik, etiket) {
        var b = document.createElement("button"); b.type = "button"; b.className = "btn " + (cls || "");
        b.textContent = metn;
        if (etiket) b.setAttribute("aria-label", etiket);
        b.addEventListener("click", klik); yer.appendChild(b);
        A.qeyd(b);
        return b;
      },

      dugmeQrup: function (yer) { var d = document.createElement("div"); d.className = "dugme-qrup"; yer.appendChild(d); return d; },

      // Açılan siyahı: variantlar [[deyer, ad], ...]
      secim: function (yer, ad, variantlar, cari, deyisende) {
        var d = document.createElement("label"); d.className = "secim";
        var sp = document.createElement("span"); sp.textContent = ad;
        var s = document.createElement("select");
        variantlar.forEach(function (v) { var o = document.createElement("option"); o.value = v[0]; o.textContent = v[1]; s.appendChild(o); });
        s.value = cari;
        s.addEventListener("change", function () { deyisende(s.value); });
        d.appendChild(sp); d.appendChild(s); yer.appendChild(d);
        A.qeyd(d);
        return s;
      },

      // Ölçü göstəriciləri: [["acar","Ad"], ...] → { acar: <b> }
      olcu: function (adlar) {
        if (!olcuEl) { olcuEl = document.createElement("div"); olcuEl.className = "olcu"; sahe.appendChild(olcuEl); }
        var el = {};
        adlar.forEach(function (a) {
          var x = document.createElement("div");
          var sm = document.createElement("small"); sm.textContent = a[1];
          var b = document.createElement("b"); b.textContent = "—";
          x.appendChild(sm); x.appendChild(b); olcuEl.appendChild(x);
          el[a[0]] = b;
        });
        return el;
      },

      // Vəziyyəti sözlə təsvir edir: ekranda görünür və ekran oxuyucusu oxuyur
      elan: function (metn) {
        if (!tesvirEl) {
          tesvirEl = document.createElement("div"); tesvirEl.className = "tesvir";
          var m = document.createElement("span"); m.setAttribute("aria-live", "polite"); m.setAttribute("data-oxu", "");
          tesvirEl.appendChild(m); sahe.appendChild(tesvirEl);
        }
        var yer = tesvirEl.firstChild;
        clearTimeout(elanTaymer);
        elanTaymer = setTimeout(function () {
          var btn = yer.querySelector(".oxu-btn");
          yer.textContent = metn;
          if (btn) yer.appendChild(btn); else if (window.ELC) ELC.oxuTara(tesvirEl);
        }, 350);
      },

      // Səslə demək (səsli oxuma ayarından asılı olmayaraq, məs. robotun sadə rejimi)
      // Sakit rejimdə avtomatik səs çıxmır (mətn yenə də ekranda yazılır)
      de: function (metn) { if (window.ELC && !ELC.ayar().calm_mode) ELC.oxu(metn, null); },

      // Animasiya dövrü: addim(dt) hər kadrda çağırılır; sakit rejimdə sürət yarıya enir
      dovr: function (addim) {
        var son = null, aktiv = true, id = 0;
        function f(t) {
          if (!aktiv) return;
          var dt = son == null ? 0 : Math.min((t - son) / 1000, 0.05);
          son = t;
          if (A.sakit()) dt *= 0.5;
          addim(dt);
          id = requestAnimationFrame(f);
        }
        id = requestAnimationFrame(f);
        var d = { dayan: function () { aktiv = false; cancelAnimationFrame(id); } };
        dovrler.push(d);
        return d;
      },

      yeniden: function (fn) { yenidenler.push(fn); },

      // Simulyatoru söndürür (rejim dəyişəndə)
      _bitir: function () { dovrler.forEach(function (d) { d.dayan(); }); clearTimeout(elanTaymer); },
      _yenidenCiz: function () { yenidenler.forEach(function (f) { try { f(); } catch (e) {} }); }
    };
    return A;
  }

  // Yuvarlaq künclü düzbucaqlı (köhnə brauzerlər üçün də işləyir)
  function yuvarlaq(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }

  // Kətanın içində emoji və ya mətn yazmaq
  function yazi(ctx, metn, x, y, olcu, rengi, duzum, qalin) {
    ctx.font = (qalin ? "700 " : "500 ") + olcu + "px system-ui, -apple-system, 'Segoe UI', sans-serif";
    ctx.fillStyle = rengi || "#000";
    ctx.textAlign = duzum || "center";
    ctx.textBaseline = "middle";
    ctx.fillText(metn, x, y);
  }

  return { api: api, reng: reng, eded: eded, yuvarlaq: yuvarlaq, yazi: yazi };
})();
