// Bu fayl "Turşu, qələvi və pH" simulyatorudur: gündəlik maddələrin pH qiyməti, su ilə durulaşdırma və universal indikatorun rəngi göstərilir. Rəngdən başqa yazı və nişan da var.
SIM_MODUL.ph = function (api) {
  var W = 640, H = 400;
  var k = api.katan(W, H, "Stəkan, məhlul və pH şkalası");
  var ctx = k.ctx;
  // Təxmini pH qiymətləri (dərsliklərdəki tipik qiymətlər)
  var MADDELER = {
    limon:    { ad: "Limon şirəsi",          ph: 2.2,  ikon: "🍋" },
    sirke:    { ad: "Sirkə",                 ph: 2.9,  ikon: "🫙" },
    sud:      { ad: "Süd",                   ph: 6.6,  ikon: "🥛" },
    su:       { ad: "Təmiz su",              ph: 7.0,  ikon: "💧" },
    soda:     { ad: "Çörək sodası məhlulu",  ph: 8.3,  ikon: "🧁" },
    sabun:    { ad: "Sabunlu su",            ph: 10.0, ikon: "🧼" },
    ammonyak: { ad: "Ammonyak məhlulu",      ph: 11.6, ikon: "🧴" }
  };
  var madde = api.sade ? null : "limon", hecm = 100, BASLANGIC = 100, MAX = 1000;
  var dalga = 0, tokme = null; // tökülmə animasiyası

  // Durulaşdırma: H+ (və ya OH-) qatılığı həcmə görə azalır, pH 7-yə yaxınlaşır (təxmini model)
  function pH() {
    if (!madde) return null;
    var p0 = MADDELER[madde].ph, f = BASLANGIC / hecm;
    if (p0 < 7) return -Math.log10(Math.pow(10, -p0) * f + 1e-7);
    if (p0 > 7) return 14 + Math.log10(Math.pow(10, p0 - 14) * f + 1e-7);
    return 7;
  }
  // Universal indikatorun rəngi (0 qırmızı → 7 yaşıl → 14 bənövşəyi)
  var RENGLER = ["#d7191c", "#e8412a", "#f06a2a", "#f7942d", "#fbbd2f", "#f2df35", "#b9d63a", "#4caf50", "#2aa198", "#2a8fc0", "#2c6fbf", "#3f51b5", "#5e35b1", "#6a1b9a", "#4a148c"];
  function rengi(p) { return RENGLER[Math.max(0, Math.min(14, Math.round(p)))]; }
  function muhit(p) { if (p == null) return "—"; if (p < 6.5) return "Turşu"; if (p <= 7.5) return "Neytral"; return "Qələvi"; }
  function nisan(p) { if (p < 6.5) return "▲"; if (p <= 7.5) return "●"; return "■"; }

  var stekan = { x: 90, y: 90, w: 180, h: 240 };
  var sadeMaddeler = ["limon", "su", "sabun"];
  var surukle = null; // sadə rejimdə sürüşdürülən maddə

  function ciz() {
    var metn = api.reng("metn"), zeif = api.reng("zeif");
    k.temizle(api.reng("sim-fon"));
    var p = pH();
    // Stəkan
    var dolu = Math.min(1, hecm / MAX) * 0.85 + 0.1;
    var sx = stekan.x, sy = stekan.y, sw = stekan.w, sh = stekan.h;
    var my = sy + sh - sh * (madde ? dolu : 0);
    if (madde) {
      ctx.save();
      ctx.beginPath(); ctx.rect(sx, sy, sw, sh); ctx.clip();
      ctx.fillStyle = rengi(p); ctx.globalAlpha = 0.85;
      ctx.beginPath(); ctx.moveTo(sx, my);
      for (var x = 0; x <= sw; x += 6) ctx.lineTo(sx + x, my + Math.sin(x / 18 + dalga) * 3);
      ctx.lineTo(sx + sw, sy + sh); ctx.lineTo(sx, sy + sh); ctx.closePath(); ctx.fill();
      ctx.globalAlpha = 1; ctx.restore();
    }
    ctx.strokeStyle = metn; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(sx - 8, sy - 6); ctx.lineTo(sx, sy); ctx.lineTo(sx, sy + sh - 12); ctx.quadraticCurveTo(sx, sy + sh, sx + 12, sy + sh);
    ctx.lineTo(sx + sw - 12, sy + sh); ctx.quadraticCurveTo(sx + sw, sy + sh, sx + sw, sy + sh - 12); ctx.lineTo(sx + sw, sy); ctx.stroke();
    // həcm bölgüləri
    if (!api.sade) {
      ctx.fillStyle = zeif; ctx.font = "11px system-ui"; ctx.textAlign = "left";
      for (var v = 200; v <= MAX; v += 200) {
        var yy = sy + sh - sh * ((v / MAX) * 0.85 + 0.1);
        ctx.fillRect(sx + sw - 18, yy, 18, 1.5); ctx.fillText(v + " mL", sx + sw + 6, yy + 4);
      }
    }
    // tökülən su
    if (tokme) {
      ctx.fillStyle = tokme.reng; ctx.globalAlpha = .8;
      ctx.fillRect(sx + sw / 2 - 5, sy - 60, 10, my - sy + 60);
      ctx.globalAlpha = 1;
    }
    // Maddə etiketi
    if (madde) {
      KIT.yazi(ctx, MADDELER[madde].ikon + " " + MADDELER[madde].ad, sx + sw / 2, sy - 30, 17, metn, "center", true);
    } else {
      KIT.yazi(ctx, "Maddəni stəkana at", sx + sw / 2, sy + sh / 2, 16, zeif);
    }

    // pH şkalası
    var px = 330, py = 70, pw = 280, ph = 34;
    for (var i = 0; i <= 14; i++) {
      ctx.fillStyle = RENGLER[i];
      ctx.fillRect(px + i * pw / 15, py, pw / 15 + 1, ph);
      KIT.yazi(ctx, String(i), px + (i + .5) * pw / 15, py + ph + 14, 12, zeif);
    }
    KIT.yazi(ctx, "Turşu ▲", px + 30, py - 14, 13, zeif, "center", true);
    KIT.yazi(ctx, "Neytral ●", px + pw / 2, py - 14, 13, zeif, "center", true);
    KIT.yazi(ctx, "Qələvi ■", px + pw - 30, py - 14, 13, zeif, "center", true);
    if (p != null) {
      var mx = px + (p / 14) * pw * (14 / 15) + pw / 30;
      ctx.fillStyle = metn; ctx.beginPath(); ctx.moveTo(mx, py + ph + 26); ctx.lineTo(mx - 9, py + ph + 42); ctx.lineTo(mx + 9, py + ph + 42); ctx.fill();
      // böyük göstərici
      KIT.yuvarlaq(ctx, px, 170, pw, 120, 18);
      ctx.fillStyle = api.reng("kart"); ctx.fill(); ctx.strokeStyle = rengi(p); ctx.lineWidth = 4; ctx.stroke();
      KIT.yazi(ctx, "pH = " + KIT.eded(p, 1), px + pw / 2, 208, 32, metn, "center", true);
      KIT.yazi(ctx, nisan(p) + " " + muhit(p), px + pw / 2, 252, 24, rengi(p) === "#f2df35" ? "#8a7a00" : rengi(p), "center", true);
      if (!api.sade) KIT.yazi(ctx, "Həcm: " + hecm + " mL", px + pw / 2, 318, 15, zeif);
    }

    // Sadə rejim: 3 maddə şəkli (sürüşdürmək və ya toxunmaq olar)
    if (api.sade) {
      sadeMaddeler.forEach(function (id, j) {
        var c = sadeYer(j);
        if (surukle && surukle.id === id) return;
        KIT.yuvarlaq(ctx, c.x - 40, c.y - 40, 80, 80, 18);
        ctx.fillStyle = api.reng("kart"); ctx.fill(); ctx.strokeStyle = madde === id ? api.reng("esas") : api.reng("xett"); ctx.lineWidth = 3; ctx.stroke();
        KIT.yazi(ctx, MADDELER[id].ikon, c.x, c.y - 4, 40);
        KIT.yazi(ctx, MADDELER[id].ad.split(" ")[0], c.x, c.y + 52, 13, zeif, "center", true);
      });
      if (surukle) KIT.yazi(ctx, MADDELER[surukle.id].ikon, surukle.x, surukle.y, 52);
    }
  }
  function sadeYer(j) { return { x: 380 + j * 100, y: 340 }; }

  function tesvir() {
    var p = pH();
    if (!madde) { api.elan("Stəkan boşdur. Bir maddə seç."); return; }
    var m = MADDELER[madde];
    api.elan(m.ad + ": pH " + KIT.eded(p, 1) + ". Mühit: " + muhit(p).toLowerCase() + "." + (api.sade ? "" : " Həcm " + hecm + " millilitr."));
    if (olc) { olc.p.textContent = KIT.eded(p, 1); olc.m.textContent = nisan(p) + " " + muhit(p); if (olc.v) olc.v.textContent = hecm + " mL"; }
  }

  function tok(id) {
    madde = id; hecm = BASLANGIC;
    tokme = { reng: rengi(MADDELER[id].ph), t: 0.6 };
    tesvir();
  }

  var olc = api.sade ? api.olcu([["p", "pH"], ["m", "Mühit"]]) : api.olcu([["p", "pH"], ["m", "Mühit"], ["v", "Həcm"]]);
  var b = api.blok(api.sade ? "Maddəni seç" : "İdarəetmə");
  var sm = null;
  if (api.sade) {
    var q = api.dugmeQrup(b);
    sadeMaddeler.forEach(function (id) {
      api.dugme(q, MADDELER[id].ikon + " " + MADDELER[id].ad, "boyuk ikinci", function () { tok(id); });
    });
    var ip = document.createElement("p"); ip.style.margin = "0"; ip.style.color = "var(--zeif)";
    ip.textContent = "Maddəni barmağınla stəkana sürüşdürə və ya düyməyə basa bilərsən.";
    b.appendChild(ip);
    // Sürüşdürmə (pointer hadisələri). Bu kətanda barmaq səhifəni sürüşdürməsin, maddəni sürükləsin.
    k.cv.classList.add("surukle");
    k.cv.addEventListener("pointerdown", function (e) {
      var n = k.noqte(e);
      sadeMaddeler.forEach(function (id, j) { var c = sadeYer(j); if (Math.abs(n.x - c.x) < 44 && Math.abs(n.y - c.y) < 44) surukle = { id: id, x: n.x, y: n.y }; });
      if (surukle) k.cv.setPointerCapture(e.pointerId);
    });
    k.cv.addEventListener("pointermove", function (e) { if (surukle) { var n = k.noqte(e); surukle.x = n.x; surukle.y = n.y; } });
    k.cv.addEventListener("pointerup", function () {
      if (!surukle) return;
      var s = stekan;
      if (surukle.x > s.x - 30 && surukle.x < s.x + s.w + 30 && surukle.y > s.y - 60 && surukle.y < s.y + s.h) tok(surukle.id);
      surukle = null;
    });
  } else {
    sm = api.secim(b, "Maddə", Object.keys(MADDELER).map(function (id) { return [id, MADDELER[id].ikon + " " + MADDELER[id].ad]; }), madde, function (v) { tok(v); });
    var q2 = api.dugmeQrup(b);
    api.dugme(q2, "💧 Su əlavə et (+100 mL)", "", function () {
      if (hecm >= MAX) { toast("Stəkan doludur. “Stəkanı təzələ” düyməsini bas."); return; }
      hecm += 100; tokme = { reng: "#9fd3ff", t: 0.5 }; tesvir();
    });
    api.dugme(q2, "🫗 Stəkanı təzələ", "ikinci", function () { tok(madde); });
    var cd = api.blok("Maddələr cədvəli");
    var t = document.createElement("table"); t.className = "sim-cedvel";
    t.innerHTML = "<caption class='gizli'>Maddələrin pH qiymətləri</caption><thead><tr><th scope='col'>Maddə</th><th scope='col'>pH</th><th scope='col'>Mühit</th></tr></thead>";
    var tb = document.createElement("tbody");
    Object.keys(MADDELER).forEach(function (id) {
      var m = MADDELER[id], tr = document.createElement("tr");
      [m.ikon + " " + m.ad, KIT.eded(m.ph, 1), nisan(m.ph) + " " + muhit(m.ph)].forEach(function (x) { var td = document.createElement("td"); td.textContent = x; tr.appendChild(td); });
      tb.appendChild(tr);
    });
    t.appendChild(tb); cd.appendChild(t);
    var qy = document.createElement("p"); qy.style.cssText = "margin:0;font-size:.85rem;color:var(--zeif)";
    qy.textContent = "Qeyd: qiymətlər təxminidir. Durulaşdırma sadələşdirilmiş modellə hesablanır.";
    cd.appendChild(qy);
  }

  api.dovr(function (dt) {
    dalga += dt * 2.5;
    if (tokme) { tokme.t -= dt; if (tokme.t <= 0) tokme = null; }
    ciz();
  });
  tesvir();

  return { sifirla: function () { if (api.sade) { madde = null; hecm = BASLANGIC; } else { sm.value = "limon"; tok("limon"); } tesvir(); } };
};
