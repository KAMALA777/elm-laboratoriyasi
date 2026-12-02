// Bu fayl autizm spektrində olan uşaqlar üçün xüsusi simulyatorların məzmununu saxlayır: addımlar, sözlər və sakit şəkillər (SVG).
// Hər simulyator: id, ad, ikon, fenn, qisa izah, baslangic (ilk vəziyyətin sözü), addimlar (düymə + nəticə sözü), son (əsas fikir), sehne(i): i-ci addımın şəkli.
// Şəkillərdə yanıb-sönmə, qəfil hərəkət və parlaq rəng yoxdur. Mətnlər qısa və eyni quruluşdadır.
(function () {
  function svg(fon, ic) {
    return '<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<rect width="400" height="260" rx="18" fill="' + fon + '"/>' + ic + '</svg>';
  }

  // ---- 1. Toxumdan çiçəyə ----
  function bitki(i) {
    var s = "";
    if (i >= 3) s += '<circle cx="340" cy="52" r="30" fill="#FFD66B"/><circle cx="340" cy="52" r="42" fill="#FFD66B" opacity=".25"/>';
    if (i === 2) s += '<path d="M170 120q6 12 0 16q-6-4 0-16zM200 104q6 12 0 16q-6-4 0-16zM230 120q6 12 0 16q-6-4 0-16z" fill="#7FB8E6"/>';
    if (i === 4) s += '<path d="M200 192V158" stroke="#3E8E41" stroke-width="6" stroke-linecap="round"/><ellipse cx="186" cy="160" rx="14" ry="7" fill="#6DBB6F" transform="rotate(-25 186 160)"/><ellipse cx="214" cy="156" rx="14" ry="7" fill="#6DBB6F" transform="rotate(25 214 156)"/>';
    if (i >= 5) s += '<path d="M200 192V104" stroke="#3E8E41" stroke-width="7" stroke-linecap="round"/><ellipse cx="180" cy="160" rx="20" ry="9" fill="#6DBB6F" transform="rotate(-25 180 160)"/><ellipse cx="220" cy="140" rx="20" ry="9" fill="#6DBB6F" transform="rotate(25 220 140)"/>' +
      '<g fill="#F4A7B9"><circle cx="200" cy="80" r="13"/><circle cx="222" cy="94" r="13"/><circle cx="214" cy="118" r="13"/><circle cx="186" cy="118" r="13"/><circle cx="178" cy="94" r="13"/></g><circle cx="200" cy="100" r="11" fill="#FFD66B"/>';
    s += '<path d="M140 196h120l-14 54h-92z" fill="#C98B5E"/><rect x="132" y="186" width="136" height="16" rx="6" fill="#B5774B"/>';
    s += '<ellipse cx="200" cy="190" rx="62" ry="7" fill="' + (i >= 2 ? "#5A3B26" : "#8A6142") + '"/>';
    if (i >= 1 && i <= 3) s += '<ellipse cx="200" cy="190" rx="8" ry="5" fill="#E8C48A" stroke="#7A5230" stroke-width="2"/>';
    return svg("#EAF4FB", s);
  }

  // ---- 2. Lampanı yandır ----
  function lampa(i) {
    var yanir = i === 3, bagli = i === 3;
    var s = '';
    // geri qayıdan naqil (həmişə var): lampadan batareyanın mənfi qütbünə
    s += '<path d="M312 142H370V236H16V170H30" fill="none" stroke="#5C6B80" stroke-width="5" stroke-linejoin="round"/>';
    if (i >= 1) s += '<path d="M100 170H150V210H176" fill="none" stroke="#D9822B" stroke-width="5" stroke-linejoin="round"/>';
    if (i >= 2) s += '<path d="M224 210H300V152" fill="none" stroke="#D9822B" stroke-width="5" stroke-linejoin="round"/>';
    // batareya
    s += '<rect x="30" y="150" width="70" height="40" rx="6" fill="#6C8EBF"/><rect x="100" y="162" width="7" height="16" rx="2" fill="#6C8EBF"/>' +
      '<text x="88" y="176" font-size="18" font-weight="700" fill="#fff" text-anchor="middle">+</text><text x="42" y="176" font-size="18" font-weight="700" fill="#fff" text-anchor="middle">−</text>';
    // açar
    s += '<circle cx="176" cy="210" r="7" fill="#5C6B80"/><circle cx="224" cy="210" r="7" fill="#5C6B80"/>' +
      (bagli ? '<path d="M176 210L224 210" stroke="#2F3B4C" stroke-width="7" stroke-linecap="round"/>' : '<path d="M176 210L214 178" stroke="#2F3B4C" stroke-width="7" stroke-linecap="round"/>');
    // lampa
    if (yanir) s += '<circle cx="300" cy="104" r="50" fill="#FFF3B0" opacity=".7"/>';
    s += '<circle cx="300" cy="104" r="28" fill="' + (yanir ? "#FFE36E" : "#ECEFF3") + '" stroke="#8A94A6" stroke-width="3"/>' +
      '<path d="M290 112q10-16 20 0" fill="none" stroke="' + (yanir ? "#D9822B" : "#A6AEBB") + '" stroke-width="3"/><rect x="288" y="130" width="24" height="22" rx="4" fill="#A6AEBB"/>';
    return svg("#F3F6FA", s);
  }

  // ---- 3. Su: buz, maye, buxar ----
  function su(i) {
    var s = '';
    if (i === 4) s += '<g fill="#9CC9E8" font-size="26"><text x="60" y="80">❄</text><text x="320" y="90">❄</text><text x="80" y="200">❄</text><text x="310" y="210">❄</text></g>';
    if (i === 1 || i === 2) s += '<path d="M180 252q20-34 20-22q0-12 20 22z" fill="#F2A65A"/><rect x="150" y="236" width="100" height="8" rx="4" fill="#8A94A6"/>';
    if (i === 2) s += '<g fill="none" stroke="#B8C4D0" stroke-width="5" stroke-linecap="round"><path d="M170 96q10-14 0-28q-10-14 0-28"/><path d="M200 90q10-14 0-28q-10-14 0-28"/><path d="M230 96q10-14 0-28q-10-14 0-28"/></g>';
    if (i === 0) s += '<rect x="174" y="176" width="52" height="48" rx="8" fill="#DDF3FF" stroke="#8CC8E8" stroke-width="3"/><path d="M184 188l12 0" stroke="#fff" stroke-width="4" stroke-linecap="round"/>';
    if (i === 1) s += '<rect x="144" y="176" width="112" height="50" fill="#8EC9F0"/>';
    if (i === 2) s += '<rect x="144" y="198" width="112" height="28" fill="#8EC9F0"/>';
    if (i === 3) s += '<rect x="144" y="190" width="112" height="36" fill="#8EC9F0"/><rect x="132" y="98" width="136" height="12" rx="4" fill="#B8C4D0"/><g fill="#8EC9F0"><circle cx="160" cy="118" r="5"/><circle cx="190" cy="120" r="5"/><circle cx="220" cy="117" r="5"/><circle cx="246" cy="121" r="5"/></g>';
    if (i === 4) s += '<rect x="144" y="190" width="112" height="36" fill="#DDF3FF" stroke="#8CC8E8" stroke-width="2"/>';
    s += '<path d="M140 110V222a8 8 0 0 0 8 8H252a8 8 0 0 0 8-8V110" fill="none" stroke="#7A8CA3" stroke-width="5" stroke-linejoin="round"/>';
    return svg(i === 4 ? "#EEF6FC" : "#F5F7FA", s);
  }

  // ---- 4. Gecə və gündüz ----
  function gun(i) {
    var GOY = ["#24325A", "#F6D8B8", "#BFE3F7", "#F3B88E", "#24325A"];
    var gece = i === 0 || i === 4;
    var s = '';
    if (gece) s += '<circle cx="320" cy="60" r="20" fill="#F2F0D8"/><circle cx="330" cy="54" r="17" fill="#24325A"/><g fill="#F2F0D8"><circle cx="60" cy="40" r="2.5"/><circle cx="140" cy="70" r="2"/><circle cx="220" cy="36" r="2.5"/><circle cx="260" cy="96" r="2"/><circle cx="100" cy="110" r="2"/></g>';
    if (i === 1) s += '<circle cx="70" cy="196" r="26" fill="#FFC76B"/>';
    if (i === 2) s += '<circle cx="200" cy="52" r="28" fill="#FFD66B"/>';
    if (i === 3) s += '<circle cx="330" cy="196" r="26" fill="#F08A5D"/>';
    s += '<rect y="200" width="400" height="60" fill="' + (gece ? "#3E5A3A" : "#8BBF7A") + '"/>';
    s += '<rect x="150" y="146" width="100" height="62" fill="' + (gece ? "#8C7A66" : "#E9C9A0") + '"/><path d="M140 150L200 108L260 150z" fill="' + (gece ? "#6B4E3D" : "#B5674B") + '"/>' +
      '<rect x="168" y="162" width="26" height="22" fill="' + (gece ? "#FFE08A" : "#CFE8F7") + '"/><rect x="210" y="170" width="24" height="38" fill="' + (gece ? "#5A4434" : "#8A5A3C") + '"/>';
    return svg(GOY[i], s);
  }

  window.AUTIZM_SIM = [
    {
      id: "toxum", ad: "Toxumdan çiçəyə", ikon: "🌷", fenn: "biologiya",
      qisa: "Toxumu ək, su ver, günəşə qoy və bitkinin necə böyüdüyünü addım-addım gör.",
      baslangic: "Bu, boş saksıdır. İçində torpaq var.",
      addimlar: [
        { ikon: "🌰", dugme: "Toxumu ək", metn: "Toxum torpağın içindədir." },
        { ikon: "💧", dugme: "Su ver", metn: "Torpaq yaş oldu. Toxum su içdi." },
        { ikon: "☀️", dugme: "Günəşə qoy", metn: "Günəş işıq və istilik verir." },
        { ikon: "🌱", dugme: "Gözlə: cücərir", metn: "Toxum cücərdi. Kiçik yaşıl zoğ çıxdı." },
        { ikon: "🌷", dugme: "Gözlə: böyüyür", metn: "Bitki böyüdü və çiçək açdı." }
      ],
      son: "Bitkiyə böyümək üçün su, işıq və istilik lazımdır.",
      sehne: bitki
    },
    {
      id: "lampa", ad: "Lampanı yandır", ikon: "💡", fenn: "fizika",
      qisa: "Naqilləri bağla, açarı bas və lampanın nə vaxt yandığını gör.",
      baslangic: "Batareya, lampa və açar var. Naqillər bağlı deyil.",
      addimlar: [
        { ikon: "🔋", dugme: "Naqili batareyaya bağla", metn: "Naqil batareyaya bağlandı." },
        { ikon: "🔌", dugme: "Naqili lampaya bağla", metn: "Naqil lampaya bağlandı. Açar hələ açıqdır." },
        { ikon: "👆", dugme: "Açarı bağla", metn: "Dövrə bağlandı. Cərəyan axır, lampa yanır." },
        { ikon: "✋", dugme: "Açarı aç", metn: "Dövrə açıldı. Cərəyan axmır, lampa söndü." }
      ],
      son: "Lampa yalnız dövrə bağlı olanda yanır.",
      sehne: lampa
    },
    {
      id: "su", ad: "Su: buz, maye, buxar", ikon: "💧", fenn: "fizika",
      qisa: "Buzu qızdır, suyu qaynat, sonra soyut və suyun necə dəyişdiyini gör.",
      baslangic: "Stəkanda bir buz parçası var. Buz bərkdir.",
      addimlar: [
        { ikon: "🔥", dugme: "Qızdır", metn: "Buz əridi. İndi su mayedir." },
        { ikon: "♨️", dugme: "Yenə qızdır", metn: "Su qaynadı. Bir hissəsi buxara çevrildi." },
        { ikon: "🌬️", dugme: "Qapaqla soyut", metn: "Buxar soyuq qapağa toxundu və yenə su damcısı oldu." },
        { ikon: "❄️", dugme: "Dondurucuya qoy", metn: "Su dondu. Yenə buz oldu." }
      ],
      son: "Su qızanda əriyir və buxarlanır, soyuyanda yenə su və buz olur.",
      sehne: su
    },
    {
      id: "gun", ad: "Gecə və gündüz", ikon: "🌗", fenn: "cografiya",
      qisa: "Səhərdən gecəyə qədər Günəşin yolunu addım-addım izlə.",
      baslangic: "Gecədir. Göydə Ay və ulduzlar var. Hamı yatır.",
      addimlar: [
        { ikon: "🌅", dugme: "Səhər olsun", metn: "Səhər oldu. Günəş çıxdı. Oyanırıq." },
        { ikon: "☀️", dugme: "Günorta olsun", metn: "Günortadır. Günəş ən yüksəkdədir. Hava işıqlıdır." },
        { ikon: "🌇", dugme: "Axşam olsun", metn: "Axşam oldu. Günəş batır." },
        { ikon: "🌙", dugme: "Gecə olsun", metn: "Gecə oldu. Yatmaq vaxtıdır." }
      ],
      son: "Yer öz oxu ətrafında fırlanır, ona görə gecə və gündüz növbə ilə gəlir.",
      sehne: gun
    }
  ];
})();
