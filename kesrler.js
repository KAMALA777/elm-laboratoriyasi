// Bu fayl "Kəsrlər laboratoriyası" simulyatorudur: fiqurlar bərabər hissələrə bölünür, hissələr rənglənir və iki kəsr müqayisə olunur (>, <, =).
SIM_MODUL.kesrler = function (api) {
  var W = 640, H = 360;
  var k = api.katan(W, H, "İki fiqur hissələrə bölünüb, rənglənmiş hissələr kəsri göstərir");
  var ctx = k.ctx;
  var A = { s: 1, m: 2, dolu: [] }, B = { s: 2, m: 4, dolu: [] };
  var fiqur = "dairə";
  var pizza = { m: 4, dolu: [] }; // sadə rejim
  var ADLAR = { 1: "bütöv", 2: "yarısı", 3: "üçdə biri", 4: "dörddə biri", 5: "beşdə biri", 6: "altıda biri", 8: "səkkizdə biri" };

  // Rənglənmiş hissələri surətə görə doldurur (ilk s hissə)
  function doldur(kesr) { kesr.dolu = []; for (var i = 0; i < kesr.m; i++) kesr.dolu.push(i < kesr.s); }
  doldur(A); doldur(B); doldurPizza(1);
  function doldurPizza(n) { pizza.dolu = []; for (var i = 0; i < pizza.m; i++) pizza.dolu.push(i < n); }
  function say(kesr) { return kesr.dolu.filter(Boolean).length; }

  function dairəÇiz(cx, cy, r, kesr, rengi, pizzami) {
    var n = kesr.m;
    for (var i = 0; i < n; i++) {
      var a0 = -Math.PI / 2 + i * 2 * Math.PI / n, a1 = a0 + 2 * Math.PI / n;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, a0, a1); ctx.closePath();
      ctx.fillStyle = kesr.dolu[i] ? rengi : (pizzami ? "#f6e3b4" : api.reng("kart"));
      ctx.fill(); ctx.strokeStyle = api.reng("metn"); ctx.lineWidth = 2.5; ctx.stroke();
      if (pizzami && kesr.dolu[i]) { // pepperoni
        var am = (a0 + a1) / 2;
        ctx.fillStyle = "#b02a2a";
        [[.55, 0], [.75, .15], [.35, -.1]].forEach(function (p) { ctx.beginPath(); ctx.arc(cx + Math.cos(am + p[1]) * r * p[0], cy + Math.sin(am + p[1]) * r * p[0], r * .07, 0, 7); ctx.fill(); });
      }
    }
    if (pizzami) { ctx.strokeStyle = "#d9a441"; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(cx, cy, r + 4, 0, 7); ctx.stroke(); }
  }
  function duzbucaqÇiz(x, y, w, h, kesr, rengi) {
    var n = kesr.m;
    for (var i = 0; i < n; i++) {
      ctx.fillStyle = kesr.dolu[i] ? rengi : api.reng("kart");
      ctx.fillRect(x + i * w / n, y, w / n, h);
      ctx.strokeStyle = api.reng("metn"); ctx.lineWidth = 2.5; ctx.strokeRect(x + i * w / n, y, w / n, h);
    }
  }
  function kesrYaz(x, y, s, m, rengi) {
    KIT.yazi(ctx, String(s), x, y - 22, 30, rengi, "center", true);
    ctx.fillStyle = rengi; ctx.fillRect(x - 22, y - 2, 44, 3);
    KIT.yazi(ctx, String(m), x, y + 22, 30, rengi, "center", true);
  }
  function isare() { var a = say(A) / A.m, b = say(B) / B.m; return Math.abs(a - b) < 1e-9 ? "=" : a > b ? ">" : "<"; }

  // Hansı hissəyə toxunulduğunu tapır
  function hisseTap(n, cx, cy, r, kesr, duz) {
    if (duz) {
      if (n.x < duz.x || n.x > duz.x + duz.w || n.y < duz.y || n.y > duz.y + duz.h) return -1;
      return Math.min(kesr.m - 1, Math.floor((n.x - duz.x) / (duz.w / kesr.m)));
    }
    var dx = n.x - cx, dy = n.y - cy;
    if (dx * dx + dy * dy > r * r) return -1;
    var u = Math.atan2(dy, dx) + Math.PI / 2; if (u < 0) u += 2 * Math.PI;
    return Math.floor(u / (2 * Math.PI / kesr.m)) % kesr.m;
  }

  var YER = { a: { cx: 160, cy: 150, r: 110, duz: { x: 40, y: 90, w: 240, h: 110 } }, b: { cx: 480, cy: 150, r: 110, duz: { x: 360, y: 90, w: 240, h: 110 } } };

  function ciz() {
    k.temizle(api.reng("sim-fon"));
    var metn = api.reng("metn"), zeif = api.reng("zeif");
    if (api.sade) {
      dairəÇiz(220, 180, 140, pizza, "#f4a340", true);
      var n = say(pizza);
      KIT.yazi(ctx, pizza.m + " hissədən " + n + "-i", 500, 130, 24, metn, "center", true);
      kesrYaz(500, 205, n, pizza.m, api.reng("riyaziyyat"));
      if (n === 1) KIT.yazi(ctx, "“" + (ADLAR[pizza.m] || "") + "”", 500, 280, 24, api.reng("esas"), "center", true);
      else if (n === pizza.m) KIT.yazi(ctx, "“bütöv pizza”", 500, 280, 24, api.reng("esas"), "center", true);
      return;
    }
    var ra = api.reng("riyaziyyat"), rb = "#0B9E8F";
    if (fiqur === "dairə") { dairəÇiz(YER.a.cx, YER.a.cy, YER.a.r, A, ra); dairəÇiz(YER.b.cx, YER.b.cy, YER.b.r, B, rb); }
    else { var d1 = YER.a.duz, d2 = YER.b.duz; duzbucaqÇiz(d1.x, d1.y, d1.w, d1.h, A, ra); duzbucaqÇiz(d2.x, d2.y, d2.w, d2.h, B, rb); }
    kesrYaz(160, 318, say(A), A.m, ra);
    kesrYaz(480, 318, say(B), B.m, rb);
    KIT.yuvarlaq(ctx, 290, 280, 60, 60, 14); ctx.fillStyle = api.reng("kart"); ctx.fill(); ctx.strokeStyle = api.reng("xett"); ctx.lineWidth = 2; ctx.stroke();
    KIT.yazi(ctx, isare(), 320, 312, 40, metn, "center", true);
    KIT.yazi(ctx, "Hissəyə toxun: rənglə və ya sil", 320, 18, 13, zeif);
  }

  function tesvir() {
    if (api.sade) {
      var n = say(pizza);
      api.elan("Pizza " + pizza.m + " bərabər hissəyə bölünüb. " + n + " hissə rənglənib: " + n + "/" + pizza.m + (n === 1 && ADLAR[pizza.m] ? ", yəni " + ADLAR[pizza.m] + "." : "."));
      if (olc) { olc.k.textContent = n + "/" + pizza.m; olc.o.textContent = n === 1 ? (ADLAR[pizza.m] || "—") : n + " hissə"; }
      return;
    }
    var sa = say(A), sb = say(B), i = isare();
    var ka = sa + "/" + A.m, kb = sb + "/" + B.m;
    var netice = i === "=" ? ka + " və " + kb + " bərabərdir." : "Birinci kəsr ikincidən " + (i === ">" ? "böyükdür." : "kiçikdir.");
    api.elan("Birinci kəsr " + ka + ", ikinci kəsr " + kb + ". " + netice);
    if (olc) {
      olc.a.textContent = sa + "/" + A.m + " ≈ " + KIT.eded(sa / A.m, 2);
      olc.b.textContent = sb + "/" + B.m + " ≈ " + KIT.eded(sb / B.m, 2);
      olc.n.textContent = sa + "/" + A.m + " " + i + " " + sb + "/" + B.m;
    }
  }

  var olc;
  k.cv.addEventListener("pointerdown", function (e) {
    var n = k.noqte(e);
    if (api.sade) {
      var i0 = hisseTap(n, 220, 180, 140, pizza);
      if (i0 >= 0) { pizza.dolu[i0] = !pizza.dolu[i0]; tesvir(); }
      return;
    }
    ["a", "b"].forEach(function (x) {
      var kesr = x === "a" ? A : B, y = YER[x];
      var i = hisseTap(n, y.cx, y.cy, y.r, kesr, fiqur === "dairə" ? null : y.duz);
      if (i >= 0) { kesr.dolu[i] = !kesr.dolu[i]; kesr.s = say(kesr); (x === "a" ? sAs : sBs).qoy(kesr.s); tesvir(); }
    });
  });

  var sAm, sAs, sBm, sBs;
  if (api.sade) {
    olc = api.olcu([["k", "Kəsr"], ["o", "Adı"]]);
    var b = api.blok("Pizzanı böl");
    var q = api.dugmeQrup(b);
    [2, 3, 4].forEach(function (m) {
      api.dugme(q, m + " hissə", "boyuk ikinci", function () { pizza.m = m; doldurPizza(1); tesvir(); });
    });
    var q2 = api.dugmeQrup(b);
    api.dugme(q2, "➕ Bir hissə rənglə", "", function () { var i = pizza.dolu.indexOf(false); if (i >= 0) { pizza.dolu[i] = true; tesvir(); } });
    api.dugme(q2, "➖ Bir hissəni sil", "ikinci", function () { var i = pizza.dolu.lastIndexOf(true); if (i >= 0) { pizza.dolu[i] = false; tesvir(); } });
  } else {
    olc = api.olcu([["a", "Birinci kəsr"], ["b", "İkinci kəsr"], ["n", "Müqayisə"]]);
    var b1 = api.blok("Birinci kəsr (bənövşəyi)");
    sAm = api.surgu(b1, { ad: "1-ci kəsrin məxrəci: neçə hissə", min: 1, max: 12, val: A.m }, function (v) { A.m = v; A.s = Math.min(A.s, v); sAs.max = v; sAs.qoy(A.s); doldur(A); tesvir(); });
    sAs = api.surgu(b1, { ad: "1-ci kəsrin surəti: neçə hissə rənglənib", min: 0, max: A.m, val: A.s }, function (v) { A.s = v; doldur(A); tesvir(); });
    var b2 = api.blok("İkinci kəsr (yaşıl)");
    sBm = api.surgu(b2, { ad: "2-ci kəsrin məxrəci: neçə hissə", min: 1, max: 12, val: B.m }, function (v) { B.m = v; B.s = Math.min(B.s, v); sBs.max = v; sBs.qoy(B.s); doldur(B); tesvir(); });
    sBs = api.surgu(b2, { ad: "2-ci kəsrin surəti: neçə hissə rənglənib", min: 0, max: B.m, val: B.s }, function (v) { B.s = v; doldur(B); tesvir(); });
    var b3 = api.blok("Fiqur");
    var q3 = api.dugmeQrup(b3);
    var d1 = api.dugme(q3, "◯ Dairə", "ikinci", function () { fiqur = "dairə"; d1.setAttribute("aria-pressed", "true"); d2.setAttribute("aria-pressed", "false"); });
    var d2 = api.dugme(q3, "▭ Düzbucaqlı", "ikinci", function () { fiqur = "duz"; d2.setAttribute("aria-pressed", "true"); d1.setAttribute("aria-pressed", "false"); });
    d1.setAttribute("aria-pressed", "true"); d2.setAttribute("aria-pressed", "false");
  }

  api.dovr(ciz);
  tesvir();

  return {
    sifirla: function () {
      A = { s: 1, m: 2, dolu: [] }; B = { s: 2, m: 4, dolu: [] }; doldur(A); doldur(B);
      pizza.m = 4; doldurPizza(1);
      if (sAm) { sAm.qoy(2); sAs.max = 2; sAs.qoy(1); sBm.qoy(4); sBs.max = 4; sBs.qoy(2); }
      tesvir();
    }
  };
};
