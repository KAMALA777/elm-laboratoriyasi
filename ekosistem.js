// Bu fayl "Yırtıcı və şikar: ekosistem" simulyatorudur: dovşan və tülkü sayı sadələşdirilmiş Lotka–Volterra modeli ilə hesablanır, sahədə ikonlar və zaman qrafiki göstərilir.
SIM_MODUL.ekosistem = function (api) {
  var W = 640, H = 420;
  var k = api.katan(W, H, "Çəmənlikdə dovşanlar və tülkülər, aşağıda populyasiya qrafiki");
  var ctx = k.ctx;
  // Model parametrləri: a – dovşanların çoxalması, b – ovlanma, c – tülkülərin qidadan çoxalması, d – tülkülərin ölümü
  var a = 1.0, bb = 0.01, c = 0.5, d = 0.5;
  var ot = 60;                         // ot bolluğu (%)
  var R = 120, F = 20, vaxt = 0;       // dovşan, tülkü, vaxt (ay)
  var tarix = [];                      // [vaxt, R, F]
  var isleyir = !!api.sade;
  var heyvanlar = [];                  // sahədə görünən ikonlar
  var GY = 230;                        // sahənin hündürlüyü

  function K() { return ot * 5; }      // ot nə qədər çoxdursa, o qədər dovşan yaşaya bilər
  function addim(dt) {
    var n = 20, h = dt / n;
    for (var i = 0; i < n; i++) {
      var dR = a * R * (1 - R / K()) - bb * R * F;
      var dF = c * bb * R * F - d * F;
      R = Math.max(0, R + dR * h); F = Math.max(0, F + dF * h);
      if (F < 0.5) F = 0; if (R < 0.5) R = 0;
    }
    vaxt += dt;
  }

  // İkonları say ilə uyğunlaşdırır (hər ikon ~10 heyvan)
  function ikonlariYenile() {
    var istR = Math.min(30, Math.ceil(R / 10)), istF = Math.min(20, Math.ceil(F / 5));
    ["r", "f"].forEach(function (nov) {
      var ist = nov === "r" ? istR : istF;
      var var_ = heyvanlar.filter(function (h) { return h.n === nov; });
      while (var_.length < ist) { var y = { n: nov, x: 20 + Math.random() * (W - 40), y: 30 + Math.random() * (GY - 50), vx: (Math.random() - .5) * 40, vy: (Math.random() - .5) * 30 }; heyvanlar.push(y); var_.push(y); }
      while (var_.length > ist) { var s = var_.pop(); heyvanlar.splice(heyvanlar.indexOf(s), 1); }
    });
  }

  function ciz(dt) {
    var metn = api.reng("metn"), zeif = api.reng("zeif");
    var qaranliq = document.documentElement.classList.contains("qaranliq") || document.documentElement.classList.contains("kontrast");
    // çəmənlik
    var y = Math.round(25 + ot * 0.35);
    ctx.fillStyle = qaranliq ? "hsl(110, 30%, " + (10 + ot * .1) + "%)" : "hsl(" + (60 + ot * .5) + ", 55%, " + (78 - ot * .2) + "%)";
    ctx.fillRect(0, 0, W, GY);
    ctx.fillStyle = qaranliq ? "#2a4a2a" : "hsl(115, 50%, " + y + "%)";
    for (var i = 0; i < ot * 1.2; i++) { var gx = (i * 137.5) % W, gy = 20 + (i * 71.3) % (GY - 30); ctx.fillRect(gx, gy, 3, 9); ctx.fillRect(gx + 4, gy + 2, 3, 7); }
    // heyvanlar
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    heyvanlar.forEach(function (h) {
      if (isleyir && !api.sakit()) {
        h.x += h.vx * dt; h.y += h.vy * dt;
        if (h.x < 16 || h.x > W - 16) h.vx *= -1;
        if (h.y < 20 || h.y > GY - 20) h.vy *= -1;
      }
      ctx.font = (h.n === "r" ? 22 : 26) + "px system-ui";
      ctx.fillText(h.n === "r" ? "🐇" : "🦊", h.x, h.y);
    });
    // say lövhəsi
    KIT.yuvarlaq(ctx, 10, 10, 210, 34, 10); ctx.fillStyle = "rgba(255,255,255,.85)"; ctx.fill();
    KIT.yazi(ctx, "🐇 " + Math.round(R) + "    🦊 " + Math.round(F) + "    🗓 " + Math.round(vaxt) + " ay", 115, 27, 14, "#1b2336", "center", true);

    // qrafik
    var gy0 = GY + 10, gh = H - GY - 34, gw = W - 70, gx0 = 50;
    ctx.fillStyle = api.reng("sim-fon"); ctx.fillRect(0, GY, W, H - GY);
    ctx.strokeStyle = zeif; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(gx0, gy0); ctx.lineTo(gx0, gy0 + gh); ctx.lineTo(gx0 + gw, gy0 + gh); ctx.stroke();
    var maxY = 50; tarix.forEach(function (t) { maxY = Math.max(maxY, t[1], t[2]); }); maxY = Math.ceil(maxY / 50) * 50;
    var t0 = Math.max(0, vaxt - 60);
    ctx.font = "11px system-ui"; ctx.fillStyle = zeif; ctx.textAlign = "right";
    ctx.fillText(maxY, gx0 - 6, gy0 + 4); ctx.fillText("0", gx0 - 6, gy0 + gh);
    ctx.textAlign = "center"; ctx.fillText(Math.round(t0) + " ay", gx0 + 14, gy0 + gh + 14); ctx.fillText(Math.round(t0 + 60) + " ay", gx0 + gw - 10, gy0 + gh + 14);
    function xett(idx, rengi, qirig) {
      ctx.strokeStyle = rengi; ctx.lineWidth = 2.5; ctx.setLineDash(qirig ? [7, 4] : []);
      ctx.beginPath(); var bas = false;
      tarix.forEach(function (t) {
        if (t[0] < t0) return;
        var x = gx0 + (t[0] - t0) / 60 * gw, yy = gy0 + gh - t[idx] / maxY * gh;
        bas ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); bas = true;
      });
      ctx.stroke(); ctx.setLineDash([]);
    }
    xett(1, "#1F6FEB", false); xett(2, "#D9480F", true);
    // əfsanə (rəngdən başqa xəttin növü də fərqlidir)
    ctx.fillStyle = "#1F6FEB"; ctx.fillRect(W - 210, gy0 + 2, 22, 3); KIT.yazi(ctx, "dovşan (bütöv xətt)", W - 180, gy0 + 4, 11, metn, "left");
    ctx.fillStyle = "#D9480F"; ctx.fillRect(W - 210, gy0 + 18, 8, 3); ctx.fillRect(W - 198, gy0 + 18, 8, 3); KIT.yazi(ctx, "tülkü (qırıq xətt)", W - 180, gy0 + 20, 11, metn, "left");
  }

  var sonElan = -10;
  function tesvir(mecburi) {
    if (!mecburi && vaxt - sonElan < 6) return;
    sonElan = vaxt;
    var r = Math.round(R), f = Math.round(F);
    var m = "Vaxt: " + Math.round(vaxt) + " ay. " + r + " dovşan, " + f + " tülkü. ";
    if (f === 0 && r > 0) m += "Tülkü yoxdur, dovşanlar otun çatdığı qədər çoxalır.";
    else if (r === 0) m += "Dovşan qalmayıb, tülkülərin qidası yoxdur.";
    else if (tarix.length > 3) {
      var evvel = tarix[Math.max(0, tarix.length - 4)];
      m += (R > evvel[1] ? "Dovşanlar artır" : "Dovşanlar azalır") + ", " + (F > evvel[2] ? "tülkülər artır." : "tülkülər azalır.");
    }
    api.elan(m);
  }
  function olcuYaz() { olc.r.textContent = Math.round(R); olc.f.textContent = Math.round(F); olc.v.textContent = Math.round(vaxt) + " ay"; }

  var olc = api.olcu([["r", "🐇 Dovşan"], ["f", "🦊 Tülkü"], ["v", "Vaxt"]]);
  var b = api.blok("İdarəetmə");
  var bas = null, sOt = null;
  if (api.sade) {
    var q = api.dugmeQrup(b);
    api.dugme(q, "🌾 Daha çox ot", "boyuk", function () { ot = Math.min(100, ot + 20); toast("Ot artdı: " + ot + "%"); tesvir(true); });
    api.dugme(q, "🦊 Tülkü əlavə et", "boyuk ikinci", function () { F += 10; tesvir(true); });
    api.dugme(q, "🌵 Otu azalt", "ikinci", function () { ot = Math.max(10, ot - 20); tesvir(true); });
  } else {
    bas = api.dugme(b, "▶ Başlat", "", function () { isleyir = !isleyir; bas.textContent = isleyir ? "⏸ Dayandır" : "▶ Davam et"; tesvir(true); });
    sOt = api.surgu(b, { ad: "🌾 Ot bolluğu", min: 10, max: 100, val: ot, vahid: "%" }, function (v) { ot = v; });
    var q2 = api.dugmeQrup(b);
    api.dugme(q2, "🦊 Tülkü əlavə et (+10)", "ikinci", function () { F += 10; tesvir(true); });
    api.dugme(q2, "🚫 Tülküləri götür", "ikinci", function () { F = 0; tesvir(true); });
    api.dugme(q2, "🐇 Dovşan əlavə et (+30)", "ikinci", function () { R += 30; tesvir(true); });
    var ip = document.createElement("p"); ip.style.cssText = "margin:0;font-size:.9rem;color:var(--zeif)";
    ip.textContent = "Model sadələşdirilib: real təbiətdə xəstəlik, hava və başqa heyvanlar da təsir edir.";
    b.appendChild(ip);
  }

  var yaz = 0;
  api.dovr(function (dt) {
    if (isleyir) {
      addim(dt * 1.5);
      yaz += dt;
      if (yaz > 0.15) { yaz = 0; tarix.push([vaxt, R, F]); if (tarix.length > 600) tarix.shift(); ikonlariYenile(); olcuYaz(); tesvir(false); }
    }
    ciz(dt);
  });
  tarix.push([0, R, F]); ikonlariYenile(); olcuYaz(); tesvir(true);

  return {
    sifirla: function () {
      R = 120; F = 20; vaxt = 0; ot = 60; tarix = [[0, R, F]]; isleyir = !!api.sade; sonElan = -10;
      if (bas) bas.textContent = "▶ Başlat"; if (sOt) sOt.qoy(60);
      ikonlariYenile(); olcuYaz(); tesvir(true);
    }
  };
};
