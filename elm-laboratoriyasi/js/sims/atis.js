// Bu fayl "Atış hərəkəti" simulyatorudur: bucaq, sürət və cazibəyə görə topun trayektoriyası, məsafəsi, maksimal hündürlüyü və uçuş müddəti hesablanır, hədəf oyunu da var.
SIM_MODUL.atis = function (api) {
  var W = 640, H = 360;
  var k = api.katan(W, H, "Atış sahəsi: top atan qurğu, trayektoriya və hədəf");
  var ctx = k.ctx;
  var CAZIBE = { yer: [9.8, "Yer"], ay: [1.6, "Ay"], mars: [3.7, "Mars"] };
  var GENISLIK = { yer: 100, mars: 260, ay: 600 }; // ekranın göstərdiyi məsafə (m)
  var bucaq = 45, suret = 20, planet = "yer";
  var izler = [];          // əvvəlki atışların izləri
  var top = null;          // uçan top {t, v, a, g, iz:[]}
  var hedef = 0, xal = 0, cehd = 0;
  var sonNetice = null;
  var X0 = 40, Y0 = H - 40;

  function miqyas() { return (W - 70) / GENISLIK[planet]; } // piksel / metr
  function g() { return CAZIBE[planet][0]; }
  function hesabla(v, a, gg) {
    var r = a * Math.PI / 180;
    return { mesafe: v * v * Math.sin(2 * r) / gg, hundurluk: Math.pow(v * Math.sin(r), 2) / (2 * gg), muddet: 2 * v * Math.sin(r) / gg };
  }
  function yeniHedef() {
    var max = GENISLIK[planet] * 0.85;
    if (api.sade) hedef = 36 + Math.random() * 4; // sadə: 20 m/s ilə 45°-yə yaxın bucaqla çatılır
    else hedef = max * (0.25 + Math.random() * 0.7) * (planet === "yer" ? 1 : 1);
    hedef = Math.min(hedef, Math.pow(api.sade ? 20 : 30, 2) / g() * 0.98);
  }

  function ciz() {
    var s = miqyas(), metn = api.reng("metn"), zeif = api.reng("zeif");
    var goy = planet === "yer" ? ["#bfe0ff", "#eef7ff"] : planet === "mars" ? ["#f3c9a8", "#fbe9dc"] : ["#1b2133", "#39425a"];
    var qaranliq = document.documentElement.classList.contains("qaranliq") || document.documentElement.classList.contains("kontrast");
    var gr = ctx.createLinearGradient(0, 0, 0, H);
    gr.addColorStop(0, qaranliq ? "#0d1424" : goy[0]); gr.addColorStop(1, qaranliq ? "#1a2336" : goy[1]);
    ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
    if (planet === "ay" || qaranliq) { ctx.fillStyle = "rgba(255,255,255,.7)"; for (var i = 0; i < 30; i++) ctx.fillRect((i * 97) % W, (i * 53) % (H - 80), 2, 2); }
    // yer səthi
    ctx.fillStyle = planet === "yer" ? "#5bb36a" : planet === "mars" ? "#c4643a" : "#9aa0ad";
    ctx.fillRect(0, Y0, W, H - Y0);
    // məsafə xətləri
    var addim = GENISLIK[planet] / 10;
    ctx.font = "12px system-ui"; ctx.textAlign = "center"; ctx.fillStyle = "#fff";
    for (var m = 0; m <= GENISLIK[planet]; m += addim) {
      var x = X0 + m * s;
      ctx.fillRect(x - 1, Y0, 2, 8);
      ctx.fillText(Math.round(m) + " m", x, Y0 + 22);
    }
    // hədəf
    var hx = X0 + hedef * s, hw = api.sade ? 46 : 26;
    ctx.fillStyle = "#c92a2a"; ctx.fillRect(hx - hw / 2, Y0 - 6, hw, 8);
    ctx.fillStyle = "#fff"; ctx.fillRect(hx - hw / 6, Y0 - 6, hw / 3, 8);
    ctx.strokeStyle = "#333"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(hx, Y0 - 6); ctx.lineTo(hx, Y0 - 46); ctx.stroke();
    ctx.fillStyle = "#ffd43b"; ctx.beginPath(); ctx.moveTo(hx, Y0 - 46); ctx.lineTo(hx + 22, Y0 - 38); ctx.lineTo(hx, Y0 - 30); ctx.fill();
    KIT.yazi(ctx, "🎯", hx, Y0 - 60, api.sade ? 30 : 20);

    // köhnə izlər
    izler.forEach(function (iz, j) {
      ctx.strokeStyle = "rgba(112, 72, 232," + (0.25 + 0.15 * j) + ")"; ctx.lineWidth = 2; ctx.setLineDash([5, 5]);
      ctx.beginPath(); iz.forEach(function (p, n) { n ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.stroke();
    });
    ctx.setLineDash([]);

    // top atan qurğu
    var r = bucaq * Math.PI / 180;
    ctx.save(); ctx.translate(X0, Y0 - 8); ctx.rotate(-r);
    KIT.yuvarlaq(ctx, -6, -9, 52, 18, 8); ctx.fillStyle = "#2b2f3a"; ctx.fill();
    ctx.restore();
    ctx.fillStyle = "#555c6b"; ctx.beginPath(); ctx.arc(X0, Y0 - 6, 14, Math.PI, 0); ctx.fill();
    // bucaq qövsü
    ctx.strokeStyle = "#ffd43b"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(X0, Y0 - 8, 62, -r, 0); ctx.stroke();
    KIT.yazi(ctx, bucaq + "°", X0 + 80, Y0 - 22, 14, qaranliq || planet === "ay" ? "#fff" : metn, "center", true);

    // uçan top
    if (top) {
      ctx.strokeStyle = "#7048e8"; ctx.lineWidth = 3;
      ctx.beginPath(); top.iz.forEach(function (p, n) { n ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.stroke();
      var son = top.iz[top.iz.length - 1];
      ctx.fillStyle = "#ff6b00"; ctx.beginPath(); ctx.arc(son[0], son[1], 8, 0, 7); ctx.fill();
      ctx.strokeStyle = "#fff"; ctx.lineWidth = 2; ctx.stroke();
    }
    if (!api.sade) KIT.yazi(ctx, "Xal: " + xal + " / " + cehd, W - 16, 22, 15, qaranliq || planet === "ay" ? "#fff" : metn, "right", true);
  }

  function at() {
    if (top) return;
    var v = api.sade ? 20 : suret;
    top = { t: 0, v: v, a: bucaq, g: g(), iz: [[X0, Y0 - 8]] };
    sonNetice = hesabla(v, bucaq, g());
    if (!api.sade) api.elan("Top atıldı: bucaq " + bucaq + " dərəcə, sürət " + v + " metr saniyədə.");
  }

  function yerəDüşdü() {
    var n = sonNetice;
    izler.push(top.iz); if (izler.length > 3) izler.shift();
    top = null; cehd++;
    var tol = GENISLIK[planet] * (api.sade ? 0.05 : 0.03);
    var deydi = Math.abs(n.mesafe - hedef) <= tol;
    if (deydi) { xal++; toast("🎯 Əla! Hədəfə dəydi!", "ugur"); yeniHedef(); }
    if (olc) {
      olc.m.textContent = KIT.eded(n.mesafe, 1) + " m";
      olc.h.textContent = KIT.eded(n.hundurluk, 1) + " m";
      olc.t.textContent = KIT.eded(n.muddet, 2) + " s";
      if (olc.x) olc.x.textContent = xal + " / " + cehd;
    }
    var ferq = n.mesafe - hedef;
    if (api.sade) {
      api.elan(deydi ? "Əla! Top hədəfə düşdü. Yeni hədəf qoyuldu." : ferq < 0 ? "Top hədəfə çatmadı. Bucağı dəyiş və yenidən at." : "Top hədəfdən uzağa düşdü. Bucağı dəyiş və yenidən at.");
    } else {
      api.elan("Top " + KIT.eded(n.mesafe, 1) + " metr uzağa düşdü. Maksimal hündürlük " + KIT.eded(n.hundurluk, 1) + " metr, uçuş müddəti " + KIT.eded(n.muddet, 2) + " saniyə. " +
        (deydi ? "Hədəfə dəydi!" : "Hədəfə qədər fərq " + KIT.eded(Math.abs(ferq), 1) + " metr, top " + (ferq < 0 ? "qısa" : "uzaq") + " düşdü."));
    }
  }

  var olc = api.sade ? api.olcu([["m", "Məsafə"], ["x", "Xal"]]) : api.olcu([["m", "Məsafə"], ["h", "Maks. hündürlük"], ["t", "Uçuş müddəti"]]);
  var b = api.blok("İdarəetmə");
  var sb = api.surgu(b, { ad: "Bucaq", min: 0, max: 90, step: 1, val: bucaq, vahid: "°" }, function (v) { bucaq = v; });
  var ss = null, sc = null;
  if (!api.sade) {
    ss = api.surgu(b, { ad: "Başlanğıc sürət", min: 5, max: 30, step: 1, val: suret, vahid: "m/s" }, function (v) { suret = v; });
    sc = api.secim(b, "Cazibə (planet)", [["yer", "🌍 Yer: 9,8 m/s²"], ["ay", "🌙 Ay: 1,6 m/s²"], ["mars", "🔴 Mars: 3,7 m/s²"]], planet, function (v) {
      planet = v; izler = []; top = null; yeniHedef();
      api.elan("Planet dəyişdi: " + CAZIBE[v][1] + ", cazibə " + KIT.eded(g(), 1) + " metr saniyə kvadrat. Yeni hədəf " + Math.round(hedef) + " metrdədir.");
    });
  }
  var q = api.dugmeQrup(b);
  api.dugme(q, "🚀 At", api.sade ? "boyuk" : "", at);
  if (!api.sade) api.dugme(q, "🎯 Yeni hədəf", "ikinci", function () { yeniHedef(); api.elan("Yeni hədəf " + Math.round(hedef) + " metr məsafədədir."); });
  api.dugme(q, "🧹 İzləri təmizlə", "bos", function () { izler = []; });

  if (!api.sade) {
    var bf = api.blok("Düsturlar");
    bf.insertAdjacentHTML("beforeend", "<p style='margin:0;font-size:.95rem'>Məsafə: <b>L = v² · sin 2α / g</b><br>Hündürlük: <b>h = (v · sin α)² / 2g</b><br>Müddət: <b>t = 2v · sin α / g</b></p>");
  }

  yeniHedef();
  api.dovr(function (dt) {
    if (top) {
      top.t += dt * (planet === "yer" ? 1.6 : planet === "mars" ? 2.6 : 4.5); // uzun uçuşlar ekranda tez görünsün
      var r = top.a * Math.PI / 180, s = miqyas();
      var tt = Math.min(top.t, sonNetice.muddet);
      var x = top.v * Math.cos(r) * tt, y = top.v * Math.sin(r) * tt - 0.5 * top.g * tt * tt;
      top.iz.push([X0 + x * s, Y0 - 8 - y * s]);
      if (top.t >= sonNetice.muddet) yerəDüşdü();
    }
    ciz();
  });
  api.elan(api.sade ? "Bucağı seç və “At” düyməsini bas. Hədəf " + Math.round(hedef) + " metrdədir." : "Bucaq 45 dərəcə, sürət 20 metr saniyədə, planet Yer. Hədəf " + Math.round(hedef) + " metrdədir.");

  return {
    sifirla: function () {
      bucaq = 45; suret = 20; planet = "yer"; izler = []; top = null; xal = 0; cehd = 0;
      sb.qoy(45); if (ss) { ss.qoy(20); sc.value = "yer"; }
      yeniHedef();
      ["m", "h", "t"].forEach(function (k2) { if (olc[k2]) olc[k2].textContent = "—"; });
      if (olc.x) olc.x.textContent = "0 / 0";
    }
  };
};
