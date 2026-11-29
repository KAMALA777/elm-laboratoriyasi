// Bu fayl "Bitki necə böyüyür?" simulyatorudur: işıq, su və temperatura görə bitki 10 gün ərzində böyüyür və ya solur, böyümə qrafiki çəkilir.
SIM_MODUL.bitki = function (api) {
  var W = 640, H = 400;
  var k = api.katan(W, H, "Saksıda bitki və böyümə qrafiki");
  var ctx = k.ctx;
  var isiq = 70, su = 50, temp = 22;
  var gun = 0, boy = 2, saglamliq = 1, tarixce = [2], isleyir = false, taymer = 0;
  // sadə rejim
  var suSeviyye = 2, gunesde = true;

  // Hər amil üçün 0..1 uyğunluq (ideal aralıqda 1)
  function uygun(v, a, b, min, max) { if (v >= a && v <= b) return 1; if (v < a) return Math.max(0, (v - min) / (a - min)); return Math.max(0, (max - v) / (max - b)); }
  function amiller() {
    if (api.sade) return { i: gunesde ? 1 : 0.1, s: suSeviyye >= 1 ? 1 : 0, t: 1 };
    return { i: uygun(isiq, 60, 90, 0, 100), s: uygun(su, 40, 70, 0, 100), t: uygun(temp, 18, 28, 0, 40) };
  }
  function birGun() {
    var a = amiller();
    var e = Math.min(a.i, a.s, a.t);           // ən zəif amil böyüməni məhdudlaşdırır
    if (e > 0.35) { boy += 3.2 * e * saglamliq; saglamliq = Math.min(1, saglamliq + 0.15); }
    else saglamliq = Math.max(0, saglamliq - 0.25); // pis şəraitdə bitki solur
    boy = Math.min(boy, 34);
    gun++;
    tarixce.push(boy);
    if (api.sade) suSeviyye = Math.max(0, suSeviyye - 1);
    tesvir();
  }

  function ciz() {
    var metn = api.reng("metn"), zeif = api.reng("zeif"), qaranliq = document.documentElement.classList.contains("qaranliq") || document.documentElement.classList.contains("kontrast");
    var a = amiller(), lit = api.sade ? (gunesde ? 1 : 0.15) : isiq / 100;
    // fon: işığa görə
    var gr = ctx.createLinearGradient(0, 0, 0, H);
    var l = qaranliq ? 0.15 + lit * 0.25 : 0.35 + lit * 0.6;
    gr.addColorStop(0, "hsl(205, 70%, " + Math.round(l * 85) + "%)"); gr.addColorStop(1, "hsl(45, 60%, " + Math.round(l * 92) + "%)");
    ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
    // günəş
    if (lit > 0.05) {
      ctx.globalAlpha = Math.min(1, lit + .1);
      ctx.fillStyle = "#ffd43b"; ctx.beginPath(); ctx.arc(70, 64, 30 + lit * 10, 0, 7); ctx.fill();
      ctx.strokeStyle = "#ffd43b"; ctx.lineWidth = 4;
      for (var r = 0; r < 8; r++) { var u = r * Math.PI / 4; ctx.beginPath(); ctx.moveTo(70 + Math.cos(u) * 48, 64 + Math.sin(u) * 48); ctx.lineTo(70 + Math.cos(u) * 62, 64 + Math.sin(u) * 62); ctx.stroke(); }
      ctx.globalAlpha = 1;
    } else KIT.yazi(ctx, "🌙", 70, 64, 40);

    // saksı
    var bx = api.sade ? 320 : 190, by = 330;
    ctx.fillStyle = "#b5562d"; ctx.beginPath(); ctx.moveTo(bx - 60, by - 40); ctx.lineTo(bx + 60, by - 40); ctx.lineTo(bx + 46, by + 40); ctx.lineTo(bx - 46, by + 40); ctx.fill();
    ctx.fillStyle = "#8f3f1e"; ctx.fillRect(bx - 66, by - 50, 132, 14);
    // torpaq rütubəti
    var nem = api.sade ? suSeviyye / 3 : su / 100;
    ctx.fillStyle = "rgb(" + Math.round(120 - nem * 60) + "," + Math.round(80 - nem * 40) + "," + Math.round(50 - nem * 20) + ")"; ctx.fillRect(bx - 60, by - 52, 120, 6);

    // gövdə və yarpaqlar
    var h = 10 + boy * 6.5, tip = by - 52 - h;
    var yasil = saglamliq > 0.6 ? "#2f9e44" : saglamliq > 0.3 ? "#94a83a" : "#a0782f";
    var eyilme = (1 - saglamliq) * 40;
    ctx.strokeStyle = yasil; ctx.lineWidth = 6; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(bx, by - 52); ctx.quadraticCurveTo(bx + eyilme * .3, by - 52 - h / 2, bx + eyilme, tip + eyilme * .6); ctx.stroke();
    var yarpaq = Math.min(8, Math.floor(boy / 4) + 1);
    for (var i = 0; i < yarpaq; i++) {
      var t = (i + 1) / (yarpaq + 1), yy = by - 52 - h * t, xx = bx + eyilme * t * t, yon = i % 2 ? 1 : -1;
      ctx.save(); ctx.translate(xx, yy); ctx.rotate(yon * (0.6 + (1 - saglamliq) * 0.7));
      ctx.fillStyle = yasil; ctx.beginPath(); ctx.ellipse(yon * 18, 0, 20, 8, 0, 0, 7); ctx.fill(); ctx.restore();
    }
    // çiçək (sağlam və hündür olanda)
    if (boy > 24 && saglamliq > 0.6) {
      var fx = bx + eyilme, fy = tip + eyilme * .6;
      ctx.fillStyle = "#f783ac"; for (var p = 0; p < 6; p++) { var u2 = p * Math.PI / 3; ctx.beginPath(); ctx.arc(fx + Math.cos(u2) * 11, fy + Math.sin(u2) * 11, 8, 0, 7); ctx.fill(); }
      ctx.fillStyle = "#ffd43b"; ctx.beginPath(); ctx.arc(fx, fy, 7, 0, 7); ctx.fill();
    }
    // sadə rejimdə üz ifadəsi
    if (api.sade) {
      var xos = a.i > 0.5 && a.s > 0.5;
      KIT.yazi(ctx, xos ? "😊" : "😟", bx + 110, by - 60, 54);
      KIT.yazi(ctx, xos ? "Bitki xoşbəxtdir!" : !gunesde ? "Bitkiyə işıq lazımdır" : "Bitkiyə su lazımdır", bx + 110, by - 10, 16, metn, "center", true);
      // su damcıları
      for (var d = 0; d < 3; d++) KIT.yazi(ctx, d < suSeviyye ? "💧" : "◌", 470 + d * 40, 60, 28, zeif);
      KIT.yazi(ctx, "Gün: " + gun, 510, 100, 16, metn, "center", true);
      return;
    }

    // qrafik (normal rejim)
    var gx = 360, gy = 40, gw = 250, gh = 220;
    KIT.yuvarlaq(ctx, gx - 30, gy - 24, gw + 46, gh + 64, 14);
    ctx.fillStyle = api.reng("kart"); ctx.globalAlpha = .92; ctx.fill(); ctx.globalAlpha = 1;
    KIT.yazi(ctx, "Bitkinin boyu (sm)", gx + gw / 2, gy - 8, 14, metn, "center", true);
    ctx.strokeStyle = zeif; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(gx, gy + 8); ctx.lineTo(gx, gy + gh); ctx.lineTo(gx + gw, gy + gh); ctx.stroke();
    ctx.font = "11px system-ui"; ctx.fillStyle = zeif; ctx.textAlign = "right";
    for (var v = 0; v <= 35; v += 10) { var vy = gy + gh - v / 35 * (gh - 10); ctx.fillText(v, gx - 6, vy + 4); }
    ctx.textAlign = "center";
    for (var g = 0; g <= 10; g += 2) ctx.fillText(g, gx + g / 10 * gw, gy + gh + 16);
    KIT.yazi(ctx, "gün", gx + gw + 4, gy + gh + 30, 11, zeif);
    ctx.strokeStyle = "#2f9e44"; ctx.lineWidth = 3; ctx.beginPath();
    tarixce.forEach(function (b, n) { var x = gx + n / 10 * gw, y = gy + gh - b / 35 * (gh - 10); n ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
    ctx.stroke();
    ctx.fillStyle = "#2f9e44";
    tarixce.forEach(function (b, n) { ctx.beginPath(); ctx.arc(gx + n / 10 * gw, gy + gh - b / 35 * (gh - 10), 3.5, 0, 7); ctx.fill(); });
    KIT.yazi(ctx, "Gün " + gun + " / 10", 520, 340, 18, metn, "center", true);
  }

  function veziyyet() { return saglamliq > 0.6 ? "sağlamdır" : saglamliq > 0.3 ? "zəifləyib" : "solub"; }
  function tesvir() {
    var a = amiller();
    var zeifAmil = [];
    if (a.i < 0.6) zeifAmil.push(api.sade ? "işıq" : isiq < 60 ? "işıq azdır" : "işıq çoxdur");
    if (a.s < 0.6) zeifAmil.push(api.sade ? "su" : su < 40 ? "su azdır" : "su çoxdur");
    if (!api.sade && a.t < 0.6) zeifAmil.push(temp < 18 ? "hava soyuqdur" : "hava çox istidir");
    var m = "Gün " + gun + ". Bitkinin boyu " + KIT.eded(boy, 1) + " santimetr, bitki " + veziyyet() + ".";
    if (zeifAmil.length) m += api.sade ? " Bitkiyə " + zeifAmil.join(" və ") + " lazımdır." : " Diqqət: " + zeifAmil.join(", ") + ".";
    api.elan(m);
    if (olc) { olc.g.textContent = gun; olc.b.textContent = KIT.eded(boy, 1) + " sm"; olc.s.textContent = veziyyet(); }
  }

  var olc = api.olcu([["g", "Gün"], ["b", "Boy"], ["s", "Vəziyyət"]]);
  var b = api.blok("İdarəetmə");
  var s1, s2, s3, basla, gunesBtn;
  if (api.sade) {
    var q = api.dugmeQrup(b);
    api.dugme(q, "💧 Su ver", "boyuk", function () { suSeviyye = 3; tesvir(); });
    gunesBtn = api.dugme(q, "🌥 Kölgəyə qoy", "boyuk ikinci", function () {
      gunesde = !gunesde; gunesBtn.textContent = gunesde ? "🌥 Kölgəyə qoy" : "☀️ Günəşə qoy"; tesvir();
    });
    var ip = document.createElement("p"); ip.style.margin = "0"; ip.style.color = "var(--zeif)";
    ip.textContent = "Hər 3 saniyədən bir gün keçir. Su hər gün azalır.";
    b.appendChild(ip);
  } else {
    s1 = api.surgu(b, { ad: "☀️ İşıq", min: 0, max: 100, val: isiq, vahid: "%" }, function (v) { isiq = v; tesvir(); });
    s2 = api.surgu(b, { ad: "💧 Su", min: 0, max: 100, val: su, vahid: "%" }, function (v) { su = v; tesvir(); });
    s3 = api.surgu(b, { ad: "🌡 Temperatur", min: 0, max: 40, val: temp, vahid: "°C" }, function (v) { temp = v; tesvir(); });
    var q2 = api.dugmeQrup(b);
    basla = api.dugme(q2, "▶ 10 günü başlat", "", function () {
      if (gun >= 10) sifirla();
      isleyir = !isleyir; basla.textContent = isleyir ? "⏸ Dayandır" : "▶ Davam et";
    });
    api.dugme(q2, "⏭ Növbəti gün", "ikinci", function () { if (gun < 10) birGun(); });
    var ip2 = document.createElement("p"); ip2.style.cssText = "margin:0;font-size:.9rem;color:var(--zeif)";
    ip2.textContent = "İpucu: hər amilin ən yaxşı aralığı var. Ən zəif amil böyüməni məhdudlaşdırır.";
    b.appendChild(ip2);
  }

  function sifirla() {
    gun = 0; boy = 2; saglamliq = 1; tarixce = [2]; isleyir = false; taymer = 0; suSeviyye = 2; gunesde = true;
    if (basla) basla.textContent = "▶ 10 günü başlat";
    if (gunesBtn) gunesBtn.textContent = "🌥 Kölgəyə qoy";
    tesvir();
  }

  api.dovr(function (dt) {
    if (api.sade) {
      taymer += dt;
      if (taymer > 3) { taymer = 0; if (gun < 30) birGun(); }
    } else if (isleyir) {
      taymer += dt;
      if (taymer > 0.9) { taymer = 0; birGun(); if (gun >= 10) { isleyir = false; basla.textContent = "↺ Yenidən başlat"; toast("10 gün bitdi! Qrafikə bax."); } }
    }
    ciz();
  });
  tesvir();

  return { sifirla: function () { isiq = 70; su = 50; temp = 22; if (s1) { s1.qoy(70); s2.qoy(50); s3.qoy(22); } sifirla(); } };
};
