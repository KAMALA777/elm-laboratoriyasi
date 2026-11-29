// Bu fayl "Elektrik dövrəsi və Ohm qanunu" simulyatorudur: gərginlik və müqavimət dəyişdikcə cərəyan (I = U / R), lampanın parlaqlığı və elektronların sürəti dəyişir.
SIM_MODUL.ohm = function (api) {
  var W = 640, H = 400;
  var k = api.katan(W, H, "Elektrik dövrəsi: batareya, lampa, rezistor və naqillər");
  var ctx = k.ctx;
  var U = 6, R = 10, bagli = true, batareya = 1;
  var faza = 0; // elektronların yolu boyunca mövqeyi

  // Dövrənin yolu (düzbucaqlı): elektronlar bu xətt üzrə hərəkət edir
  var yol = { x1: 90, y1: 80, x2: 550, y2: 320 };
  var perimetr = 2 * ((yol.x2 - yol.x1) + (yol.y2 - yol.y1));
  function yoldaNoqte(s) {
    var w = yol.x2 - yol.x1, h = yol.y2 - yol.y1;
    s = ((s % perimetr) + perimetr) % perimetr;
    if (s < w) return [yol.x1 + s, yol.y1];
    s -= w; if (s < h) return [yol.x2, yol.y1 + s];
    s -= h; if (s < w) return [yol.x2 - s, yol.y2];
    s -= w; return [yol.x1, yol.y2 - s];
  }

  function cerayan() {
    if (api.sade) return bagli ? (batareya * 1.5) / 5 : 0;
    return U / R;
  }
  function gerginlik() { return api.sade ? batareya * 1.5 : U; }

  // Parlaqlıq 0..1 (güc P = U·I ilə, maksimuma görə)
  function parlaqliq() {
    var P = gerginlik() * cerayan();
    var max = api.sade ? 4.5 * 0.9 : 30;
    return Math.max(0, Math.min(1, Math.sqrt(P / max)));
  }

  function ciz() {
    var metn = api.reng("metn"), zeif = api.reng("zeif"), fon = api.reng("sim-fon");
    k.temizle(fon);
    // izgara (fon naxışı)
    ctx.strokeStyle = api.reng("xett"); ctx.lineWidth = 1; ctx.globalAlpha = .5;
    for (var gx = 0; gx < W; gx += 32) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke(); }
    for (var gy = 0; gy < H; gy += 32) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke(); }
    ctx.globalAlpha = 1;

    var I = cerayan(), p = parlaqliq();
    // Naqillər
    ctx.lineWidth = 8; ctx.lineCap = "round"; ctx.strokeStyle = "#c77d3a";
    ctx.beginPath();
    ctx.moveTo(yol.x1, yol.y1); ctx.lineTo(yol.x2, yol.y1); ctx.lineTo(yol.x2, yol.y2);
    if (bagli) ctx.lineTo(yol.x1, yol.y2);
    else { ctx.lineTo(380, yol.y2); ctx.moveTo(300, yol.y2); ctx.lineTo(yol.x1, yol.y2); }
    ctx.lineTo(yol.x1, yol.y1);
    ctx.stroke();

    // Açar (sadə rejim üçün görünür)
    if (!bagli) {
      ctx.strokeStyle = metn; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(300, yol.y2); ctx.lineTo(372, yol.y2 - 38); ctx.stroke();
      ctx.fillStyle = metn; ctx.beginPath(); ctx.arc(300, yol.y2, 7, 0, 7); ctx.arc(380, yol.y2, 7, 0, 7); ctx.fill();
      KIT.yazi(ctx, "Açar açıqdır", 340, yol.y2 + 34, 15, zeif);
    }

    // Elektronlar (axın istiqaməti: batareyanın mənfi qütbündən)
    if (I > 0 && bagli) {
      ctx.fillStyle = "#3aa0ff";
      var say = 26;
      for (var i = 0; i < say; i++) {
        var q = yoldaNoqte(faza + i * perimetr / say);
        ctx.beginPath(); ctx.arc(q[0], q[1], 4.5, 0, 7); ctx.fill();
      }
    }

    // Batareya(lar) solda
    var by = (yol.y1 + yol.y2) / 2;
    var sayB = api.sade ? batareya : 1;
    for (var b = 0; b < sayB; b++) {
      var bx = yol.x1 - 26, byy = by - (sayB * 56) / 2 + b * 56;
      ctx.fillStyle = fon; ctx.fillRect(bx - 4, byy - 2, 60, 58);
      KIT.yuvarlaq(ctx, bx, byy + 8, 52, 44, 8);
      ctx.fillStyle = "#2b2f3a"; ctx.fill();
      ctx.fillStyle = "#f2c230"; ctx.fillRect(bx, byy + 8, 52, 14);
      ctx.fillStyle = "#9aa3b2"; ctx.fillRect(bx + 18, byy + 2, 16, 6);
      KIT.yazi(ctx, api.sade ? "1,5 V" : KIT.eded(U, 1) + " V", bx + 26, byy + 38, 13, "#fff", "center", true);
    }
    KIT.yazi(ctx, "Batareya", yol.x1 + 4, yol.y2 + 34, 14, zeif);

    // Rezistor aşağıda (normal rejim)
    if (!api.sade) {
      var rx = 380, ry = yol.y2;
      ctx.fillStyle = fon; ctx.fillRect(rx - 4, ry - 22, 128, 44);
      KIT.yuvarlaq(ctx, rx, ry - 18, 120, 36, 10);
      ctx.fillStyle = "#e9d8b4"; ctx.fill(); ctx.strokeStyle = "#8a6d3b"; ctx.lineWidth = 2; ctx.stroke();
      var zolaqlar = ["#7a4b20", "#111", "#d43", "#d4a017"];
      zolaqlar.forEach(function (c, j) { ctx.fillStyle = c; ctx.fillRect(rx + 22 + j * 20, ry - 18, 8, 36); });
      KIT.yazi(ctx, "Rezistor " + R + " Ω", rx + 60, ry + 36, 14, zeif);
    }

    // Lampa yuxarıda
    var lx = (yol.x1 + yol.x2) / 2, ly = yol.y1;
    if (p > 0.02) {
      var g = ctx.createRadialGradient(lx, ly - 30, 5, lx, ly - 30, 60 + 110 * p);
      g.addColorStop(0, "rgba(255, 230, 120," + (0.85 * p) + ")");
      g.addColorStop(1, "rgba(255, 210, 80, 0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(lx, ly - 30, 60 + 110 * p, 0, 7); ctx.fill();
    }
    ctx.fillStyle = fon; ctx.fillRect(lx - 30, ly - 8, 60, 16);
    ctx.beginPath(); ctx.arc(lx, ly - 40, 30, Math.PI * 0.75, Math.PI * 2.25);
    ctx.lineTo(lx + 12, ly - 8); ctx.lineTo(lx - 12, ly - 8); ctx.closePath();
    var r = Math.round(200 + 55 * p), gg = Math.round(200 + 40 * p), bb = Math.round(210 - 150 * p);
    ctx.fillStyle = p > 0.02 ? "rgb(" + r + "," + gg + "," + bb + ")" : "rgba(220,225,235,.9)";
    ctx.fill(); ctx.strokeStyle = metn; ctx.lineWidth = 2; ctx.stroke();
    // lampa teli
    ctx.strokeStyle = p > 0.02 ? "#ff8a00" : "#777"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(lx - 8, ly - 10); ctx.lineTo(lx - 8, ly - 38); ctx.lineTo(lx - 3, ly - 46); ctx.lineTo(lx + 3, ly - 38); ctx.lineTo(lx + 8, ly - 46); ctx.lineTo(lx + 8, ly - 10); ctx.stroke();
    ctx.fillStyle = "#8a8f99"; ctx.fillRect(lx - 14, ly - 9, 28, 16);

    // Göstərici lövhə ortada
    KIT.yuvarlaq(ctx, 200, 150, 240, 110, 16);
    ctx.fillStyle = api.reng("kart"); ctx.fill(); ctx.strokeStyle = api.reng("xett"); ctx.lineWidth = 2; ctx.stroke();
    KIT.yazi(ctx, "I = U / R", 320, 180, 20, zeif, "center", true);
    KIT.yazi(ctx, KIT.eded(I, 2) + " A", 320, 222, 34, api.reng("esas"), "center", true);
  }

  function tesvir() {
    var I = cerayan(), p = parlaqliq();
    var parl = !bagli || I === 0 ? "sönüb" : p < 0.25 ? "zəif yanır" : p < 0.6 ? "orta parlaqlıqda yanır" : "çox parlaq yanır";
    if (api.sade) {
      api.elan(bagli ? "Dövrə bağlıdır. " + batareya + " batareya var. Lampa " + parl + "." : "Dövrə açıqdır. Cərəyan yoxdur. Lampa sönüb.");
    } else {
      api.elan("Gərginlik " + KIT.eded(U, 1) + " volt, müqavimət " + R + " om, cərəyan " + KIT.eded(I, 2) + " amper. Lampa " + parl + ".");
    }
    if (olc) { olc.u.textContent = KIT.eded(gerginlik(), 1) + " V"; olc.r.textContent = api.sade ? "5 Ω" : R + " Ω"; olc.i.textContent = KIT.eded(I, 2) + " A"; }
  }

  var olc = api.olcu([["u", "Gərginlik (U)"], ["r", "Müqavimət (R)"], ["i", "Cərəyan (I)"]]);
  var cedvelGovde = null;

  if (api.sade) {
    var b1 = api.blok("İdarəetmə");
    var acar = api.dugme(b1, "🔌 Dövrəni aç", "boyuk", function () {
      bagli = !bagli; acar.textContent = bagli ? "🔌 Dövrəni aç" : "🔌 Dövrəni bağla"; tesvir();
    });
    var qrup = api.dugmeQrup(b1);
    api.dugme(qrup, "🔋 Batareya əlavə et", "boyuk ikinci", function () {
      if (batareya < 3) { batareya++; tesvir(); } else toast("Ən çox 3 batareya ola bilər.");
    });
    api.dugme(qrup, "➖ Batareyanı götür", "ikinci", function () { if (batareya > 1) { batareya--; tesvir(); } });
  } else {
    var b = api.blok("İdarəetmə");
    var su = api.surgu(b, { ad: "Gərginlik (U)", min: 0, max: 12, step: 0.5, val: U, fmt: function (v) { return KIT.eded(v, 1) + " V"; } }, function (v) { U = v; tesvir(); });
    var sr = api.surgu(b, { ad: "Müqavimət (R)", min: 1, max: 50, step: 1, val: R, vahid: "Ω" }, function (v) { R = v; tesvir(); });
    api.dugme(b, "➕ Ölçməni cədvələ əlavə et", "", function () {
      if (cedvelGovde.children.length >= 8) cedvelGovde.removeChild(cedvelGovde.firstChild);
      var tr = document.createElement("tr");
      [KIT.eded(U, 1), R, KIT.eded(U / R, 2)].forEach(function (x) { var td = document.createElement("td"); td.textContent = x; tr.appendChild(td); });
      cedvelGovde.appendChild(tr);
      toast("Ölçmə cədvələ əlavə olundu.");
    });
    var b2 = api.blok("Ölçmə cədvəli");
    var t = document.createElement("table"); t.className = "sim-cedvel";
    t.innerHTML = "<caption class='gizli'>Ölçmələr</caption><thead><tr><th scope='col'>U (V)</th><th scope='col'>R (Ω)</th><th scope='col'>I (A)</th></tr></thead><tbody></tbody>";
    cedvelGovde = t.querySelector("tbody");
    b2.appendChild(t);
    api._su = su; api._sr = sr;
  }

  api.dovr(function (dt) {
    if (bagli) faza -= dt * Math.min(cerayan(), 6) * 40; // cərəyan böyükdürsə, elektronlar sürətli
    ciz();
  });
  tesvir();

  return {
    sifirla: function () {
      U = 6; R = 10; bagli = true; batareya = 1;
      if (api._su) { api._su.qoy(U); api._sr.qoy(R); }
      if (cedvelGovde) cedvelGovde.textContent = "";
      if (acar) acar.textContent = "🔌 Dövrəni aç";
      tesvir();
    }
  };
};
