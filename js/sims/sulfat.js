// Bu fayl "Sulfat turşusunun reaksiyaları" simulyatorudur: şagird maddəni və turşunun qatılığını özü seçir,
// hər maddə üçün fərqli reaksiya göstərilir: qaz qabarcıqları, çöküntü, rəng dəyişməsi, istilik, kömürləşmə və ya "reaksiya getmir".
// Tənliklər məktəb kimya kursuna uyğundur. Model vizual və sadələşdirilmişdir.
SIM_MODUL.sulfat = function (api) {
  var W = 640, H = 420;
  var k = api.katan(W, H, "Solda sulfat turşusu olan stəkan və termometr, sağda reaksiyanın tənliyi və müşahidə");
  var ctx = k.ctx;

  var TURSU_RENG = [214, 232, 250]; // rəngsiz turşu (açıq mavi çalar)
  var QAZLAR = {
    H2:  { ad: "H₂ (hidrogen)", reng: "#ffffff", yoxla: "Puq! Yanan çöp yaxınlaşdırıldı, hidrogen kiçik partlayışla yandı." },
    CO2: { ad: "CO₂ (karbon qazı)", reng: "#f3f6ff", yoxla: "Yanan çöp söndü: karbon qazı yanmanı saxlamır." },
    SO2: { ad: "SO₂ (kükürd dioksid)", reng: "#fbf6d8", yoxla: "Qaz yanmır, kəskin boğucu iyi var. Zəhərlidir, laboratoriyada iyləmək olmaz!" },
    H2S: { ad: "H₂S (hidrogen sulfid)", reng: "#f4f0de", yoxla: "Çürük yumurta iyi. Hidrogen sulfid zəhərlidir, yalnız sorucu şkafda işlənir!" },
    H2O: { ad: "su buxarı", reng: "#eeeeee", yoxla: "Bu, su buxarıdır. Çöp sönmür, amma buxar çox istidir." }
  };
  // Hər maddə: ad, ikon, növ (metal, ovuntu, mehlul), rəng; seyr və qati: reaksiyanın təsviri
  // r: { tenlik, nov, mus (müşahidə), qaz, sur (qaz sürəti), dT (istilik), son (son rəng), cokme, komur, yox (reaksiya getmir), muddet }
  var MADDELER = {
    zn: { ad: "Sink (Zn)", ikon: "🔩", forma: "qranul", reng: "#9aa5b1",
      seyr: { tenlik: "Zn + H₂SO₄ → ZnSO₄ + H₂↑", nov: "Əvəzetmə", mus: "Sink dənələri əriyir, rəngsiz hidrogen qabarcıqları ayrılır. Məhlul rəngsiz qalır.", qaz: "H2", sur: 20, dT: 8, muddet: 9 },
      qati: { tenlik: "Zn + 2H₂SO₄(qatı) → ZnSO₄ + SO₂↑ + 2H₂O", nov: "Oksidləşmə-reduksiya", mus: "Sink əriyir, hidrogen yox, kəskin iyli kükürd dioksid (SO₂) ayrılır. Məhlul qızır.", qaz: "SO2", sur: 14, dT: 30, muddet: 8 } },
    mg: { ad: "Maqnezium (Mg)", ikon: "🎗️", forma: "lent", reng: "#c9ced6",
      seyr: { tenlik: "Mg + H₂SO₄ → MgSO₄ + H₂↑", nov: "Əvəzetmə", mus: "Maqnezium çox sürətlə əriyir, güclü köpüklənmə olur, stəkan nəzərəçarpacaq qızır. Mg sinkdən fəaldır.", qaz: "H2", sur: 55, dT: 28, muddet: 4 },
      qati: { tenlik: "4Mg + 5H₂SO₄(qatı) → 4MgSO₄ + H₂S↑ + 4H₂O", nov: "Oksidləşmə-reduksiya", mus: "Maqnezium sürətlə əriyir, çürük yumurta iyli hidrogen sulfid (H₂S) ayrılır, məhlul çox qızır.", qaz: "H2S", sur: 35, dT: 42, muddet: 5 } },
    fe: { ad: "Dəmir (Fe)", ikon: "📌", forma: "mismar", reng: "#6b6f76",
      seyr: { tenlik: "Fe + H₂SO₄ → FeSO₄ + H₂↑", nov: "Əvəzetmə", mus: "Dəmir yavaş-yavaş əriyir, az hidrogen qabarcığı ayrılır, məhlul açıq yaşıl rəng alır (FeSO₄).", qaz: "H2", sur: 7, dT: 4, son: [178, 222, 160], muddet: 14 },
      qati: { yox: true, tenlik: "Fe + H₂SO₄(qatı, soyuq) → reaksiya getmir", nov: "Passivləşmə", mus: "Dəmirin səthində nazik, möhkəm oksid təbəqəsi yaranır və metalı qoruyur. Buna görə qatı turşu dəmir çənlərdə daşınır." } },
    al: { ad: "Alüminium (Al)", ikon: "🥫", forma: "folqa", reng: "#d5dae0",
      seyr: { tenlik: "2Al + 3H₂SO₄ → Al₂(SO₄)₃ + 3H₂↑", nov: "Əvəzetmə", mus: "Əvvəl reaksiya zəifdir (səthdəki oksid təbəqəsi həll olur), sonra sürətlənir və hidrogen ayrılır.", qaz: "H2", sur: 22, dT: 14, gecikme: 0.35, muddet: 10 },
      qati: { yox: true, tenlik: "Al + H₂SO₄(qatı, soyuq) → reaksiya getmir", nov: "Passivləşmə", mus: "Alüminium da soyuq qatı turşuda passivləşir: səthdəki oksid təbəqəsi reaksiyanı dayandırır." } },
    cu: { ad: "Mis (Cu)", ikon: "🟠", forma: "naqil", reng: "#c87533",
      seyr: { yox: true, tenlik: "Cu + H₂SO₄(seyreltilmiş) → reaksiya getmir", nov: "Reaksiya yoxdur", mus: "Mis fəallıq sırasında hidrogendən sonra gəlir, onu turşudan sıxışdıra bilmir. Heç bir dəyişiklik yoxdur. İndi qatı turşunu sına." },
      qati: { tenlik: "Cu + 2H₂SO₄(qatı) → CuSO₄ + SO₂↑ + 2H₂O", nov: "Oksidləşmə-reduksiya", mus: "Qızdırılanda mis əriyir, kükürd dioksid (SO₂) ayrılır, məhlul göy-yaşıl rəngə çalır (CuSO₄).", qaz: "SO2", sur: 12, dT: 60, son: [110, 168, 220], muddet: 10, qizdir: true } },
    naoh: { ad: "Natrium hidroksid (NaOH)", ikon: "🧪", forma: "mehlul", reng: "#eef3f8",
      seyr: { tenlik: "2NaOH + H₂SO₄ → Na₂SO₄ + 2H₂O", nov: "Neytrallaşma (mübadilə)", mus: "Görünən qaz yoxdur. Universal indikator qırmızıdan yaşıla keçir: turşu neytrallaşdı. Məhlul bir az qızır.", dT: 12, son: [126, 200, 120], basla: [242, 120, 110], muddet: 3 },
      qati: { tenlik: "2NaOH + H₂SO₄(qatı) → Na₂SO₄ + 2H₂O", nov: "Neytrallaşma (mübadilə)", mus: "Neytrallaşma çox istilik ayırır: məhlul qaynamağa yaxın qızır və sıçraya bilər! İndikator yaşıl olur.", dT: 55, son: [126, 200, 120], basla: [242, 120, 110], muddet: 3, buxar: true } },
    cuo: { ad: "Mis(II) oksid (CuO)", ikon: "⚫", forma: "ovuntu", reng: "#222222",
      seyr: { tenlik: "CuO + H₂SO₄ → CuSO₄ + H₂O", nov: "Mübadilə", mus: "Qara ovuntu tədricən həll olur, məhlul göy rəngə boyanır. Qaz ayrılmır.", dT: 6, son: [70, 140, 220], muddet: 10 },
      qati: { tenlik: "CuO + H₂SO₄(qatı) → CuSO₄ + H₂O", nov: "Mübadilə", mus: "Qızdırılanda qara ovuntu həll olur, məhlul göy-yaşıl rəng alır.", dT: 30, son: [90, 160, 190], muddet: 8, qizdir: true } },
    bacl2: { ad: "Barium xlorid (BaCl₂)", ikon: "🧫", forma: "mehlul", reng: "#f4f6f9",
      seyr: { tenlik: "BaCl₂ + H₂SO₄ → BaSO₄↓ + 2HCl", nov: "Mübadilə (çöküntü)", mus: "Dərhal ağ, süd kimi çöküntü (barium sulfat) əmələ gəlir və dibə çökür. Bu, sulfat ionunun keyfiyyət reaksiyasıdır.", cokme: true, dT: 1, muddet: 5 },
      qati: { tenlik: "BaCl₂ + H₂SO₄ → BaSO₄↓ + 2HCl", nov: "Mübadilə (çöküntü)", mus: "Ağ çöküntü (BaSO₄) yenə əmələ gəlir: qatılıq nəticəni dəyişmir.", cokme: true, dT: 3, muddet: 4 } },
    na2co3: { ad: "Soda (Na₂CO₃)", ikon: "🧂", forma: "ag-ovuntu", reng: "#fafafa",
      seyr: { tenlik: "Na₂CO₃ + H₂SO₄ → Na₂SO₄ + H₂O + CO₂↑", nov: "Mübadilə", mus: "Güclü köpüklənmə (“qaynama”): karbon qazı ayrılır. Ovuntu tez həll olur.", qaz: "CO2", sur: 70, dT: 3, muddet: 3.5 },
      qati: { tenlik: "Na₂CO₃ + H₂SO₄ → Na₂SO₄ + H₂O + CO₂↑", nov: "Mübadilə", mus: "Çox güclü köpüklənmə, karbon qazı ayrılır, məhlul qızır.", qaz: "CO2", sur: 90, dT: 15, muddet: 2.5 } },
    seker: { ad: "Şəkər (C₁₂H₂₂O₁₁)", ikon: "🍬", forma: "kub", reng: "#ffffff",
      seyr: { yox: true, tenlik: "Şəkər seyreltilmiş turşuda sadəcə həll olur", nov: "Fiziki hadisə (həll olma)", mus: "Şəkər kristalları yavaş-yavaş həll olur. Kimyəvi reaksiya getmir. İndi qatı turşunu sına.", hellOl: true, muddet: 8 },
      qati: { tenlik: "C₁₂H₂₂O₁₁ → 12C + 11H₂O (H₂SO₄ suyu çəkir)", nov: "Su çəkmə (kömürləşmə)", mus: "Şəkər saralır, sonra qaralır: stəkandan qara, məsaməli kömür sütunu qalxır, buxar çıxır, kütlə çox qızır.", qaz: "H2O", sur: 10, dT: 75, komur: true, muddet: 7, buxar: true } }
  };
  var SADE_SIRA = ["zn", "mg", "cu", "cuo", "bacl2", "na2co3"];

  var madde = null, qatilik = "seyr";
  var p = 0, aktiv = false, dusme = 0, tokme = 0;
  var T = 20;
  var qabarciq = [], cokme = [], buxar = [];
  var dibLay = 0, komurH = 0;
  var gazGoster = 0;
  var stekan = { x: 70, y: 110, w: 200, h: 250 };
  var seviyye = 180; // maye səthi

  function r() { return madde ? MADDELER[madde][qatilik] : null; }
  function qar(a, b, t) { return Math.round(a + (b - a) * t); }
  function mayeReng() {
    var x = r(), bas = (x && x.basla) || TURSU_RENG;
    if (!x || !x.son) return bas;
    var t = Math.min(1, p * 1.1);
    return [qar(bas[0], x.son[0], t), qar(bas[1], x.son[1], t), qar(bas[2], x.son[2], t)];
  }
  function aktivlik() {
    var x = r(); if (!x || x.yox || !aktiv) return 0;
    var g = x.gecikme || 0;
    if (p < g) return 0.15;
    var q = (p - g) / (1 - g);
    return Math.max(0, Math.min(1, q < 0.15 ? q / 0.15 : (1 - q) / 0.85 + 0.15));
  }

  function setirle(metn, x, y, en, olcu, reng, qalin) {
    ctx.font = (qalin ? "700 " : "500 ") + olcu + "px system-ui, sans-serif";
    var sozler = metn.split(" "), set = "", yy = y;
    sozler.forEach(function (s) {
      var sin = set ? set + " " + s : s;
      if (ctx.measureText(sin).width > en && set) { KIT.yazi(ctx, set, x, yy, olcu, reng, "left", qalin); yy += olcu * 1.35; set = s; }
      else set = sin;
    });
    if (set) KIT.yazi(ctx, set, x, yy, olcu, reng, "left", qalin);
    return yy + olcu * 1.35;
  }

  function bekCiz() {
    var s = stekan, metn = api.reng("metn");
    var c = mayeReng();
    ctx.save();
    ctx.beginPath(); ctx.rect(s.x, s.y, s.w, s.h); ctx.clip();
    ctx.fillStyle = "rgba(" + c[0] + "," + c[1] + "," + c[2] + ",0.85)";
    ctx.fillRect(s.x, seviyye, s.w, s.y + s.h - seviyye);
    // çöküntü bulanıqlığı
    if (cokme.length) { ctx.fillStyle = "rgba(255,255,255," + Math.min(0.45, cokme.length / 300) + ")"; ctx.fillRect(s.x, seviyye, s.w, s.y + s.h - seviyye); }
    ctx.restore();
    // Bərk maddə
    berkCiz();
    // çöküntü hissəcikləri və dib qatı
    ctx.fillStyle = "#ffffff";
    cokme.forEach(function (c2) { ctx.beginPath(); ctx.arc(c2.x, c2.y, 2.2, 0, 7); ctx.fill(); });
    if (dibLay > 0) {
      ctx.fillStyle = "#f7f7f7"; ctx.strokeStyle = "#c9ced6"; ctx.lineWidth = 1;
      ctx.fillRect(s.x + 3, s.y + s.h - dibLay, s.w - 6, dibLay - 3); ctx.strokeRect(s.x + 3, s.y + s.h - dibLay, s.w - 6, dibLay - 3);
    }
    // qabarcıqlar
    qabarciq.forEach(function (b) {
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 7);
      ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.fill();
      ctx.strokeStyle = "rgba(90,110,140,.7)"; ctx.lineWidth = 1; ctx.stroke();
    });
    // kömür sütunu
    if (komurH > 0) {
      var kx = s.x + s.w / 2, alt = s.y + s.h - 10, ust = alt - komurH;
      ctx.fillStyle = "#1d1d1d";
      ctx.beginPath(); ctx.moveTo(kx - 55, alt); ctx.lineTo(kx - 48, ust + 20); ctx.quadraticCurveTo(kx, ust - 18, kx + 48, ust + 20); ctx.lineTo(kx + 55, alt); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#3a3a3a";
      for (var i = 0; i < komurH / 6; i++) { var yy = alt - (i * 37 % komurH), xx = kx - 40 + (i * 53 % 80); ctx.beginPath(); ctx.arc(xx, yy, 3 + (i % 3), 0, 7); ctx.fill(); }
    }
    // buxar
    buxar.forEach(function (b) { ctx.fillStyle = "rgba(200,205,215," + Math.max(0, b.a) + ")"; ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 7); ctx.fill(); });
    // Tökmə (məhlullar üçün sınaq şüşəsindən)
    if (tokme > 0) {
      var m = MADDELER[madde];
      ctx.save(); ctx.translate(s.x + s.w / 2 + 40, s.y - 40); ctx.rotate(-2.2);
      ctx.fillStyle = "rgba(240,244,250,.9)"; ctx.strokeStyle = metn; ctx.lineWidth = 2;
      ctx.fillRect(-12, -10, 24, 80); ctx.strokeRect(-12, -10, 24, 80); ctx.restore();
      ctx.fillStyle = madde === "naoh" ? "rgba(200,225,255,.9)" : "rgba(240,240,240,.9)";
      ctx.fillRect(s.x + s.w / 2 + 10, s.y - 20, 6, seviyye - s.y + 20);
      KIT.yazi(ctx, m.ikon, s.x + s.w / 2 + 70, s.y - 60, 26);
    }
    // stəkan
    ctx.strokeStyle = metn; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(s.x - 8, s.y - 6); ctx.lineTo(s.x, s.y); ctx.lineTo(s.x, s.y + s.h - 12); ctx.quadraticCurveTo(s.x, s.y + s.h, s.x + 12, s.y + s.h);
    ctx.lineTo(s.x + s.w - 12, s.y + s.h); ctx.quadraticCurveTo(s.x + s.w, s.y + s.h, s.x + s.w, s.y + s.h - 12); ctx.lineTo(s.x + s.w, s.y); ctx.stroke();
    KIT.yazi(ctx, "H₂SO₄ (" + (qatilik === "qati" ? "qatı" : "seyreltilmiş") + ")", s.x + s.w / 2, s.y + s.h + 22, 15, metn, "center", true);
    // qızdırıcı
    if (r() && r().qizdir && (aktiv || p > 0)) {
      ctx.fillStyle = "#e8590c";
      for (var f = 0; f < 3; f++) { var fx = s.x + 60 + f * 40; ctx.beginPath(); ctx.moveTo(fx - 10, s.y + s.h + 48); ctx.quadraticCurveTo(fx, s.y + s.h + 26 - Math.random() * 6, fx + 10, s.y + s.h + 48); ctx.fill(); }
    }
    // qaz etiketi
    if (gazGoster > 0 && r() && r().qaz) {
      ctx.globalAlpha = Math.min(1, gazGoster);
      KIT.yazi(ctx, "↑ " + QAZLAR[r().qaz].ad, s.x + s.w / 2, s.y - 22, 15, api.reng("esas"), "center", true);
      ctx.globalAlpha = 1;
    }
  }

  function berkCiz() {
    if (!madde) return;
    var m = MADDELER[madde], x = r(), s = stekan;
    if (m.forma === "mehlul") return;
    var qalan = x.yox && !x.hellOl ? 1 : Math.max(0, 1 - p);
    if (x.komur) qalan = Math.max(0, 1 - p * 3);
    var bx = s.x + s.w / 2, alt = s.y + s.h - 8;
    var y0 = dusme > 0 ? alt - 220 * dusme : alt;
    if (qalan <= 0.02) return;
    ctx.fillStyle = m.reng; ctx.strokeStyle = "#555"; ctx.lineWidth = 1.5;
    if (m.forma === "qranul") {
      [[-30, 0], [0, -4], [28, 0], [-14, -16], [14, -16]].forEach(function (o) { ctx.beginPath(); ctx.arc(bx + o[0], y0 - 10 + o[1], 11 * Math.sqrt(qalan), 0, 7); ctx.fill(); ctx.stroke(); });
    } else if (m.forma === "lent") {
      ctx.save(); ctx.translate(bx, y0 - 30); ctx.rotate(-0.5); ctx.fillRect(-50 * qalan, -5, 100 * qalan, 10); ctx.strokeRect(-50 * qalan, -5, 100 * qalan, 10); ctx.restore();
    } else if (m.forma === "mismar") {
      ctx.save(); ctx.translate(bx, y0 - 14); ctx.rotate(-0.15);
      var en = 6 * (0.6 + 0.4 * qalan);
      ctx.fillRect(-60, -en / 2, 110, en); ctx.strokeRect(-60, -en / 2, 110, en);
      ctx.fillRect(-66, -10, 8, 20); ctx.beginPath(); ctx.moveTo(50, -en / 2); ctx.lineTo(64, 0); ctx.lineTo(50, en / 2); ctx.fill();
      if (x.yox && qatilik === "qati") { ctx.strokeStyle = "#8ec5ff"; ctx.lineWidth = 2; ctx.strokeRect(-62, -en / 2 - 3, 114, en + 6); }
      ctx.restore();
    } else if (m.forma === "folqa") {
      ctx.save(); ctx.translate(bx, y0 - 20);
      ctx.beginPath(); ctx.moveTo(-40 * qalan, 10); ctx.lineTo(-30 * qalan, -14); ctx.lineTo(10 * qalan, -20); ctx.lineTo(40 * qalan, -6); ctx.lineTo(30 * qalan, 12); ctx.closePath(); ctx.fill(); ctx.stroke();
      if (x.yox) { ctx.strokeStyle = "#8ec5ff"; ctx.lineWidth = 2; ctx.stroke(); }
      ctx.restore();
    } else if (m.forma === "naqil") {
      ctx.strokeStyle = m.reng; ctx.lineWidth = 5 * (0.5 + 0.5 * qalan);
      ctx.beginPath();
      for (var i = 0; i <= 40; i++) { var a = i / 40 * Math.PI * 6; var xx = bx - 45 + i * 2.2, yy = y0 - 22 + Math.sin(a) * 14; if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
      ctx.stroke();
    } else if (m.forma === "ovuntu" || m.forma === "ag-ovuntu") {
      ctx.beginPath(); ctx.moveTo(bx - 60 * Math.sqrt(qalan), y0); ctx.quadraticCurveTo(bx, y0 - 50 * qalan, bx + 60 * Math.sqrt(qalan), y0); ctx.closePath(); ctx.fill();
      if (m.forma === "ag-ovuntu") ctx.stroke();
    } else if (m.forma === "kub") {
      var q = Math.sqrt(qalan);
      [[-34, 0], [-6, 0], [22, 0], [-20, -24], [8, -24]].forEach(function (o) {
        var rr = x.komur ? qar(255, 60, Math.min(1, p * 3)) : 255;
        ctx.fillStyle = "rgb(" + rr + "," + (x.komur ? qar(255, 40, Math.min(1, p * 3)) : 255) + "," + (x.komur ? qar(255, 20, Math.min(1, p * 3)) : 255) + ")";
        ctx.fillRect(bx + o[0], y0 - 24 + o[1], 24 * q, 24 * q); ctx.strokeRect(bx + o[0], y0 - 24 + o[1], 24 * q, 24 * q);
      });
    }
  }

  function termometr() {
    var x = 300, y = 120, h = 230, metn = api.reng("metn"), zeif = api.reng("zeif");
    ctx.strokeStyle = metn; ctx.lineWidth = 2;
    KIT.yuvarlaq(ctx, x - 8, y, 16, h, 8); ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y + h + 10, 13, 0, 7); ctx.fillStyle = "#e03131"; ctx.fill(); ctx.stroke();
    var dolu = Math.min(1, (T - 0) / 100);
    ctx.fillStyle = "#e03131"; ctx.fillRect(x - 4, y + h - h * dolu, 8, h * dolu + 4);
    for (var t = 0; t <= 100; t += 20) { var yy = y + h - h * t / 100; ctx.fillStyle = zeif; ctx.fillRect(x + 9, yy, 6, 1.5); KIT.yazi(ctx, String(t), x + 26, yy, 10, zeif); }
    KIT.yazi(ctx, Math.round(T) + " °C", x, y - 14, 14, metn, "center", true);
  }

  function panel() {
    var x = 352, metn = api.reng("metn"), zeif = api.reng("zeif");
    var en = W - x - 14;
    KIT.yuvarlaq(ctx, x - 12, 18, en + 22, H - 36, 16);
    ctx.fillStyle = api.reng("kart"); ctx.fill(); ctx.strokeStyle = api.reng("xett"); ctx.lineWidth = 2; ctx.stroke();
    if (!madde) {
      var y0 = setirle("Maddəni seç və “Turşuya əlavə et” düyməsini bas.", x, 56, en, 16, metn, true);
      setirle("Hər maddə sulfat turşusu ilə fərqli reaksiya verir: qaz, çöküntü, rəng, istilik və ya heç nə.", x, y0 + 8, en, 14, zeif);
      return;
    }
    var m = MADDELER[madde], q = r();
    var y = setirle(m.ikon + " " + m.ad, x, 50, en, 17, metn, true);
    KIT.yazi(ctx, "Tənlik:", x, y + 4, 13, zeif, "left", true);
    y = setirle(q.tenlik, x, y + 26, en, 15, q.yox ? zeif : api.reng("esas"), true);
    KIT.yazi(ctx, "Reaksiyanın növü:", x, y + 6, 13, zeif, "left", true);
    y = setirle(q.nov, x, y + 26, en, 14, metn, true);
    KIT.yazi(ctx, "Müşahidə:", x, y + 6, 13, zeif, "left", true);
    var gor = p >= 0.15 || q.yox ? q.mus : "Reaksiya başlayır… diqqətlə bax.";
    y = setirle(gor, x, y + 26, en, 14, metn);
    if (qatilik === "qati") setirle("⚠️ Qatı turşu dərini yandırır. Yalnız müəllimlə, eynək və əlcəklə!", x, H - 52, en, 12, api.reng("xeta"), true);
  }

  function ciz() {
    k.temizle(api.reng("sim-fon"));
    bekCiz(); termometr(); panel();
  }

  // ---- Fizika (animasiya) ----
  function addim(dt) {
    var x = r(), s = stekan;
    if (dusme > 0) { dusme = Math.max(0, dusme - dt * 2.2); if (dusme === 0 && madde) basla(); }
    if (tokme > 0) { tokme = Math.max(0, tokme - dt); if (tokme === 0 && madde) basla(); }
    if (aktiv && x) {
      p = Math.min(1, p + dt / (x.muddet || 5));
      if (p >= 1) { aktiv = false; bitdi(); }
    }
    var a = aktivlik();
    // istilik
    var hedefT = 20 + (x && !x.yox ? (x.dT || 0) * Math.min(1, p * 1.4) : 0);
    T += (hedefT - T) * Math.min(1, dt * 1.5);
    if (!aktiv && p >= 1) T += (20 - T) * Math.min(1, dt * 0.03);
    // qabarcıqlar
    if (x && x.qaz && a > 0) {
      var n = x.sur * a * dt * (api.sakit() ? 0.5 : 1);
      while (Math.random() < n) {
        n -= 1;
        var menbe = MADDELER[madde].forma === "mehlul" || MADDELER[madde].forma === "ag-ovuntu" ? s.x + 15 + Math.random() * (s.w - 30) : s.x + s.w / 2 + (Math.random() - 0.5) * 90;
        qabarciq.push({ x: menbe, y: s.y + s.h - 16 - Math.random() * 20, r: 2 + Math.random() * (x.qaz === "CO2" ? 5 : 3.5), v: 40 + Math.random() * 60 });
      }
      gazGoster = 2;
    }
    qabarciq.forEach(function (b) { b.y -= b.v * dt; b.x += Math.sin(b.y / 9) * 0.3; });
    qabarciq = qabarciq.filter(function (b) {
      if (b.y < seviyye) { if (Math.random() < 0.3) buxar.push({ x: b.x, y: seviyye - 4, r: 3 + Math.random() * 3, a: 0.35, v: 25 }); return false; }
      return true;
    });
    if (gazGoster > 0 && a === 0) gazGoster -= dt * 0.5;
    // çöküntü
    if (x && x.cokme && aktiv) {
      var c = 90 * dt * (1 - p * 0.6);
      while (Math.random() < c) { c -= 1; cokme.push({ x: s.x + 10 + Math.random() * (s.w - 20), y: seviyye + 10 + Math.random() * 60, v: 12 + Math.random() * 20 }); }
    }
    cokme.forEach(function (c2) { c2.y += c2.v * dt; });
    var dib = s.y + s.h - Math.max(6, dibLay);
    cokme = cokme.filter(function (c2) { if (c2.y >= dib) { dibLay = Math.min(34, dibLay + 0.12); return false; } return true; });
    // kömür sütunu
    if (x && x.komur && aktiv && p > 0.25) komurH = Math.min(260, komurH + dt * 70);
    // buxar
    if (x && (x.buxar || (x.dT || 0) >= 40) && aktiv && Math.random() < dt * 8) buxar.push({ x: s.x + 30 + Math.random() * (s.w - 60), y: (x.komur ? s.y + s.h - komurH : seviyye) - 6, r: 6 + Math.random() * 8, a: 0.45, v: 30 });
    buxar.forEach(function (b) { b.y -= b.v * dt; b.r += dt * 6; b.a -= dt * 0.25; });
    buxar = buxar.filter(function (b) { return b.a > 0; });
  }

  // ---- Hərəkətlər ----
  var olc = api.olcu([["madde", "Maddə"], ["T", "Temperatur"], ["qaz", "Qaz"], ["net", "Nəticə"]]);
  function olcYaz() {
    var x = r();
    olc.madde.textContent = madde ? MADDELER[madde].ikon + " " + MADDELER[madde].ad.split(" (")[0] : "—";
    olc.T.textContent = Math.round(T) + " °C";
    olc.qaz.textContent = x && x.qaz && p > 0 ? QAZLAR[x.qaz].ad.split(" (")[0] : x && p > 0 ? "yoxdur" : "—";
    olc.net.textContent = !x ? "—" : x.yox ? "Reaksiya yoxdur" : x.cokme && p > 0 ? "Çöküntü ↓" : x.komur && p > 0 ? "Kömür" : x.son && p > 0 ? "Rəng dəyişdi" : x.qaz && p > 0 ? "Qaz ↑" : p > 0 ? "Getdi" : "—";
  }

  function yeniStekan() {
    p = 0; aktiv = false; dusme = 0; tokme = 0; T = 20;
    qabarciq = []; cokme = []; buxar = []; dibLay = 0; komurH = 0; gazGoster = 0;
  }
  function elaveEt() {
    if (!madde) { toast("Əvvəlcə maddəni seç."); return; }
    yeniStekan();
    var m = MADDELER[madde];
    if (m.forma === "mehlul") tokme = 1; else dusme = 1;
    api.elan(m.ad + " " + (qatilik === "qati" ? "qatı" : "seyreltilmiş") + " sulfat turşusuna əlavə olunur…");
  }
  function basla() {
    var x = r();
    if (x.yox && !x.hellOl) { p = 1; aktiv = false; bitdi(); return; }
    aktiv = true;
    if (x.cokme) dibLay = 4;
  }
  var cedvel = null, yazilan = {};
  function bitdi() {
    var x = r(), m = MADDELER[madde];
    api.elan(m.ad + ", " + (qatilik === "qati" ? "qatı" : "seyreltilmiş") + " turşu. " + x.tenlik.replace(/₂/g, "2").replace(/₃/g, "3").replace(/₄/g, "4").replace(/₁/g, "1") + ". " + x.mus);
    if (cedvel) {
      var acar = madde + qatilik;
      if (yazilan[acar]) return;
      yazilan[acar] = 1;
      var tr = document.createElement("tr");
      [m.ikon + " " + m.ad.split(" (")[0], qatilik === "qati" ? "qatı" : "seyr.", x.yox ? "Reaksiya yoxdur" : (x.qaz ? QAZLAR[x.qaz].ad.split(" (")[0] + " ↑ " : "") + (x.cokme ? "çöküntü ↓ " : "") + (x.son ? "rəng dəyişir " : "") + (x.komur ? "kömürləşmə " : "") + ((x.dT || 0) >= 25 ? "🔥 qızır" : "")].forEach(function (t) { var td = document.createElement("td"); td.textContent = t; tr.appendChild(td); });
      cedvel.appendChild(tr);
    }
    if (api.sade) api.de(x.yox ? "Reaksiya getmir." : x.cokme ? "Ağ çöküntü əmələ gəldi." : x.qaz ? "Qaz qabarcıqları ayrılır." : "Rəng dəyişdi.");
  }
  function qaziYoxla() {
    var x = r();
    if (!x || p === 0) { toast("Əvvəlcə reaksiyanı başlat."); return; }
    var mesaj = x.qaz ? QAZLAR[x.qaz].yoxla : "Bu reaksiyada qaz ayrılmır, çöp adi qaydada yanır.";
    toast(mesaj); api.elan(mesaj);
  }

  var b = api.blok(api.sade ? "Maddəni seç və turşuya at" : "Təcrübə");
  var sm = null, sq = null;
  if (api.sade) {
    var g = api.dugmeQrup(b);
    SADE_SIRA.forEach(function (id) {
      api.dugme(g, MADDELER[id].ikon + " " + MADDELER[id].ad.split(" (")[0], "boyuk ikinci", function () { madde = id; qatilik = "seyr"; elaveEt(); });
    });
    var ip = document.createElement("p"); ip.style.cssText = "margin:0;color:var(--zeif)";
    ip.textContent = "Bir maddəyə bas: o, seyreltilmiş sulfat turşusuna düşəcək. Nə baş verdiyinə bax.";
    b.appendChild(ip);
  } else {
    sm = api.secim(b, "Maddə", Object.keys(MADDELER).map(function (id) { return [id, MADDELER[id].ikon + " " + MADDELER[id].ad]; }), "zn", function (v) { madde = v; yeniStekan(); api.elan(MADDELER[v].ad + " seçildi. “Turşuya əlavə et” düyməsini bas."); });
    sq = api.secim(b, "Turşunun qatılığı", [["seyr", "Seyreltilmiş H₂SO₄"], ["qati", "Qatı H₂SO₄"]], "seyr", function (v) { qatilik = v; yeniStekan(); api.elan((v === "qati" ? "Qatı" : "Seyreltilmiş") + " turşu seçildi."); });
    madde = "zn";
    var g2 = api.dugmeQrup(b);
    api.dugme(g2, "➕ Turşuya əlavə et", "", elaveEt);
    api.dugme(g2, "🔥 Qazı yoxla (yanan çöp)", "ikinci", qaziYoxla);
    api.dugme(g2, "🫗 Yeni stəkan", "ikinci", function () { yeniStekan(); api.elan("Stəkan təzələndi."); });
    var tb = api.blok("📋 Müşahidələr cədvəli");
    var t = document.createElement("table"); t.className = "sim-cedvel";
    t.innerHTML = "<caption class='gizli'>Apardığın reaksiyalar</caption><thead><tr><th scope='col'>Maddə</th><th scope='col'>Turşu</th><th scope='col'>Nə gördüm?</th></tr></thead>";
    cedvel = document.createElement("tbody"); t.appendChild(cedvel); tb.appendChild(t);
    var qy = document.createElement("p"); qy.style.cssText = "margin:0;font-size:.85rem;color:var(--zeif)";
    qy.textContent = "Qayda: qatı turşunu durulaşdıranda “turşunu suya tök, suyu turşuya yox!”. Bu simulyator real təcrübəni əvəz etmir.";
    tb.appendChild(qy);
  }

  api.dovr(function (dt) { addim(dt); ciz(); olcYaz(); });
  api.elan(api.sade ? "Stəkanda seyreltilmiş sulfat turşusu var. Bir maddə seç." : "Stəkanda sulfat turşusu var. Maddəni və qatılığı seç, sonra “Turşuya əlavə et” düyməsini bas.");

  return { sifirla: function () { yeniStekan(); if (sm) { sm.value = "zn"; madde = "zn"; sq.value = "seyr"; qatilik = "seyr"; } else madde = null; } };
};
