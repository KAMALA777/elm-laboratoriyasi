// Bu fayl "Gecə-gündüz və fəsillər" simulyatorudur: Yer Günəş ətrafında hərəkət edir, öz oxu ətrafında fırlanır; Bakıda günün uzunluğu və günorta Günəşin bucağı astronomik düsturla hesablanır.
SIM_MODUL.fesiller = function (api) {
  var W = 640, H = 380;
  var k = api.katan(W, H, "Solda Yerin Günəş ətrafında orbiti, sağda Yer yaxından: gündüz və gecə tərəfi, Bakı nöqtəsi");
  var ctx = k.ctx;
  var AYLAR = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avqust", "sentyabr", "oktyabr", "noyabr", "dekabr"];
  var ORTA_GUN = [15, 46, 74, 105, 135, 166, 196, 227, 258, 288, 319, 349]; // ayın ortası (ilin günü)
  var ENLIK = 40.4 * Math.PI / 180; // Bakının coğrafi enliyi
  var MEYL = 23.44;
  var ay = 5, saat = 12, firlanir = false;
  var sadeGunduz = true, sadeYay = true;

  function meyl() { return MEYL * Math.sin(2 * Math.PI * (284 + ORTA_GUN[ay]) / 365) * Math.PI / 180; } // Günəşin meyli (δ)
  function gunUzunlugu() { var x = -Math.tan(ENLIK) * Math.tan(meyl()); return 24 / Math.PI * Math.acos(Math.max(-1, Math.min(1, x))); }
  function gunortaBucaq() { return 90 - 40.4 + meyl() * 180 / Math.PI; }
  function gunesHundurluyu() { var H0 = (saat - 12) * 15 * Math.PI / 180, d = meyl(); return Math.asin(Math.sin(ENLIK) * Math.sin(d) + Math.cos(ENLIK) * Math.cos(d) * Math.cos(H0)) * 180 / Math.PI; }
  function fesil() { return ["Qış", "Qış", "Yaz", "Yaz", "Yaz", "Yay", "Yay", "Yay", "Payız", "Payız", "Payız", "Qış"][ay]; }
  function saatYaz(h) { h = (h + 24) % 24; var s = Math.floor(h), d = Math.round((h - s) * 60); if (d === 60) { s++; d = 0; } return (s < 10 ? "0" : "") + s + ":" + (d < 10 ? "0" : "") + d; }

  function ciz() {
    var metn = api.reng("metn"), zeif = api.reng("zeif");
    ctx.fillStyle = "#0b1020"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "rgba(255,255,255,.6)";
    for (var i = 0; i < 60; i++) ctx.fillRect((i * 151) % W, (i * 89) % H, 1.5, 1.5);

    if (api.sade) { sadeCiz(); return; }

    // Sol: orbit (yuxarıdan baxış)
    var ox = 170, oy = 190, rx = 130, ry = 70;
    ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.setLineDash([4, 6]); ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(ox, oy, rx, ry, 0, 0, 7); ctx.stroke(); ctx.setLineDash([]);
    var g = ctx.createRadialGradient(ox, oy, 4, ox, oy, 40); g.addColorStop(0, "#fff6b0"); g.addColorStop(1, "rgba(255,190,40,0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(ox, oy, 40, 0, 7); ctx.fill();
    ctx.fillStyle = "#ffc828"; ctx.beginPath(); ctx.arc(ox, oy, 20, 0, 7); ctx.fill();
    // ay adları orbitdə
    ctx.font = "10px system-ui"; ctx.textAlign = "center"; ctx.fillStyle = "rgba(255,255,255,.55)";
    for (var m = 0; m < 12; m += 3) { var u0 = orbitBucaq(m); ctx.fillText(AYLAR[m].slice(0, 3), ox + Math.cos(u0) * (rx + 22), oy + Math.sin(u0) * (ry + 16)); }
    var u = orbitBucaq(ay), ex = ox + Math.cos(u) * rx, ey = oy + Math.sin(u) * ry;
    // Yer: Günəşə baxan tərəf işıqlı
    ctx.fillStyle = "#2a5db0"; ctx.beginPath(); ctx.arc(ex, ey, 13, 0, 7); ctx.fill();
    var gu = Math.atan2(oy - ey, ox - ex);
    ctx.fillStyle = "#6fb3ff"; ctx.beginPath(); ctx.arc(ex, ey, 13, gu - Math.PI / 2, gu + Math.PI / 2); ctx.fill();
    // ox (həmişə eyni istiqamətə maili: sağa)
    ctx.strokeStyle = "#fff"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(ex - 8, ey + 18); ctx.lineTo(ex + 8, ey - 18); ctx.stroke();
    KIT.yazi(ctx, AYLAR[ay], ex, ey + 32, 13, "#fff", "center", true);
    KIT.yazi(ctx, "Orbit (yuxarıdan)", ox, 22, 13, "rgba(255,255,255,.75)", "center", true);

    // Sağ: Yer yaxından (Günəş işığı soldan gəlir)
    var cx = 470, cy = 180, R = 105;
    var d = meyl(); // effektiv meyl: şimal qütbü Günəşə tərəf (sola) əyilir
    KIT.yazi(ctx, "☀ işıq →", 330, 40, 13, "#ffd43b", "left", true);
    for (var s = 0; s < 5; s++) { ctx.strokeStyle = "rgba(255,212,59,.35)"; ctx.beginPath(); ctx.moveTo(320, 70 + s * 50); ctx.lineTo(355, 70 + s * 50); ctx.stroke(); }
    // gecə/gündüz
    ctx.fillStyle = "#1f4f9a"; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
    ctx.fillStyle = "#5aa9ff"; ctx.beginPath(); ctx.arc(cx, cy, R, Math.PI / 2, Math.PI * 1.5); ctx.fill();
    ctx.fillStyle = "rgba(0,0,20,.55)"; ctx.beginPath(); ctx.arc(cx, cy, R, -Math.PI / 2, Math.PI / 2); ctx.fill();
    // ox və enlik dairəsi (3D proyeksiya)
    function proyeksiya(enlik, uzunluq) {
      var x = Math.cos(enlik) * Math.cos(uzunluq), y = Math.cos(enlik) * Math.sin(uzunluq), z = Math.sin(enlik);
      // y oxu ətrafında d bucağı ilə: şimal qütbü -x (Günəş) tərəfə
      var x2 = x * Math.cos(d) - z * Math.sin(d), z2 = x * Math.sin(d) + z * Math.cos(d);
      return { x: cx + x2 * R, y: cy - z2 * R };
    }
    var n = proyeksiya(Math.PI / 2, 0), sQ = proyeksiya(-Math.PI / 2, 0);
    ctx.strokeStyle = "#fff"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx + (n.x - cx) * 1.25, cy + (n.y - cy) * 1.25); ctx.lineTo(cx + (sQ.x - cx) * 1.25, cy + (sQ.y - cy) * 1.25); ctx.stroke();
    KIT.yazi(ctx, "Şm", cx + (n.x - cx) * 1.38, cy + (n.y - cy) * 1.38, 12, "#fff", "center", true);
    // ekvator və Bakı enliyi
    [[0, "rgba(255,255,255,.35)"], [ENLIK, "rgba(255,230,120,.8)"]].forEach(function (e) {
      ctx.strokeStyle = e[1]; ctx.lineWidth = 1.5; ctx.beginPath();
      for (var t = 0; t <= 64; t++) {
        var p = proyeksiya(e[0], Math.PI + t / 64 * Math.PI); // yalnız ön tərəf
        t ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y);
      }
      ctx.stroke();
    });
    // Bakı nöqtəsi: günorta Günəşə baxır (uzunluq π), saat dəyişdikcə fırlanır
    var lam = Math.PI + (saat - 12) * 15 * Math.PI / 180;
    var bk = proyeksiya(ENLIK, lam);
    var onde = Math.cos(ENLIK) * Math.sin(lam) <= 0.02;
    ctx.globalAlpha = onde ? 1 : .35;
    ctx.fillStyle = "#ff4d4d"; ctx.beginPath(); ctx.arc(bk.x, bk.y, 7, 0, 7); ctx.fill(); ctx.strokeStyle = "#fff"; ctx.lineWidth = 2; ctx.stroke();
    KIT.yazi(ctx, "Bakı", bk.x + 30, bk.y - 10, 13, "#fff", "center", true);
    ctx.globalAlpha = 1;

    // məlumat lövhəsi
    var hun = gunesHundurluyu();
    KIT.yazi(ctx, (hun > 0 ? "☀ Bakıda gündüzdür" : "🌙 Bakıda gecədir") + "  ·  " + saatYaz(saat), cx, H - 30, 15, "#fff", "center", true);
    KIT.yazi(ctx, "Yer yaxından", cx, 22, 13, "rgba(255,255,255,.75)", "center", true);
  }
  function orbitBucaq(m) { return (ORTA_GUN[m] - 172) / 365 * 2 * Math.PI + Math.PI; } // iyunda Yer Günəşin solunda

  function sadeCiz() {
    // böyük səhnə: ev, ağac, səma
    var gunduz = sadeGunduz, yay = sadeYay;
    var gr = ctx.createLinearGradient(0, 0, 0, H);
    if (gunduz) { gr.addColorStop(0, yay ? "#5ab0ff" : "#a9c4dd"); gr.addColorStop(1, yay ? "#d8f0ff" : "#eef3f8"); }
    else { gr.addColorStop(0, "#050a1e"); gr.addColorStop(1, "#1c2550"); }
    ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
    if (!gunduz) { ctx.fillStyle = "#fff"; for (var i = 0; i < 40; i++) ctx.fillRect((i * 151) % W, (i * 67) % 200, 2, 2); }
    KIT.yazi(ctx, gunduz ? "☀️" : "🌙", 520, 80, 80);
    ctx.fillStyle = yay ? "#4caf50" : "#f2f5f8"; ctx.fillRect(0, 280, W, 100);
    KIT.yazi(ctx, "🏠", 200, 240, 110);
    KIT.yazi(ctx, yay ? "🌳" : "🌲", 380, 230, 110);
    if (!yay) { KIT.yazi(ctx, "⛄", 480, 290, 60); ctx.fillStyle = "#fff"; for (var j = 0; j < 50; j++) { ctx.beginPath(); ctx.arc((j * 113) % W, (j * 41 + Date.now() / (api.sakit() ? 200 : 40)) % 280, 3, 0, 7); ctx.fill(); } }
    else KIT.yazi(ctx, "🌻", 520, 300, 50);
    KIT.yuvarlaq(ctx, 20, 20, 260, 44, 12); ctx.fillStyle = "rgba(255,255,255,.88)"; ctx.fill();
    KIT.yazi(ctx, (gunduz ? "Gündüz" : "Gecə") + " · " + (yay ? "Yay: isti, gün uzun" : "Qış: soyuq, gün qısa"), 150, 42, 16, "#1b2336", "center", true);
  }

  function tesvir() {
    if (api.sade) {
      api.elan((sadeGunduz ? "İndi gündüzdür, Günəş görünür." : "İndi gecədir, Ay və ulduzlar görünür.") + " " + (sadeYay ? "Yaydır: hava isti, gün uzundur." : "Qışdır: hava soyuq, gün qısadır, qar yağır."));
      return;
    }
    var gu = gunUzunlugu(), hun = gunesHundurluyu();
    var dogus = 12 - gu / 2, batis = 12 + gu / 2;
    api.elan(AYLAR[ay].charAt(0).toLocaleUpperCase("az") + AYLAR[ay].slice(1) + ", " + fesil().toLowerCase() + ". Bakıda gün " + KIT.eded(gu, 1) + " saat davam edir. Günəş təxminən " + saatYaz(dogus) + "-da doğur, " + saatYaz(batis) + "-da batır (Günəş vaxtı ilə). Saat " + saatYaz(saat) + ": Bakıda " + (hun > 0 ? "gündüzdür." : "gecədir."));
    olc.u.textContent = KIT.eded(gu, 1) + " saat";
    olc.b.textContent = KIT.eded(gunortaBucaq(), 0) + "°";
    olc.f.textContent = fesil();
    olc.g.textContent = saatYaz(dogus) + " – " + saatYaz(batis);
  }

  var olc, sAy, sSaat, firBtn, gBtn, yBtn;
  var b = api.blok("İdarəetmə");
  if (api.sade) {
    olc = null;
    gBtn = api.dugme(b, "🌙 Gecə et", "boyuk", function () { sadeGunduz = !sadeGunduz; gBtn.textContent = sadeGunduz ? "🌙 Gecə et" : "☀️ Gündüz et"; tesvir(); });
    yBtn = api.dugme(b, "❄️ Qış et", "boyuk ikinci", function () { sadeYay = !sadeYay; yBtn.textContent = sadeYay ? "❄️ Qış et" : "🏖 Yay et"; tesvir(); });
  } else {
    olc = api.olcu([["u", "Günün uzunluğu"], ["b", "Günorta Günəşin hündürlüyü"], ["f", "Fəsil"], ["g", "Doğuş – batış"]]);
    sAy = api.surgu(b, { ad: "Ay", min: 0, max: 11, val: ay, fmt: function (v) { return AYLAR[v]; } }, function (v) { ay = v; tesvir(); });
    sSaat = api.surgu(b, { ad: "Saat (Günəş vaxtı)", min: 0, max: 24, step: 0.5, val: saat, fmt: function (v) { return saatYaz(v); } }, function (v) { saat = v; tesvir(); });
    firBtn = api.dugme(b, "🔄 Yeri fırlat", "", function () { firlanir = !firlanir; firBtn.textContent = firlanir ? "⏸ Dayandır" : "🔄 Yeri fırlat"; });
    var ip = document.createElement("p"); ip.style.cssText = "margin:0;font-size:.9rem;color:var(--zeif)";
    ip.textContent = "Bakı: 40,4° şimal enliyi. Yerin oxu orbit müstəvisinə görə 23,4° mailidir.";
    b.appendChild(ip);
  }

  var son = 0;
  api.dovr(function (dt) {
    if (firlanir) {
      saat = (saat + dt * 3) % 24; sSaat.qoy(Math.round(saat * 2) / 2);
      son += dt; if (son > 2) { son = 0; tesvir(); }
    }
    ciz();
  });
  tesvir();

  return {
    sifirla: function () {
      ay = 5; saat = 12; firlanir = false; sadeGunduz = true; sadeYay = true;
      if (sAy) { sAy.qoy(5); sSaat.qoy(12); firBtn.textContent = "🔄 Yeri fırlat"; }
      if (gBtn) { gBtn.textContent = "🌙 Gecə et"; yBtn.textContent = "❄️ Qış et"; }
      tesvir();
    }
  };
};
