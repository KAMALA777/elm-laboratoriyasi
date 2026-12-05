// Bu fayl "QİÇS: HİV necə keçir, necə keçmir?" simulyatorudur: şagird gündəlik vəziyyətləri iki qutuya ayırır:
// "Keçmir" və "Keçə bilər". Hər cavabdan sonra izah və qorunma yolu göstərilir. Məqsəd: düzgün bilik və ayrı-seçkiliyə qarşı münasibət.
SIM_MODUL.qicsyol = function (api) {
  var W = 640, H = 420;
  var k = api.katan(W, H, "Yuxarıda vəziyyət kartı, aşağıda iki qutu: HİV keçmir və HİV keçə bilər");
  var ctx = k.ctx;

  // r: true = HİV keçə bilər (risk var), false = keçmir. q: qorunma yolu. sade: sadə rejimdə də göstərilir
  var VEZIYYETLER = [
    { i: "🤝", t: "Əl sıxmaq", r: false, iz: "Dəri ilə toxunma HİV-i ötürmür.", sade: true },
    { i: "🤗", t: "Qucaqlaşmaq", r: false, iz: "Qucaqlaşmaq tamamilə təhlükəsizdir.", sade: true },
    { i: "🍽️", t: "Eyni boşqabdan yemək, eyni stəkandan içmək", r: false, iz: "HİV qida, su və qab vasitəsilə keçmir.", sade: true },
    { i: "🦟", t: "Ağcaqanad dişləməsi", r: false, iz: "HİV həşəratın bədənində yaşaya bilmir, ağcaqanad onu ötürmür.", sade: true },
    { i: "🏊", t: "Eyni hovuzda üzmək", r: false, iz: "Su və hovuz HİV-i ötürmür.", sade: true },
    { i: "🚻", t: "Ortaq tualetdən istifadə", r: false, iz: "Tualet oturacağı, qapı dəstəyi HİV-i ötürmür." },
    { i: "🤧", t: "Asqırma və öskürək", r: false, iz: "HİV hava ilə keçmir (qripdən fərqli olaraq).", sade: true },
    { i: "📚", t: "Eyni partada oturmaq, birlikdə oynamaq", r: false, iz: "Gündəlik təmas təhlükəsizdir. HİV-lə yaşayan uşaq hamı ilə birlikdə oxuya bilər.", sade: true },
    { i: "😢", t: "Göz yaşı və tər", r: false, iz: "Göz yaşında, tərdə və tüpürcəkdə virus yoluxma üçün kifayət deyil." },
    { i: "💉", t: "Başqasının işlətdiyi iynədən istifadə", r: true, iz: "İynədə qan qalır, HİV qan vasitəsilə keçir.", q: "Həmişə yeni, birdəfəlik iynə.", sade: true },
    { i: "🩸", t: "Yoxlanmamış qan köçürmə", r: true, iz: "Yoluxmuş qan birbaşa qana düşür.", q: "Xəstəxanalarda qan mütləq yoxlanılır." },
    { i: "🪒", t: "Başqasının ülgücündən istifadə", r: true, iz: "Ülgüc dərini kəsə bilər, üzərində qan qala bilər.", q: "Ülgüc, diş fırçası şəxsi olmalıdır.", sade: true },
    { i: "🖋️", t: "Steril olmayan alətlə döymə (tatu) və ya qulaq deşmək", r: true, iz: "Alət qanla təmasdadır.", q: "Yalnız steril və ya birdəfəlik alət." },
    { i: "🤱", t: "Müalicə almayan HİV-li anadan körpəyə", r: true, iz: "Hamiləlik, doğuş və ana südü zamanı keçə bilər.", q: "Ana müalicə (ART) alsa, risk 1%-dən aşağı düşür." },
    { i: "💅", t: "Steril olmayan manikür alətləri", r: true, iz: "Kəsik olarsa, alətdəki qan keçə bilər.", q: "Alətlər hər müştəridən sonra sterilizasiya olunmalıdır." },
    { i: "❤️", t: "Qorunmasız cinsi əlaqə", r: true, iz: "HİV-in əsas yoluxma yollarından biridir.", q: "Qoruyucu vasitə və müntəzəm test." }
  ];

  var sira = [], n = 0, cavab = null, dogru = 0;
  var qutuKecmir = [], qutuKecer = [];
  var animasiya = null; // { i, x, y, hx, hy, t }

  function qarisdir(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function yeni() {
    sira = qarisdir(VEZIYYETLER.filter(function (v) { return !api.sade || v.sade; }));
    n = 0; cavab = null; dogru = 0; qutuKecmir = []; qutuKecer = []; animasiya = null;
    goster();
  }
  function cari() { return sira[n]; }

  function setirle(metn, x, y, en, olcu, reng, qalin, duzum) {
    ctx.font = (qalin ? "700 " : "500 ") + olcu + "px system-ui, sans-serif";
    var sozler = metn.split(" "), setirler = [], set = "";
    sozler.forEach(function (s) { var sin = set ? set + " " + s : s; if (ctx.measureText(sin).width > en && set) { setirler.push(set); set = s; } else set = sin; });
    if (set) setirler.push(set);
    setirler.forEach(function (s, i) { KIT.yazi(ctx, s, x, y + i * olcu * 1.3, olcu, reng, duzum || "center", qalin); });
    return y + setirler.length * olcu * 1.3;
  }

  function qutu(x, ad, rengi, ikonlar) {
    var y = 300, w = 280, h = 104;
    KIT.yuvarlaq(ctx, x, y, w, h, 16);
    ctx.fillStyle = api.reng("kart"); ctx.fill(); ctx.strokeStyle = rengi; ctx.lineWidth = 3; ctx.stroke();
    KIT.yazi(ctx, ad, x + w / 2, y + 18, 15, rengi, "center", true);
    ikonlar.forEach(function (ik, j) { KIT.yazi(ctx, ik, x + 24 + (j % 9) * 29, y + 50 + Math.floor(j / 9) * 32, 22); });
  }

  function ciz() {
    var metn = api.reng("metn"), zeif = api.reng("zeif");
    var yasil = "#2B8A3E", qirmizi = "#C92A2A";
    k.temizle(api.reng("sim-fon"));
    KIT.yazi(ctx, "Vəziyyət " + Math.min(n + 1, sira.length) + " / " + sira.length + "   ·   Düz: " + dogru, W / 2, 20, 14, zeif, "center", true);
    var v = cari();
    // kart
    KIT.yuvarlaq(ctx, 70, 36, 500, 250, 20);
    ctx.fillStyle = api.reng("kart"); ctx.fill();
    ctx.strokeStyle = cavab == null ? api.reng("xett") : cavab === v.r ? yasil : qirmizi; ctx.lineWidth = 3; ctx.stroke();
    if (!v) {
      KIT.yazi(ctx, "🎉", W / 2, 100, 54);
      KIT.yazi(ctx, "Bitdi! " + dogru + " / " + sira.length + " düz cavab", W / 2, 160, 22, metn, "center", true);
      setirle("Yadda saxla: HİV yalnız qan, qorunmasız cinsi əlaqə və anadan körpəyə keçir. Gündəlik təmas təhlükəsizdir.", W / 2, 200, 440, 15, zeif);
    } else {
      KIT.yazi(ctx, v.i, W / 2, 86, 56);
      var y = setirle(v.t, W / 2, 140, 440, 20, metn, true);
      if (cavab == null) {
        setirle("HİV bu yolla keçə bilərmi? Aşağıdakı düymələrdən birini seç.", W / 2, y + 14, 440, 14, zeif);
      } else {
        var duz = cavab === v.r;
        KIT.yazi(ctx, (duz ? "✔ Düzdür! " : "✘ Səhv. ") + (v.r ? "Keçə bilər." : "Keçmir."), W / 2, y + 12, 17, duz ? yasil : qirmizi, "center", true);
        var y2 = setirle(v.iz, W / 2, y + 40, 440, 14, metn);
        if (v.q) setirle("🛡️ Qorunma: " + v.q, W / 2, y2 + 4, 440, 14, api.reng("esas"), true);
      }
    }
    qutu(24, "✅ HİV keçmir", yasil, qutuKecmir);
    qutu(336, "⚠️ HİV keçə bilər", qirmizi, qutuKecer);
    if (animasiya) {
      var t = Math.min(1, animasiya.t);
      var e = 1 - Math.pow(1 - t, 3);
      KIT.yazi(ctx, animasiya.i, animasiya.x + (animasiya.hx - animasiya.x) * e, animasiya.y + (animasiya.hy - animasiya.y) * e, 56 - 34 * e);
    }
  }

  function cavabla(r) {
    var v = cari();
    if (!v || cavab != null) return;
    cavab = r;
    var duz = r === v.r;
    if (duz) dogru++;
    var hedef = v.r ? qutuKecer : qutuKecmir;
    animasiya = { i: v.i, x: W / 2, y: 86, hx: (v.r ? 336 : 24) + 24 + (hedef.length % 9) * 29, hy: 350 + Math.floor(hedef.length / 9) * 32, t: api.sakit() ? 1 : 0, hedef: hedef };
    var m = (duz ? "Düzdür. " : "Səhv. ") + v.t + ": HİV " + (v.r ? "keçə bilər. " : "keçmir. ") + v.iz + (v.q ? " Qorunma: " + v.q : "");
    api.elan(m);
    if (api.sade) api.de((duz ? "Düzdür. " : "Səhv. ") + (v.r ? "Keçə bilər." : "Keçmir."));
    dugmeler();
  }
  function novbeti() {
    if (cavab == null) return;
    n++; cavab = null; goster();
  }
  function goster() {
    var v = cari();
    api.elan(v ? "Vəziyyət: " + v.t + ". HİV bu yolla keçə bilərmi?" : "Bitdi. " + dogru + " / " + sira.length + " düz cavab.");
    dugmeler();
  }

  var b = api.blok(api.sade ? "Seç" : "HİV keçə bilərmi?");
  var g = api.dugmeQrup(b);
  var bYox = api.dugme(g, "✅ Keçmir", "boyuk ikinci", function () { cavabla(false); });
  var bVar = api.dugme(g, "⚠️ Keçə bilər", "boyuk ikinci", function () { cavabla(true); });
  var g2 = api.dugmeQrup(b);
  var bNov = api.dugme(g2, "Növbəti →", "", novbeti);
  var bYeni = api.dugme(g2, "🔁 Yenidən başla", "ikinci", yeni);
  function dugmeler() {
    var v = cari();
    bYox.disabled = bVar.disabled = !v || cavab != null;
    bNov.disabled = !v || cavab == null;
  }
  if (!api.sade) {
    var bil = api.blok("📌 Bilmək vacibdir");
    var ul = document.createElement("ul"); ul.style.margin = "0";
    [
      "HİV yalnız 3 yolla keçir: qan, qorunmasız cinsi əlaqə, anadan körpəyə.",
      "HİV-i görünüşə görə tanımaq olmaz. Yalnız test göstərir. Test anonim və pulsuzdur.",
      "Müalicə (ART) alan insan uzun və sağlam yaşayır, virusu başqasına ötürmür.",
      "HİV-lə yaşayan insanlara ayrı-seçkilik etmək olmaz: bu, həm qanunla, həm insanlıqla bağlıdır."
    ].forEach(function (t) { var li = document.createElement("li"); li.textContent = t; li.setAttribute("data-oxu", ""); ul.appendChild(li); });
    bil.appendChild(ul);
  }

  api.dovr(function (dt) {
    if (animasiya) {
      animasiya.t += dt * 1.6;
      if (animasiya.t >= 1) { animasiya.hedef.push(animasiya.i); animasiya = null; }
    }
    ciz();
  });
  yeni();

  return { sifirla: yeni };
};
