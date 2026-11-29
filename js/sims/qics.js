// Bu fayl "HİV və QİÇS: immun sistem" simulyatorudur: HİV-in CD4 hüceyrələrinə təsiri, virus yükü, QİÇS mərhələsi və antiretrovirus müalicənin (ART) effekti illər üzrə göstərilir.
// Model sadələşdirilib: rəqəmlər orta, tipik gedişi göstərir, real insanda fərqli ola bilər.
SIM_MODUL.qics = function (api) {
  var W = 640, H = 420;
  var k = api.katan(W, H, "Solda qan nümunəsi: CD4 hüceyrələri və virus hissəcikləri, sağda illər üzrə qrafik");
  var ctx = k.ctx;
  var MAX_IL = 15;
  var t = 0, C = 1000, logV = 0, art = false, isleyir = false;
  var tarix = [[0, 1000, 0]];   // [il, CD4, log10 virus yükü]
  var artDovrleri = [];         // [başlama, bitmə] müalicə dövrləri (qrafik üçün)
  var hucreler = [], viruslar = [];
  var sonElanIl = -1, xeberdarliq200 = false;

  // Kəskin mərhələ (ilk 6 ay): tipik əyri
  function kesgin(tt) {
    var lv = tt < 0.08 ? 6.5 * tt / 0.08 : 6.5 - (6.5 - 4.5) * Math.min(1, (tt - 0.08) / 0.42);
    var c = tt < 0.1 ? 1000 - 450 * tt / 0.1 : 550 + 200 * Math.min(1, (tt - 0.1) / 0.4);
    return { c: c, lv: lv };
  }

  function addim(dt) {
    var t2 = Math.min(MAX_IL, t + dt);
    if (art) {
      logV = Math.max(1.3, logV - 6 * dt);                 // müalicə virusu bir neçə ayda "aşkarlanmayan" səviyyəyə endirir
      C = C + (900 - C) * (1 - Math.exp(-dt / 4));          // CD4 hüceyrələri yavaş-yavaş bərpa olunur
    } else if (t2 <= 0.5) {
      var k2 = kesgin(t2); C = k2.c; logV = k2.lv;
    } else {
      var hedef = 4.5 + 0.08 * (t2 - 0.5) + (C < 200 ? Math.min(1, (200 - C) / 200) : 0); // immunitet zəiflədikcə virus artır
      logV += (hedef - logV) * Math.min(1, 4 * dt);
      C = Math.max(10, C - Math.min(C * 0.6, 55 * Math.min(3, Math.sqrt(Math.pow(10, logV - 4.5)))) * dt);
    }
    t = t2;
    tarix.push([t, C, logV]);
  }

  function merhele() {
    if (t === 0) return "İnfeksiyadan əvvəl";
    if (art && logV <= 1.7) return "Müalicə: virus aşkarlanmır";
    if (art) return "Müalicə gedir";
    if (t < 0.5) return "Kəskin infeksiya";
    if (C < 200) return "QİÇS mərhələsi";
    return "Xroniki (gizli) mərhələ";
  }
  function viruSoz() { var v = Math.pow(10, logV); if (t === 0) return "0"; if (logV <= 1.7) return "< 50 (aşkarlanmır)"; return v >= 1e6 ? KIT.eded(v / 1e6, 1) + " mln" : String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, " "); }

  // Qan nümunəsindəki hissəciklər
  function hisseler() {
    var istC = Math.round(C / 1000 * 28), istV = t === 0 ? 0 : Math.round(Math.max(0, logV - 1.3) / 5.2 * 40);
    while (hucreler.length < istC) hucreler.push({ x: 20 + Math.random() * 240, y: 50 + Math.random() * 300, vx: (Math.random() - .5) * 14, vy: (Math.random() - .5) * 14 });
    while (hucreler.length > istC) hucreler.pop();
    while (viruslar.length < istV) viruslar.push({ x: 20 + Math.random() * 240, y: 50 + Math.random() * 300, vx: (Math.random() - .5) * 40, vy: (Math.random() - .5) * 40 });
    while (viruslar.length > istV) viruslar.pop();
  }

  function ciz(dt) {
    var metn = api.reng("metn"), zeif = api.reng("zeif");
    k.temizle(api.reng("sim-fon"));
    // Sol: mikroskop görüntüsü
    var mx = 145, my = 200, mr = 135;
    ctx.save(); ctx.beginPath(); ctx.arc(mx, my, mr, 0, 7); ctx.clip();
    ctx.fillStyle = "#fde8e6"; ctx.fillRect(0, 0, 300, H);
    var hereket = isleyir && !api.sakit();
    hucreler.forEach(function (h) {
      if (hereket) { h.x += h.vx * dt; h.y += h.vy * dt; if (Math.hypot(h.x - mx, h.y - my) > mr - 16) { h.vx *= -1; h.vy *= -1; } }
      ctx.fillStyle = "#4c7fe0"; ctx.beginPath(); ctx.arc(h.x, h.y, 12, 0, 7); ctx.fill();
      ctx.fillStyle = "#2b55a8"; ctx.beginPath(); ctx.arc(h.x + 2, h.y - 1, 5, 0, 7); ctx.fill();
      ctx.strokeStyle = "#a9c4ff"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(h.x, h.y, 12, 0, 7); ctx.stroke();
    });
    viruslar.forEach(function (v) {
      if (hereket) { v.x += v.vx * dt; v.y += v.vy * dt; if (Math.hypot(v.x - mx, v.y - my) > mr - 8) { v.vx *= -1; v.vy *= -1; } }
      ctx.fillStyle = "#d6336c"; ctx.beginPath(); ctx.arc(v.x, v.y, 4.5, 0, 7); ctx.fill();
      ctx.strokeStyle = "#d6336c"; ctx.lineWidth = 1.5;
      for (var s = 0; s < 6; s++) { var u = s * Math.PI / 3; ctx.beginPath(); ctx.moveTo(v.x + Math.cos(u) * 4.5, v.y + Math.sin(u) * 4.5); ctx.lineTo(v.x + Math.cos(u) * 7.5, v.y + Math.sin(u) * 7.5); ctx.stroke(); }
    });
    if (art) { ctx.fillStyle = "rgba(43,138,62,.12)"; ctx.fillRect(0, 0, 300, H); }
    ctx.restore();
    ctx.strokeStyle = metn; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(mx, my, mr, 0, 7); ctx.stroke();
    KIT.yazi(ctx, "Qan nümunəsi (mikroskop)", mx, 30, 13, zeif, "center", true);
    // əfsanə: forma ilə də fərqlənir (dairə və tikanlı nöqtə)
    ctx.fillStyle = "#4c7fe0"; ctx.beginPath(); ctx.arc(30, H - 22, 8, 0, 7); ctx.fill();
    KIT.yazi(ctx, "CD4 hüceyrəsi", 44, H - 22, 12, metn, "left");
    ctx.fillStyle = "#d6336c"; ctx.beginPath(); ctx.arc(150, H - 22, 4.5, 0, 7); ctx.fill();
    KIT.yazi(ctx, "HİV (virus)", 162, H - 22, 12, metn, "left");

    if (api.sade) { sadeYazi(); return; }

    // Sağ: qrafik
    var gx = 340, gy = 40, gw = 270, gh = 300;
    KIT.yazi(ctx, "CD4 (hüceyrə/mm³) və virus yükü", gx + gw / 2, 22, 13, metn, "center", true);
    ctx.strokeStyle = zeif; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx, gy + gh); ctx.lineTo(gx + gw, gy + gh); ctx.lineTo(gx + gw, gy); ctx.stroke();
    function X(il) { return gx + il / MAX_IL * gw; }
    function YC(c) { return gy + gh - c / 1200 * gh; }
    function YV(lv) { return gy + gh - lv / 7 * gh; }
    // müalicə dövrləri (yaşıl fon)
    artDovrleri.forEach(function (d) { ctx.fillStyle = "rgba(43,138,62,.14)"; ctx.fillRect(X(d[0]), gy, X(d[1] == null ? t : d[1]) - X(d[0]), gh); });
    // QİÇS həddi
    ctx.strokeStyle = "#c92a2a"; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.moveTo(gx, YC(200)); ctx.lineTo(gx + gw, YC(200)); ctx.stroke(); ctx.setLineDash([]);
    KIT.yazi(ctx, "200: QİÇS həddi", gx + gw - 4, YC(200) - 9, 11, "#c92a2a", "right", true);
    ctx.font = "11px system-ui"; ctx.fillStyle = zeif; ctx.textAlign = "right";
    [0, 500, 1000].forEach(function (v) { ctx.fillText(v, gx - 4, YC(v) + 4); });
    ctx.textAlign = "left"; ctx.fillStyle = "#d6336c";
    [[6, "10⁶"], [3, "10³"], [0, "1"]].forEach(function (v) { ctx.fillText(v[1], gx + gw + 4, YV(v[0]) + 4); });
    ctx.fillStyle = zeif; ctx.textAlign = "center";
    for (var il = 0; il <= MAX_IL; il += 5) ctx.fillText(il + " il", X(il), gy + gh + 14);
    // xətlər: CD4 bütöv göy, virus qırıq çəhrayı
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = "#1F6FEB"; ctx.beginPath(); tarix.forEach(function (p, i) { i ? ctx.lineTo(X(p[0]), YC(p[1])) : ctx.moveTo(X(p[0]), YC(p[1])); }); ctx.stroke();
    ctx.strokeStyle = "#d6336c"; ctx.setLineDash([6, 4]); ctx.beginPath(); tarix.forEach(function (p, i) { i ? ctx.lineTo(X(p[0]), YV(p[2])) : ctx.moveTo(X(p[0]), YV(p[2])); }); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = "#1F6FEB"; ctx.fillRect(gx + 6, gy + 8, 18, 3); KIT.yazi(ctx, "CD4 (bütöv)", gx + 30, gy + 10, 11, metn, "left");
    ctx.fillStyle = "#d6336c"; ctx.fillRect(gx + 6, gy + 24, 7, 3); ctx.fillRect(gx + 16, gy + 24, 7, 3); KIT.yazi(ctx, "virus yükü (qırıq)", gx + 30, gy + 26, 11, metn, "left");
    KIT.yazi(ctx, merhele(), gx + gw / 2, H - 22, 15, art ? api.reng("ugur") : C < 200 ? api.reng("xeta") : metn, "center", true);
  }

  function sadeYazi() {
    var metn = api.reng("metn");
    var xos = art || t === 0 || C >= 500;
    KIT.yazi(ctx, xos ? "🛡️" : "😟", 460, 110, 70);
    KIT.yazi(ctx, art ? "Dərman virusu saxlayır" : t === 0 ? "Bədən sağlamdır" : C < 200 ? "Qoruyucular çox azalıb" : "Virus qoruyucuları azaldır", 460, 200, 17, metn, "center", true);
    KIT.yazi(ctx, "Qoruyucu hüceyrələr: " + Math.round(C / 1000 * 28), 460, 240, 15, metn, "center");
    KIT.yazi(ctx, "Vaxt: " + Math.floor(t) + " il", 460, 272, 15, metn, "center");
  }

  function tesvir(mecburi) {
    var il = Math.floor(t);
    if (!mecburi && il === sonElanIl) return;
    sonElanIl = il;
    var m;
    if (api.sade) {
      m = t === 0 ? "Bədəndə qoruyucu hüceyrələr çoxdur. “Vaxtı keçir” düyməsini bas." :
        art ? "Dərman virusun çoxalmasını dayandırır. Qoruyucu hüceyrələr yenidən çoxalır." :
        C < 200 ? "Qoruyucu hüceyrələr çox azalıb, bədən xəstəliklərdən qoruna bilmir. Dərman vaxtıdır!" :
        "Virus yavaş-yavaş qoruyucu hüceyrələri azaldır. Dərman bunu dayandıra bilər.";
    } else {
      m = KIT.eded(t, 1) + " il. CD4 hüceyrələri " + Math.round(C) + " ədəd/mm³, virus yükü " + viruSoz() + " nüsxə/mL. Mərhələ: " + merhele() + ".";
      if (C < 200 && !art) m += " İmmunitet çox zəifdir: adi mikroblar da ağır xəstəlik yarada bilər.";
    }
    api.elan(m);
    if (olc) { olc.t.textContent = KIT.eded(t, 1) + " il"; olc.c.textContent = Math.round(C); if (olc.v) olc.v.textContent = viruSoz(); if (olc.m) olc.m.textContent = merhele(); }
  }

  function artDeyis() {
    if (t === 0) { toast("Əvvəlcə vaxtı başlat: infeksiya olmadan müalicə lazım deyil."); return; }
    art = !art;
    if (art) artDovrleri.push([t, null]); else artDovrleri[artDovrleri.length - 1][1] = t;
    artBtn.textContent = art ? "⏹ Müalicəni dayandır" : (api.sade ? "💊 Dərmanı qəbul et" : "💊 Müalicəyə (ART) başla");
    artBtn.setAttribute("aria-pressed", art ? "true" : "false");
    toast(art ? "Müalicə başladı." : "Müalicə dayandırıldı: virus yenidən çoxalacaq.");
    tesvir(true);
  }

  var olc = api.sade ? api.olcu([["t", "Vaxt"], ["c", "Qoruyucu (CD4)"]]) : api.olcu([["t", "Vaxt"], ["c", "CD4 (hüceyrə/mm³)"], ["v", "Virus yükü (nüsxə/mL)"], ["m", "Mərhələ"]]);
  var b = api.blok("İdarəetmə");
  var oynaBtn = api.dugme(b, api.sade ? "▶ Vaxtı keçir" : "▶ Vaxtı başlat", api.sade ? "boyuk" : "", function () {
    if (t >= MAX_IL) sifirla();
    isleyir = !isleyir; oynaBtn.textContent = isleyir ? "⏸ Dayandır" : "▶ Davam et";
  });
  var artBtn = api.dugme(b, api.sade ? "💊 Dərmanı qəbul et" : "💊 Müalicəyə (ART) başla", api.sade ? "boyuk ikinci" : "ikinci", artDeyis);
  artBtn.setAttribute("aria-pressed", "false");
  if (!api.sade) {
    api.dugme(b, "⏭ +1 il", "bos", function () { if (t < MAX_IL) { for (var i = 0; i < 50; i++) addim(0.02); hisseler(); tesvir(true); } });
    var bi = api.blok("Bilmək vacibdir");
    bi.insertAdjacentHTML("beforeend",
      "<ul style='margin:0;padding-left:1.1em;font-size:.93rem;display:grid;gap:6px'>" +
      "<li data-oxu><b>HİV</b> virusdur, <b>QİÇS</b> isə müalicə olunmayan HİV-in son mərhələsidir.</li>" +
      "<li data-oxu>HİV qucaqlaşma, əl sıxma, eyni qabdan yemək, hovuz və ya ağcaqanad dişləməsi ilə <b>keçmir</b>.</li>" +
      "<li data-oxu>Müalicə alan və virus yükü aşkarlanmayan insan virusu cinsi yolla başqasına ötürmür.</li>" +
      "<li data-oxu>HİV ilə yaşayan insanlar müalicə ilə uzun və sağlam həyat sürə bilirlər. Onlara hörmətlə yanaşmaq vacibdir.</li></ul>" +
      "<p style='margin:0;font-size:.82rem;color:var(--zeif)'>Model sadələşdirilib, rəqəmlər tipik gedişi göstərir. Tibbi məsləhət deyil.</p>");
  }

  function sifirla() {
    t = 0; C = 1000; logV = 0; art = false; isleyir = false; tarix = [[0, 1000, 0]]; artDovrleri = []; sonElanIl = -1; xeberdarliq200 = false;
    hucreler = []; viruslar = []; hisseler();
    oynaBtn.textContent = api.sade ? "▶ Vaxtı keçir" : "▶ Vaxtı başlat";
    artBtn.textContent = api.sade ? "💊 Dərmanı qəbul et" : "💊 Müalicəyə (ART) başla"; artBtn.setAttribute("aria-pressed", "false");
    tesvir(true);
  }

  api.dovr(function (dt) {
    if (isleyir) {
      var il = dt * (api.sade ? 0.8 : 0.7); // ekranda təxminən 1,4 saniyə = 1 il
      var n = Math.max(1, Math.ceil(il / 0.01));
      for (var i = 0; i < n; i++) addim(il / n);
      hisseler();
      if (C < 200 && !art && !xeberdarliq200) { xeberdarliq200 = true; toast("CD4 200-dən aşağı düşdü: QİÇS mərhələsi.", "xeta"); }
      if (t >= MAX_IL) { isleyir = false; oynaBtn.textContent = "↺ Yenidən başlat"; tesvir(true); }
      else tesvir(false);
    }
    ciz(dt);
  });
  hisseler(); tesvir(true);

  return { sifirla: sifirla };
};
