// Bu fayl "Robotu proqramlaşdır" simulyatorudur: əmr blokları (irəli, sola dön, sağa dön, təkrarla) sıraya düzülür və robot 5 səviyyəli şəbəkədə ulduza çatmağa çalışır.
SIM_MODUL.robot = function (api) {
  var W = 640, H = 420;
  var k = api.katan(W, H, "Şəbəkə üzərində robot, divarlar və ulduz");
  var ctx = k.ctx;
  // Səviyyələr: R robot, * ulduz, # divar. y: robotun ilk baxış istiqaməti (0 şərq, 1 cənub, 2 qərb, 3 şimal)
  var SEVIYYELER = [
    { x: [".....", ".....", "R...*", ".....", "....."], y: 0, ad: "Düz yol" },
    { x: [".....*", "......", "......", "......", "......", "R....."], y: 0, ad: "Döngə" },
    { x: ["R.#..", "..#..", "..#..", ".....", "....*"], y: 0, ad: "Divarın arxasında" },
    { x: ["R.....", "####..", "......", ".#####", "......", "#####*"], y: 0, ad: "Labirint" },
    { x: ["R#....", "..#...", "#..#..", ".#..#.", "..#..#", "...#.*"], y: 0, ad: "Pilləkən (təkrarla!)" }
  ];
  var YON = [[1, 0], [0, 1], [-1, 0], [0, -1]];
  var YON_AD = ["şərqə", "cənuba", "qərbə", "şimala"];
  var sev = 0, robot, ulduz, divar, N;
  var proqram = [];            // [{c:"i"|"l"|"r"|"t", n}]
  var icra = null;             // icra vəziyyəti
  var kecilib = JSON.parse(localStorage.getItem("elm_robot_sev") || "0");
  var anim = { x: 0, y: 0, a: 0 }; // hamar animasiya üçün

  function sevYukle(i) {
    sev = i; var L = SEVIYYELER[i]; N = L.x.length; divar = {};
    L.x.forEach(function (row, y) { row.split("").forEach(function (c, x) {
      if (c === "R") robot = { x: x, y: y, d: L.y };
      if (c === "*") ulduz = { x: x, y: y };
      if (c === "#") divar[x + "," + y] = true;
    }); });
    robot.bas = { x: robot.x, y: robot.y, d: robot.d };
    anim = { x: robot.x, y: robot.y, a: robot.d * Math.PI / 2 };
    icra = null;
  }
  function sadeYukle() {
    N = 3; divar = {}; robot = { x: 1, y: 1, d: 0 };
    anim = { x: 1, y: 1, a: 0 };
    yeniUlduz();
  }
  function yeniUlduz() { do { ulduz = { x: Math.floor(Math.random() * 3), y: Math.floor(Math.random() * 3) }; } while (ulduz.x === robot.x && ulduz.y === robot.y); }

  // Proqramı addımlara açır ("təkrarla" bloku özündən əvvəlki hissəni n dəfə təkrarlayır)
  function ac() {
    var addimlar = [], hisse = [];
    proqram.forEach(function (b) {
      if (b.c === "t") { for (var i = 0; i < b.n; i++) addimlar = addimlar.concat(hisse); hisse = []; }
      else hisse.push(b.c);
    });
    return addimlar.concat(hisse);
  }

  function ciz() {
    var metn = api.reng("metn"), zeif = api.reng("zeif");
    k.temizle(api.reng("sim-fon"));
    var olcu = Math.min((W - 40) / N, (H - 40) / N), ox = (W - olcu * N) / 2, oy = (H - olcu * N) / 2;
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
      var px = ox + x * olcu, py = oy + y * olcu;
      KIT.yuvarlaq(ctx, px + 3, py + 3, olcu - 6, olcu - 6, 10);
      ctx.fillStyle = divar[x + "," + y] ? "#5c5f66" : api.reng("kart"); ctx.fill();
      ctx.strokeStyle = api.reng("xett"); ctx.lineWidth = 1.5; ctx.stroke();
      if (divar[x + "," + y]) { ctx.fillStyle = "#3d4047"; for (var b = 0; b < 3; b++) ctx.fillRect(px + 8, py + 10 + b * (olcu - 20) / 3, olcu - 16, 3); }
    }
    // izlər
    if (icra && icra.iz) { ctx.fillStyle = "rgba(31,111,235,.25)"; icra.iz.forEach(function (p) { ctx.beginPath(); ctx.arc(ox + (p[0] + .5) * olcu, oy + (p[1] + .5) * olcu, olcu * .12, 0, 7); ctx.fill(); }); }
    KIT.yazi(ctx, "⭐", ox + (ulduz.x + .5) * olcu, oy + (ulduz.y + .5) * olcu, olcu * .55);
    // robot
    var rx = ox + (anim.x + .5) * olcu, ry = oy + (anim.y + .5) * olcu, s = olcu * .36;
    ctx.save(); ctx.translate(rx, ry); ctx.rotate(anim.a);
    KIT.yuvarlaq(ctx, -s, -s, 2 * s, 2 * s, s * .35); ctx.fillStyle = "#1F6FEB"; ctx.fill();
    ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(s * .35, -s * .38, s * .2, 0, 7); ctx.arc(s * .35, s * .38, s * .2, 0, 7); ctx.fill();
    ctx.fillStyle = "#1b2336"; ctx.beginPath(); ctx.arc(s * .45, -s * .38, s * .09, 0, 7); ctx.arc(s * .45, s * .38, s * .09, 0, 7); ctx.fill();
    ctx.fillStyle = "#ffd43b"; ctx.beginPath(); ctx.moveTo(s * 1.05, 0); ctx.lineTo(s * .7, -s * .22); ctx.lineTo(s * .7, s * .22); ctx.fill();
    ctx.restore();
    if (!api.sade) KIT.yazi(ctx, "Səviyyə " + (sev + 1) + ": " + SEVIYYELER[sev].ad, W / 2, 12, 13, zeif, "center", true);
  }

  function proqramGoster() {
    if (!pl) return;
    pl.textContent = "";
    if (!proqram.length) { var p = document.createElement("p"); p.style.cssText = "margin:0;color:var(--zeif)"; p.textContent = "Proqram boşdur. Aşağıdakı düymələrlə əmr əlavə et."; pl.appendChild(p); }
    proqram.forEach(function (b, i) {
      var t = document.createElement("button"); t.type = "button"; t.className = "chip";
      t.style.setProperty("--fc", b.c === "t" ? "var(--riyaziyyat)" : "var(--informatika)");
      t.textContent = (i + 1) + ". " + ad(b);
      t.setAttribute("aria-label", (i + 1) + "-ci əmr: " + ad(b) + (b.c === "t" ? ". Sayı dəyişmək üçün bas." : ". Silmək üçün bas."));
      t.addEventListener("click", function () {
        if (mesgul()) return;
        if (b.c === "t") { b.n = b.n >= 5 ? 2 : b.n + 1; } else proqram.splice(i, 1);
        proqramGoster();
      });
      pl.appendChild(t);
    });
    var c = ac().length;
    sayEl.textContent = proqram.length + " blok, " + c + " addım";
  }
  function ad(b) { return b.c === "i" ? "⬆ irəli" : b.c === "l" ? "↶ sola dön" : b.c === "r" ? "↷ sağa dön" : "🔁 yuxarıdakıları × " + b.n; }

  function elave(c) {
    if (mesgul()) return;
    if (proqram.length >= 40) { toast("Proqram çox uzundur (ən çox 40 blok)."); return; }
    proqram.push(c === "t" ? { c: "t", n: 2 } : { c: c });
    proqramGoster();
  }

  function iseSal() {
    if (mesgul() || !proqram.length) { if (!proqram.length) toast("Əvvəlcə əmr əlavə et."); return; }
    robot.x = robot.bas.x; robot.y = robot.bas.y; robot.d = robot.bas.d;
    anim = { x: robot.x, y: robot.y, a: robot.d * Math.PI / 2 };
    icra = { addimlar: ac(), i: 0, t: 0, iz: [[robot.x, robot.y]] };
    if (icra.addimlar.length > 200) { icra = null; toast("Proqram çox uzundur."); return; }
    api.elan("Proqram işə düşdü: " + icra.addimlar.length + " addım.");
  }

  function addimAt(c) {
    if (c === "l") robot.d = (robot.d + 3) % 4;
    else if (c === "r") robot.d = (robot.d + 1) % 4;
    else {
      var nx = robot.x + YON[robot.d][0], ny = robot.y + YON[robot.d][1];
      if (nx < 0 || ny < 0 || nx >= N || ny >= N || divar[nx + "," + ny]) return false;
      robot.x = nx; robot.y = ny;
    }
    return true;
  }

  function bitir(ugur, sebeb) {
    var sonIcra = icra; icra = null;
    if (sonIcra) icra = { iz: sonIcra.iz, bitdi: true };
    if (ugur) {
      kecilib = Math.max(kecilib, sev + 1); localStorage.setItem("elm_robot_sev", JSON.stringify(kecilib));
      toast("⭐ Əla! Səviyyə " + (sev + 1) + " keçildi!", "ugur");
      api.elan("Əla! Robot ulduza çatdı. Proqramında " + proqram.length + " blok var." + (sev < 4 ? " Növbəti səviyyəyə keçə bilərsən." : " Bütün səviyyələri keçdin!"));
      if (sevSec) sevSecYenile();
    } else {
      api.elan(sebeb + " Robot (" + (robot.x + 1) + ", " + (robot.y + 1) + ") xanasında, " + YON_AD[robot.d] + " baxır. Proqramı düzəlt və yenidən işə sal.");
      toast(sebeb, "xeta");
    }
  }

  // ---- Sadə rejim: birbaşa ox düymələri ----
  function sadeHereket(d, soz) {
    var nx = robot.x + YON[d][0], ny = robot.y + YON[d][1];
    robot.d = d;
    if (nx < 0 || ny < 0 || nx >= 3 || ny >= 3) { api.de("Ora getmək olmur"); api.elan("Ora getmək olmur, kənardır."); return; }
    robot.x = nx; robot.y = ny;
    api.de(soz);
    if (robot.x === ulduz.x && robot.y === ulduz.y) {
      api.de("Ulduzu tapdın!"); api.elan(soz + ". Əla! Ulduzu tapdın! Yeni ulduz çıxdı."); toast("⭐ Ulduzu tapdın!", "ugur");
      setTimeout(yeniUlduz, 700);
    } else api.elan(soz + ". Robot " + yerAd() + ".");
  }
  function yerAd() {
    var s = ["yuxarıda", "ortada", "aşağıda"][robot.y], q = ["solda", "ortada", "sağda"][robot.x];
    return s === q ? "tam ortadadır" : s + ", " + q + "dır";
  }

  var pl = null, sayEl = null, sevSec = null;
  function sevSecYenile() { Array.prototype.forEach.call(sevSec.options, function (o, i) { o.textContent = (i + 1) + ". " + SEVIYYELER[i].ad + (i < kecilib ? " ✓" : ""); }); }
  function mesgul() { return !!(icra && !icra.bitdi); }
  if (api.sade) {
    sadeYukle();
    var b = api.blok("Robotu hərəkət etdir");
    var qr = document.createElement("div");
    qr.style.cssText = "display:grid;grid-template-columns:repeat(3,72px);grid-template-rows:repeat(2,72px);gap:8px;justify-content:center";
    b.appendChild(qr);
    var yuxari = api.dugme(qr, "⬆", "boyuk", function () { sadeHereket(3, "Yuxarı"); }, "Yuxarı");
    yuxari.style.gridColumn = "2";
    var sol = api.dugme(qr, "⬅", "boyuk", function () { sadeHereket(2, "Sola"); }, "Sola"); sol.style.gridRow = "2"; sol.style.gridColumn = "1";
    var asagi = api.dugme(qr, "⬇", "boyuk", function () { sadeHereket(1, "Aşağı"); }, "Aşağı"); asagi.style.gridRow = "2"; asagi.style.gridColumn = "2";
    var sag = api.dugme(qr, "➡", "boyuk", function () { sadeHereket(0, "Sağa"); }, "Sağa"); sag.style.gridRow = "2"; sag.style.gridColumn = "3";
    var ip = document.createElement("p"); ip.style.cssText = "margin:0;color:var(--zeif);text-align:center";
    ip.textContent = "Klaviaturadakı ox düymələri də işləyir.";
    b.appendChild(ip);
    k.cv.tabIndex = 0;
    k.cv.addEventListener("keydown", function (e) {
      var m = { ArrowUp: [3, "Yuxarı"], ArrowDown: [1, "Aşağı"], ArrowLeft: [2, "Sola"], ArrowRight: [0, "Sağa"] }[e.key];
      if (m) { e.preventDefault(); sadeHereket(m[0], m[1]); }
    });
    api.elan("Robot ortadadır. Ox düymələri ilə ulduza apar.");
  } else {
    sevYukle(0);
    var b1 = api.blok("Əmrlər");
    var q = api.dugmeQrup(b1);
    api.dugme(q, "⬆ İrəli", "", function () { elave("i"); });
    api.dugme(q, "↶ Sola dön", "ikinci", function () { elave("l"); });
    api.dugme(q, "↷ Sağa dön", "ikinci", function () { elave("r"); });
    api.dugme(q, "🔁 Təkrarla", "ikinci", function () { elave("t"); }, "Təkrarla: yuxarıdakı əmrləri bir neçə dəfə təkrarla");
    var q2 = api.dugmeQrup(b1);
    api.dugme(q2, "⌫ Sonuncunu sil", "bos", function () { if (!mesgul()) { proqram.pop(); proqramGoster(); } });
    var b2 = api.blok("Proqram");
    pl = document.createElement("div"); pl.className = "dugme-qrup"; pl.setAttribute("aria-live", "polite");
    sayEl = document.createElement("small"); sayEl.style.color = "var(--zeif)";
    b2.appendChild(pl); b2.appendChild(sayEl);
    var q3 = api.dugmeQrup(b2);
    api.dugme(q3, "▶ İşə sal", "", iseSal);
    api.dugme(q3, "🗑 Təmizlə", "ikinci", function () { if (!mesgul()) { proqram = []; icra = null; sevYukle(sev); proqramGoster(); api.elan("Proqram təmizləndi."); } });
    var ipx = document.createElement("p"); ipx.style.cssText = "margin:0;font-size:.88rem;color:var(--zeif)";
    ipx.textContent = "🔁 bloku özündən əvvəlki əmrləri təkrarlayır. Sayı dəyişmək üçün proqramdakı 🔁 blokuna bas.";
    b2.appendChild(ipx);
    var b3 = api.blok("Səviyyə");
    sevSec = api.secim(b3, "Səviyyəni seç", SEVIYYELER.map(function (L, i) { return [i, (i + 1) + ". " + L.ad]; }), 0, function (v) {
      sevYukle(+v); proqram = []; proqramGoster();
      api.elan("Səviyyə " + (+v + 1) + ": " + SEVIYYELER[+v].ad + ". Robot " + YON_AD[robot.d] + " baxır. Ulduz " + (ulduz.x + 1) + "-ci sütun, " + (ulduz.y + 1) + "-ci sətirdədir.");
    });
    sevSecYenile();
    proqramGoster();
    api.elan("Səviyyə 1. Robot " + YON_AD[robot.d] + " baxır. Ulduza çatmaq üçün proqram qur.");
  }

  api.dovr(function (dt) {
    // hamar hərəkət
    var hedefA = robot.d * Math.PI / 2;
    var fa = Math.atan2(Math.sin(hedefA - anim.a), Math.cos(hedefA - anim.a));
    var s = Math.min(1, dt * 10);
    anim.x += (robot.x - anim.x) * s; anim.y += (robot.y - anim.y) * s; anim.a += fa * s;
    if (icra && !icra.bitdi) {
      icra.t += dt;
      if (icra.t > 0.45) {
        icra.t = 0;
        if (icra.i >= icra.addimlar.length) {
          if (robot.x === ulduz.x && robot.y === ulduz.y) bitir(true); else bitir(false, "Proqram bitdi, amma robot ulduza çatmadı.");
        } else {
          var c = icra.addimlar[icra.i++];
          if (!addimAt(c)) bitir(false, "Robot divara və ya kənara dəydi!");
          else { icra.iz.push([robot.x, robot.y]); if (robot.x === ulduz.x && robot.y === ulduz.y) bitir(true); }
        }
      }
    }
    ciz();
  });

  return {
    sifirla: function () {
      if (api.sade) sadeYukle(); else { proqram = []; sevYukle(sev); proqramGoster(); }
      api.elan("Sıfırlandı.");
    }
  };
};
