// Bu fayl saytın bütün məzmununu saxlayır: fənlər, sinif səviyyələri, simulyatorların mətnləri, tapşırıqları və test sualları.
// Məzmunu dəyişmək üçün yalnız bu faylı redaktə etmək kifayətdir.

window.FENNLER = {
  fizika:      { ad: "Fizika",      reng: "var(--fizika)",      ikon: "⚡" },
  kimya:       { ad: "Kimya",       reng: "var(--kimya)",       ikon: "🧪" },
  biologiya:   { ad: "Biologiya",   reng: "var(--biologiya)",   ikon: "🌿" },
  riyaziyyat:  { ad: "Riyaziyyat",  reng: "var(--riyaziyyat)",  ikon: "➗" },
  cografiya:   { ad: "Coğrafiya",   reng: "var(--cografiya)",   ikon: "🌍" },
  informatika: { ad: "İnformatika", reng: "var(--informatika)", ikon: "💻" }
};

// Sinif səviyyələri (sıralama üçün "sira" istifadə olunur)
window.SEVIYYELER = {
  ibtidai: { ad: "İbtidai (1–4)", qisa: "İbtidai", sira: 1 },
  orta:    { ad: "Orta (5–9)",    qisa: "Orta",    sira: 2 },
  yuxari:  { ad: "Yuxarı (10–11)", qisa: "Yuxarı", sira: 3 }
};

// Hər simulyator: id, ad, fenn, seviyye (bir və ya bir neçə), sinif (mətn), ikon, qisa izah, açar sözlər,
// məqsəd, 3 tapşırıq, 3 test sualı (s: sual, v: variantlar, d: düzgün variantın nömrəsi 0-dan, i: izah),
// sade: sadə rejim üçün qısa izah, ipucu: addım-addım bələdçinin ipucuları (k: idarəetmə elementinin sırası),
// addimlar: müəllim və valideyn üçün "5 addımda necə istifadə edim".
window.SIMULYATORLAR = [
  {
    id: "ohm",
    ad: "Elektrik dövrəsi və Om qanunu",
    fenn: "fizika",
    seviyye: ["orta"],
    sinif: "8-ci sinif",
    ikon: "💡",
    qisa: "Gərginliyi və müqaviməti dəyiş, cərəyanın və lampanın parlaqlığının necə dəyişdiyini gör.",
    acar: ["elektrik", "cərəyan", "gərginlik", "müqavimət", "lampa", "dövrə", "amper", "volt", "om", "batareya", "naqil", "elektron"],
    meqsed: "Cərəyan şiddəti, gərginlik və müqavimət arasındakı əlaqəni (I = U / R) kəşf etmək.",
    tapsiriq: [
      "Müqaviməti 10 Ω saxla. Gərginliyi 3 V-dan 6 V-a qaldır. Cərəyan necə dəyişdi? Ölçmələri cədvələ əlavə et.",
      "Gərginliyi 6 V saxla, müqaviməti 10 Ω-dan 20 Ω-a qaldır. Cərəyan neçə dəfə dəyişdi?",
      "Lampanın ən parlaq yandığı halı tap. Bu zaman gərginlik və müqavimət necə olmalıdır?"
    ],
    test: [
      { s: "U = 12 V, R = 4 Ω olduqda cərəyan şiddəti neçədir?", v: ["48 A", "3 A", "8 A", "0,33 A"], d: 1, i: "I = U / R = 12 / 4 = 3 A." },
      { s: "Gərginlik sabit qalır, müqavimət artır. Cərəyan necə dəyişir?", v: ["Artır", "Azalır", "Dəyişmir", "Əvvəl artır, sonra azalır"], d: 1, i: "Müqavimət cərəyana mane olur: R böyüdükcə I = U / R kiçilir." },
      { s: "Müqavimətin ölçü vahidi hansıdır?", v: ["Volt (V)", "Amper (A)", "Om (Ω)", "Vatt (W)"], d: 2, i: "Müqavimət om (Ω) ilə, gərginlik volt ilə, cərəyan amper ilə ölçülür." }
    ],
    sade: "Dövrəni bağla, lampa yanır. Batareya əlavə et, lampa daha parlaq yanır.",
    ipucu: [
      { k: 0, t: "Gərginlik sürgüsünü sağa çək. Lampaya bax: nə dəyişir?" },
      { k: 1, t: "İndi müqavimət sürgüsünü sağa çək. Elektronlar yavaşlayır." },
      { k: 2, t: "“Ölçməni cədvələ əlavə et” düyməsini bas və rəqəmləri müqayisə et." }
    ],
    addimlar: [
      "Simulyatoru ekranda açın və lampanı göstərin.",
      "Şagirddən soruşun: “Gərginliyi artırsaq, nə olacaq?” Fərziyyəni yazın.",
      "Gərginlik sürgüsünü dəyişib nəticəni birlikdə yoxlayın.",
      "3 ölçməni cədvələ əlavə edib I = U / R düsturunu yoxlayın.",
      "Mini-testi birlikdə həll edin və cavabları izah edin."
    ]
  },
  {
    id: "atis",
    ad: "Atış hərəkəti",
    fenn: "fizika",
    seviyye: ["orta", "yuxari"],
    sinif: "9–10-cu sinif",
    ikon: "🎯",
    qisa: "Topu müxtəlif bucaq və sürətlə at, trayektoriyanı, uçuş məsafəsini və hündürlüyü müşahidə et.",
    acar: ["bucaq", "sürət", "trayektoriya", "cazibə", "uçuş", "parabola", "kinematika", "top", "hədəf", "ay", "mars", "hərəkət"],
    meqsed: "Atılma bucağının, başlanğıc sürətin və cazibənin uçuş məsafəsinə və hündürlüyə necə təsir etdiyini kəşf etmək.",
    tapsiriq: [
      "Sürəti 20 m/s saxla. Bucağı 30°, 45° və 60° et. Hansı bucaqda top ən uzağa uçur?",
      "30° və 60° bucaqlarda məsafəni müqayisə et. Nə görürsən? Hündürlük eynidirmi?",
      "Cazibəni Ay seç və eyni atışı təkrarla. Məsafə neçə dəfə dəyişdi?"
    ],
    test: [
      { s: "Hava müqaviməti olmadıqda top ən uzağa hansı bucaqda uçur?", v: ["30°", "45°", "60°", "90°"], d: 1, i: "Məsafə sin(2α) ilə mütənasibdir, sin(2α) ən böyük qiymətini α = 45°-də alır." },
      { s: "Başlanğıc sürət 2 dəfə artarsa, uçuş məsafəsi neçə dəfə artır?", v: ["2 dəfə", "3 dəfə", "4 dəfə", "Dəyişmir"], d: 2, i: "Məsafə sürətin kvadratı ilə mütənasibdir: 2² = 4." },
      { s: "Eyni atış Ayda Yerdəkinə nisbətən necə olar?", v: ["Daha qısa", "Eyni", "Daha uzun", "Top uçmaz"], d: 2, i: "Ayda cazibə təxminən 6 dəfə zəifdir, ona görə top daha uzağa və hündürə uçur." }
    ],
    sade: "Bucağı seç və “At” düyməsini bas. Topu hədəfə sal!",
    ipucu: [
      { k: 0, t: "Bucaq sürgüsünü 45°-yə qoy." },
      { k: 1, t: "Sürət sürgüsünü dəyiş: top nə qədər güclü atılacaq?" },
      { k: 3, t: "“At” düyməsini bas və topun yoluna bax." }
    ],
    addimlar: [
      "Lövhədə topun yolunu (parabola) çəkin və simulyatoru açın.",
      "Şagirdlərdən soruşun: “Ən uzağa hansı bucaqla atmaq olar?”",
      "Eyni sürətlə 30°, 45°, 60° atışları edin, məsafələri yazın.",
      "Cazibəni Ay və Mars edib nəticəni müzakirə edin.",
      "Hədəf oyununu yarış kimi keçirin, sonra mini-testi həll edin."
    ]
  },
  {
    id: "ph",
    ad: "Turşu, qələvi və pH",
    fenn: "kimya",
    seviyye: ["orta"],
    sinif: "7–9-cu sinif",
    ikon: "🧪",
    qisa: "Gündəlik maddələrin pH-nı yoxla, su əlavə et və indikatorun rəngini izlə.",
    acar: ["ph", "turşu", "qələvi", "əsas", "indikator", "məhlul", "neytral", "limon", "sabun", "sirkə", "soda", "süd", "ammonyak", "su"],
    meqsed: "Gündəlik maddələrin turşu, neytral və ya qələvi olduğunu müəyyən etmək və su əlavə etməyin pH-a təsirini görmək.",
    tapsiriq: [
      "Limon şirəsini seç. pH neçədir və mühit hansıdır?",
      "Sabunlu suya bir neçə dəfə su əlavə et. pH 7-yə yaxınlaşırmı, yoxsa uzaqlaşır?",
      "7 maddəni pH-a görə turşudan qələviyə doğru sırala."
    ],
    test: [
      { s: "pH = 7 olan məhlul necə adlanır?", v: ["Turşu", "Neytral", "Qələvi", "Duz"], d: 1, i: "pH 7 neytral mühitdir, məsələn təmiz su." },
      { s: "Hansı maddə turşudur?", v: ["Sabunlu su", "Ammonyak", "Limon şirəsi", "Çörək sodası məhlulu"], d: 2, i: "Limon şirəsinin pH-ı təxminən 2-dir, yəni turşudur." },
      { s: "Turşuya çoxlu su əlavə etdikdə pH necə dəyişir?", v: ["Azalır", "Artıb 7-yə yaxınlaşır", "14 olur", "Dəyişmir"], d: 1, i: "Su turşunu durulaşdırır, pH artır, amma 7-dən yuxarı çıxmır." }
    ],
    sade: "Maddəni stəkana at. Rəngə bax: qırmızı turşu, yaşıl neytral, bənövşəyi qələvidir.",
    ipucu: [
      { k: 0, t: "Siyahıdan bir maddə seç, məsələn limon şirəsi." },
      { k: 1, t: "“Su əlavə et” düyməsini bas və pH göstəricisinə bax." },
      { k: 2, t: "“Stəkanı təzələ” düyməsini bas: stəkan su əlavə etməzdən əvvəlki halına qayıdır. Sonra başqa maddəni yoxla." }
    ],
    addimlar: [
      "Şagirdlərə 3 məhsul göstərin: limon, su, sabun. “Hansı turşudur?” deyə soruşun.",
      "Simulyatorda hər birini yoxlayın və pH-ı lövhəyə yazın.",
      "Rəng şkalasını izah edin: rəngdən başqa yazıya da baxın.",
      "Su əlavə edib pH-ın 7-yə yaxınlaşdığını göstərin.",
      "Mini-testi həll edin, evdə təhlükəsiz maddələrlə müşahidə tapşırığı verin."
    ]
  },
  {
    id: "bitki",
    ad: "Bitki necə böyüyür?",
    fenn: "biologiya",
    seviyye: ["ibtidai"],
    sinif: "2–4-cü sinif",
    ikon: "🌱",
    qisa: "Bitkiyə işıq, su və istilik ver, 10 gün ərzində necə böyüdüyünü izlə.",
    acar: ["bitki", "işıq", "su", "temperatur", "böyümə", "günəş", "fotosintez", "çiçək", "torpaq", "yarpaq"],
    meqsed: "Bitkinin böyüməsi üçün işığın, suyun və uyğun temperaturun lazım olduğunu müşahidə etmək.",
    tapsiriq: [
      "İşığı 0 et və 10 günü başlat. Bitkiyə nə oldu?",
      "Suyu çox (100%) et. Çox su bitki üçün yaxşıdırmı?",
      "Bitkinin ən sürətli böyüdüyü işıq, su və temperaturu tap."
    ],
    test: [
      { s: "Bitkiyə böyümək üçün nə lazımdır?", v: ["Yalnız su", "İşıq, su və istilik", "Yalnız torpaq", "Qaranlıq"], d: 1, i: "Bitki işıq, su və uyğun istilik olanda yaxşı böyüyür." },
      { s: "Bitkini qaranlıq şkafa qoysaq nə olar?", v: ["Daha tez böyüyər", "Saralar və zəifləyər", "Çiçək açar", "Heç nə dəyişməz"], d: 1, i: "İşıq olmadan bitki qida hazırlaya bilmir (fotosintez), saralır." },
      { s: "Bitkiyə həddən artıq su versək nə olar?", v: ["Kökləri çürüyə bilər", "Daha çox böyüyər", "Rəngi göy olar", "Heç nə olmaz"], d: 0, i: "Çox su torpaqda havanı sıxışdırır, köklər çürüyə bilər." }
    ],
    sade: "Bitkiyə su ver və onu günəşə qoy. Bitki sevinir və böyüyür!",
    ipucu: [
      { k: 0, t: "İşıq sürgüsünü ortaya çək." },
      { k: 1, t: "Su sürgüsünü ortaya çək. Çox da olmasın!" },
      { k: 3, t: "“10 günü başlat” düyməsini bas və bitkiyə bax." }
    ],
    addimlar: [
      "Uşaqla real bitkiyə baxın: “Bitki nə yeyir?” deyə soruşun.",
      "Sadə rejimdə “Su ver” və “Günəşə qoy” düymələrini birlikdə basın.",
      "Normal rejimdə işığı söndürün və nəticəni müzakirə edin.",
      "Böyümə qrafikinə baxıb “hansı gün daha çox böyüdü?” sualını verin.",
      "Evdə iki lobya toxumu əkib biri işıqda, biri qaranlıqda müşahidə edin."
    ]
  },
  {
    id: "qics",
    ad: "HİV və QİÇS: immun sistem",
    fenn: "biologiya",
    seviyye: ["orta", "yuxari"],
    sinif: "9–11-ci sinif",
    ikon: "🦠",
    qisa: "HİV-in qoruyucu CD4 hüceyrələrinə təsirini və müalicənin (ART) necə kömək etdiyini illər üzrə izlə.",
    acar: ["hiv", "qiçs", "qics", "spid", "aids", "virus", "immun", "immunitet", "cd4", "limfosit", "müalicə", "art", "infeksiya", "qan", "xəstəlik", "sağlamlıq"],
    meqsed: "HİV-in immun sistemin CD4 hüceyrələrini necə azaltdığını, QİÇS mərhələsinin nə olduğunu və müalicənin virusu necə nəzarətdə saxladığını anlamaq.",
    tapsiriq: [
      "Müalicəsiz vaxtı başlat. CD4 sayı neçənci ildə 200-dən aşağı düşür?",
      "Sıfırla və 2-ci ildə müalicəyə başla. Virus yükü və CD4 sayı necə dəyişdi?",
      "Müalicəni 8-ci ildə başlat və erkən başlamaqla müqayisə et. Niyə erkən diaqnoz vacibdir?"
    ],
    test: [
      { s: "HİV əsasən hansı hüceyrələri hədəf alır?", v: ["Eritrositləri", "CD4 T-limfositləri", "Sinir hüceyrələrini", "Trombositləri"], d: 1, i: "HİV immun sistemin “komandiri” olan CD4 T-limfositlərinə daxil olur və onları məhv edir." },
      { s: "CD4 sayı 1 mm³ qanda neçədən aşağı düşəndə QİÇS mərhələsi hesab olunur?", v: ["1000", "500", "200", "50"], d: 2, i: "Sağlam insanda CD4 sayı təxminən 500–1500-dür. 200-dən aşağı olanda QİÇS mərhələsi deyilir." },
      { s: "HİV hansı yolla KEÇMİR?", v: ["Qan vasitəsilə", "Qucaqlaşma və eyni qabdan istifadə ilə", "Qorunmasız cinsi əlaqə ilə", "Müalicə olunmayan anadan körpəyə"], d: 1, i: "Gündəlik təmas (qucaqlaşma, əl sıxma, qab, hovuz) HİV ötürmür. Ona görə HİV ilə yaşayan insanlardan uzaq durmaq lazım deyil." }
    ],
    sade: "Bədənimizdə qoruyucu hüceyrələr var. Virus onları azaldır, dərman isə virusu saxlayır və qoruyucular yenidən çoxalır.",
    ipucu: [
      { k: 0, t: "“Vaxtı başlat” düyməsini bas və mavi CD4 xəttinə bax." },
      { k: 1, t: "Bir neçə ildən sonra “Müalicəyə (ART) başla” düyməsini bas. Virus xəttinə nə oldu?" },
      { k: 2, t: "“+1 il” düyməsi ilə vaxtı addım-addım irəli apar və rəqəmləri yaz." }
    ],
    addimlar: [
      "Əvvəlcə immun sistemin bədəni necə qoruduğunu sadə dillə izah edin.",
      "Simulyatoru müalicəsiz başladın, CD4 xəttinin necə endiyini müzakirə edin.",
      "Sıfırlayıb erkən müalicə ilə təkrarlayın və iki qrafiki müqayisə edin.",
      "“Bilmək vacibdir” blokunu birlikdə oxuyun: HİV necə keçir, necə keçmir.",
      "Mini-testi həll edin və HİV ilə yaşayan insanlara hörmət mövzusunu müzakirə edin."
    ]
  },
  {
    id: "ekosistem",
    ad: "Yırtıcı və şikar: ekosistem",
    fenn: "biologiya",
    seviyye: ["orta"],
    sinif: "7–9-cu sinif",
    ikon: "🦊",
    qisa: "Dovşan və tülkü populyasiyalarının zamanla necə dəyişdiyini qrafikdə izlə.",
    acar: ["ekosistem", "populyasiya", "yırtıcı", "şikar", "dovşan", "tülkü", "qida zənciri", "ot", "təbiət", "heyvan", "tarazlıq"],
    meqsed: "Yırtıcı və şikar populyasiyalarının bir-birindən necə asılı olduğunu və tarazlığın necə yarandığını anlamaq.",
    tapsiriq: [
      "Simulyatoru işə sal və 30 ay gözlə. Tülkü sayı ən çox olanda dovşan sayı necə olur?",
      "Bütün tülküləri götür. Dovşan sayına nə oldu? Niyə hədsiz artmır?",
      "Ot bolluğunu ən aza endir. Tülkülər yaşaya bilirmi?"
    ],
    test: [
      { s: "Tülkülər çox olanda dovşanların sayı adətən necə dəyişir?", v: ["Artır", "Azalır", "Dəyişmir", "İki dəfə artır"], d: 1, i: "Tülkülər dovşanları ovlayır, ona görə tülkü çox olanda dovşan azalır." },
      { s: "Dovşanlar çox azalanda tülkülərə nə olur?", v: ["Onlar da azalır", "Onlar çoxalır", "Ota keçirlər", "Heç nə olmur"], d: 0, i: "Tülkülərin qidası azalır, ona görə bir müddət sonra onların sayı da azalır." },
      { s: "Bu ekosistemdə qida zəncirinin düzgün ardıcıllığı hansıdır?", v: ["Tülkü → dovşan → ot", "Ot → dovşan → tülkü", "Dovşan → ot → tülkü", "Ot → tülkü → dovşan"], d: 1, i: "Ot dovşanın, dovşan isə tülkünün qidasıdır." }
    ],
    sade: "Daha çox ot ver: dovşanlar çoxalır. Tülkü əlavə et: dovşanlar azalır.",
    ipucu: [
      { k: 0, t: "“▶ Başlat” düyməsini bas və qrafikə bax." },
      { k: 1, t: "Ot bolluğu sürgüsünü dəyiş. Dovşanlara nə olur?" },
      { k: 2, t: "“Tülkü əlavə et” düyməsini bas və dovşanları izlə." }
    ],
    addimlar: [
      "Qida zəncirini lövhədə çəkin: ot → dovşan → tülkü.",
      "Simulyatoru başladın, şagirdlər qrafikdə iki xətti izləsin.",
      "“Tülküləri götür” düyməsi ilə nə baş verdiyini proqnozlaşdırın və yoxlayın.",
      "Ot bolluğunu azaldıb ekosistemin necə dəyişdiyini müzakirə edin.",
      "Mini-testi həll edin, real nümunə (canavar və cüyür) ilə əlaqələndirin."
    ]
  },
  {
    id: "kesrler",
    ad: "Kəsrlər laboratoriyası",
    fenn: "riyaziyyat",
    seviyye: ["ibtidai", "orta"],
    sinif: "3–5-ci sinif",
    ikon: "🍕",
    qisa: "Fiqurları bərabər hissələrə böl, rənglə və iki kəsri müqayisə et.",
    acar: ["kəsr", "surət", "məxrəc", "hissə", "yarım", "dörddə bir", "müqayisə", "pizza", "bölmə", "riyaziyyat", "bərabər"],
    meqsed: "Kəsrin “bütövün bərabər hissələri” olduğunu anlamaq və iki kəsri müqayisə etməyi öyrənmək.",
    tapsiriq: [
      "1/2 və 2/4 kəsrlərini qur. Onlar bərabərdirmi?",
      "1/3 və 1/4 kəsrlərini müqayisə et. Məxrəc böyüdükcə hissə necə dəyişir?",
      "3/4-dən böyük, amma 1-dən kiçik bir kəsr tap."
    ],
    test: [
      { s: "Pizzanı 4 bərabər hissəyə böldük və 1 hissəni yedik. Bu hansı kəsrdir?", v: ["1/2", "1/4", "4/1", "3/4"], d: 1, i: "4 hissədən 1-i: 1/4, yəni dörddə biri." },
      { s: "Hansı kəsr daha böyükdür: 1/3 yoxsa 1/5?", v: ["1/3", "1/5", "Bərabərdir", "Müqayisə etmək olmaz"], d: 0, i: "Bütövü nə qədər az hissəyə bölsək, hər hissə bir o qədər böyük olur." },
      { s: "2/4 hansı kəsrə bərabərdir?", v: ["1/4", "1/2", "2/3", "3/4"], d: 1, i: "2/4-ün surət və məxrəcini 2-yə bölsək, 1/2 alınır." }
    ],
    sade: "Pizzanı hissələrə böl. Hissəyə toxun və rənglə. Yarısı, üçdə biri, dörddə biri!",
    ipucu: [
      { k: 0, t: "Birinci kəsrin məxrəcini seç: fiqur neçə hissəyə bölünsün?" },
      { k: 1, t: "Birinci kəsrin surətini seç: neçə hissə rənglənsin?" },
      { k: 2, t: "İndi ikinci kəsri qur və müqayisə işarəsinə bax." }
    ],
    addimlar: [
      "Real alma və ya kağız dairəni yarıya bölərək başlayın.",
      "Sadə rejimdə pizzanı 2, 3, 4 hissəyə bölün və adlarını deyin.",
      "Normal rejimdə 1/2 və 2/4 kəsrlərini qurub bərabər olduğunu göstərin.",
      "Şagird iki kəsri müqayisə edib >, <, = işarəsini özü təxmin etsin.",
      "Mini-testi həll edin və iş vərəqini çap edib paylayın."
    ]
  },
  {
    id: "fesiller",
    ad: "Gecə-gündüz və fəsillər",
    fenn: "cografiya",
    seviyye: ["orta"],
    sinif: "5–6-cı sinif",
    ikon: "🌍",
    qisa: "Yeri Günəş ətrafında hərəkət etdir, Bakıda günün uzunluğunu və fəsilləri izlə.",
    acar: ["fəsil", "gecə", "gündüz", "yer", "günəş", "orbit", "fırlanma", "ox", "yay", "qış", "bahar", "payız", "bakı", "gün uzunluğu", "planet"],
    meqsed: "Gecə-gündüzün Yerin öz oxu ətrafında fırlanmasından, fəsillərin isə Yerin oxunun maili olmasından yarandığını anlamaq.",
    tapsiriq: [
      "Ayı iyun et. Bakıda gün neçə saatdır? Sonra dekabr et və müqayisə et.",
      "Hansı aylarda gecə və gündüz təxminən bərabər olur (12 saat)?",
      "Saat sürgüsünü hərəkət etdir. Bakıda Günəş neçədə doğur və batır (iyunda)?"
    ],
    test: [
      { s: "Gecə və gündüz nəyə görə əvəzlənir?", v: ["Yer Günəş ətrafında fırlandığı üçün", "Yer öz oxu ətrafında fırlandığı üçün", "Ay Günəşi örtdüyü üçün", "Günəş söndüyü üçün"], d: 1, i: "Yer öz oxu ətrafında 24 saatda bir dəfə fırlanır, ona görə gecə-gündüz əvəzlənir." },
      { s: "Fəsillərin əsas səbəbi nədir?", v: ["Yerin Günəşə yaxınlaşıb-uzaqlaşması", "Yerin oxunun maili olması", "Ayın fazaları", "Buludlar"], d: 1, i: "Yerin oxu təxminən 23,5° mailidir, ona görə Günəş şüaları il boyu müxtəlif bucaqla düşür." },
      { s: "Bakıda ən uzun gün hansı aydadır?", v: ["Mart", "İyun", "Sentyabr", "Dekabr"], d: 1, i: "Şimal yarımkürəsində ən uzun gün 21–22 iyunda olur (təxminən 15 saat)." }
    ],
    sade: "Gündüz Günəş görünür, gecə Ay və ulduzlar. Yayda isti, qışda soyuqdur.",
    ipucu: [
      { k: 0, t: "Ay sürgüsünü iyuna çək və günün uzunluğuna bax." },
      { k: 1, t: "Saat sürgüsünü hərəkət etdir: Bakı gündüzdür, yoxsa gecə?" },
      { k: 2, t: "“Yeri fırlat” düyməsini bas və gecə-gündüzü izlə." }
    ],
    addimlar: [
      "Qlobus və fənərlə (Günəş) sadə nümayişlə başlayın.",
      "Simulyatorda ayı dəyişib Yerin orbitdəki yerini göstərin.",
      "Bakıda günün uzunluğunu iyun və dekabrda müqayisə edin.",
      "Saat sürgüsü ilə gündüzün və gecənin necə əvəzləndiyini göstərin.",
      "Mini-testi həll edin, “Niyə yayda isti olur?” sualını müzakirə edin."
    ]
  },
  {
    id: "robot",
    ad: "Robotu proqramlaşdır (alqoritm)",
    fenn: "informatika",
    seviyye: ["ibtidai", "orta"],
    sinif: "2–6-cı sinif",
    ikon: "🤖",
    qisa: "Əmr bloklarını sıraya düz, robotu ulduza çatdır. 5 səviyyə!",
    acar: ["robot", "alqoritm", "proqram", "proqramlaşdırma", "kod", "əmr", "təkrar", "dövr", "ardıcıllıq", "informatika", "oyun"],
    meqsed: "Alqoritmin addımların düzgün ardıcıllığı olduğunu və təkrarlamanın proqramı qısaltdığını öyrənmək.",
    tapsiriq: [
      "1-ci səviyyəni ən az əmrlə keç.",
      "3-cü səviyyədə “Təkrarla” düyməsindən istifadə et ki, proqram qısa olsun.",
      "5-ci səviyyəni keç və proqramını dəftərə yaz."
    ],
    test: [
      { s: "Alqoritm nədir?", v: ["Kompüterin bir hissəsi", "Məsələni həll etmək üçün addımların ardıcıllığı", "Robotun adı", "Bir oyun"], d: 1, i: "Alqoritm məqsədə çatmaq üçün dəqiq, ardıcıl addımlardır." },
      { s: "Robot şimala baxır. “Sağa dön” əmrindən sonra hara baxacaq?", v: ["Cənuba", "Qərbə", "Şərqə", "Şimala"], d: 2, i: "Şimala baxarkən sağ tərəf şərqdir." },
      { s: "“İrəli, irəli, irəli, irəli” əvəzinə necə yazmaq olar?", v: ["İrəli × 4", "Sola dön × 4", "İrəli × 2", "Sağa dön"], d: 0, i: "Təkrarlama (dövr) eyni əmri bir neçə dəfə yerinə yetirir: irəli × 4." }
    ],
    sade: "Ox düymələrini bas, robot ulduza getsin. Hər addım səslə deyilir.",
    ipucu: [
      { k: 0, t: "“⬆ İrəli” düyməsini bas: əmr proqrama əlavə olunur." },
      { k: 1, t: "Dönmək lazımdırsa, “↶ Sola” və ya “↷ Sağa” düyməsini bas." },
      { k: 5, t: "Proqram hazırdırsa, “▶ İşə sal” düyməsini bas." }
    ],
    addimlar: [
      "Sinifdə bir şagirdi “robot” edin: digərləri ona “irəli, sola dön” əmrləri versin.",
      "Simulyatorda 1-ci səviyyəni birlikdə keçin.",
      "Şagirdlər proqramı əvvəlcə kağızda yazsın, sonra yoxlasın.",
      "Səhv olanda “xətanı tap” oyunu edin: hansı addım səhvdir?",
      "“Təkrarla” ilə proqramı qısaldın və mini-testi həll edin."
    ]
  },
  {
    id: "sulfat",
    ad: "Sulfat turşusunun reaksiyaları",
    fenn: "kimya",
    seviyye: ["orta", "yuxari"],
    sinif: "8–11-ci sinif",
    ikon: "⚗️",
    qisa: "Maddəni özün seç və sulfat turşusuna at: qaz, çöküntü, rəng dəyişməsi, istilik, yoxsa heç nə?",
    acar: ["sulfat", "turşu", "H2SO4", "reaksiya", "metal", "sink", "maqnezium", "dəmir", "mis", "alüminium", "hidrogen", "çöküntü", "barium", "soda", "şəkər", "neytrallaşma", "passivləşmə", "kimya"],
    meqsed: "Sulfat turşusunun metallar, əsasi oksid, qələvi və duzlarla reaksiyalarını müqayisə etmək, seyreltilmiş və qatı turşunun fərqini görmək.",
    tapsiriq: [
      "Sink, maqnezium və dəmiri seyreltilmiş turşuya at. Hansında qaz daha sürətlə ayrılır? Metalları fəallığına görə düz.",
      "Misi əvvəl seyreltilmiş, sonra qatı turşuya at. Nəticələr niyə fərqlidir? Hər iki tənliyi dəftərə yaz.",
      "BaCl₂, CuO və sodanı sına. Hansı reaksiyada çöküntü, hansında qaz, hansında rəng dəyişməsi oldu? Qazı “yanan çöp”lə yoxla."
    ],
    test: [
      { s: "Sulfat turşusu ilə reaksiyada hidrogen ayırmayan metal hansıdır?", v: ["Sink", "Maqnezium", "Mis", "Dəmir"], d: 2, i: "Mis fəallıq sırasında hidrogendən sonradır, seyreltilmiş turşudan hidrogeni sıxışdırmır." },
      { s: "H₂SO₄ + BaCl₂ reaksiyasında hansı çöküntü alınır?", v: ["BaSO₄ (ağ)", "CuSO₄ (göy)", "AgCl (ağ)", "Fe(OH)₃ (qonur)"], d: 0, i: "Barium sulfat suda həll olmur, ağ çöküntü verir." },
      { s: "Qatı sulfat turşusu şəkərlə reaksiyada özünü necə göstərir?", v: ["Qələvi kimi", "Su çəkici kimi", "İndikator kimi", "Heç reaksiya getmir"], d: 1, i: "Qatı H₂SO₄ şəkərdən suyu çəkir, geriyə kömür (karbon) qalır." }
    ],
    sade: "Maddəni turşuya at və bax: qabarcıq çıxır, rəng dəyişir, ağ çöküntü yaranır, yoxsa heç nə olmur?",
    ipucu: [
      { k: 0, t: "Siyahıdan maddəni seç, məsələn sink." },
      { k: 1, t: "Turşunun qatılığını seç: əvvəl seyreltilmiş." },
      { k: 2, t: "“Turşuya əlavə et” düyməsini bas və stəkana bax." },
      { k: 3, t: "Qaz ayrılırsa, “Qazı yoxla” düyməsi ilə onu tanı." }
    ],
    addimlar: [
      "Dərsdən əvvəl metalların fəallıq sırasını lövhəyə yazın.",
      "Şagirdlər fərziyyə yürütsün: sink, mis və maqnezium turşuda necə davranacaq?",
      "Simulyatorda hər maddəni seyreltilmiş turşuda sınayın, müşahidə cədvəlini doldurun.",
      "Sonra mis, dəmir və şəkəri qatı turşuda sınayın, fərqi müzakirə edin.",
      "Təhlükəsizlik qaydasını təkrarlayın: “turşunu suya tök” və mini-testi həll edin."
    ]
  },
  {
    id: "qicsyol",
    ad: "QİÇS: HİV necə keçir, necə keçmir?",
    fenn: "biologiya",
    seviyye: ["orta", "yuxari"],
    sinif: "8–11-ci sinif",
    ikon: "🎗️",
    qisa: "Gündəlik vəziyyətləri iki qutuya ayır: HİV keçmir, yoxsa keçə bilər? Qorunma yollarını öyrən.",
    acar: ["qiçs", "hiv", "virus", "immunitet", "yoluxma", "qorunma", "qan", "iynə", "sağlamlıq", "biologiya", "ayrı-seçkilik"],
    meqsed: "HİV-in hansı yollarla keçdiyini və keçmədiyini ayırd etmək, qorunma yollarını bilmək və HİV-lə yaşayan insanlara qarşı ayrı-seçkiliyin əsassız olduğunu anlamaq.",
    tapsiriq: [
      "Bütün vəziyyətləri qutulara ayır. Neçə düz cavab verdin?",
      "“Keçə bilər” qutusundakı vəziyyətlərin ortaq cəhəti nədir? Bir cümlə ilə yaz.",
      "Hər riskli vəziyyət üçün bir qorunma yolu yaz və sinif yoldaşınla müqayisə et."
    ],
    test: [
      { s: "HİV hansı bədən mayesi ilə keçə bilər?", v: ["Göz yaşı", "Tər", "Qan", "Tüpürcək"], d: 2, i: "HİV qan, cinsi əlaqə zamanı mayelər və ana südü ilə keçə bilər. Göz yaşı, tər, tüpürcək keçirmir." },
      { s: "Hansı davranış HİV-dən qoruyur?", v: ["Şəxsi ülgüc və birdəfəlik iynə", "Ortaq iynə", "Ortaq ülgüc", "Yoxlanmamış qan"], d: 0, i: "Qanla təmasda olan alətlər şəxsi və ya steril olmalıdır." },
      { s: "Sinifdə HİV-lə yaşayan şagird var. Düzgün davranış hansıdır?", v: ["Onu ayrı oturtmaq", "Hamı ilə eyni, hörmətlə davranmaq", "Onunla danışmamaq", "Məktəbdən çıxarmaq"], d: 1, i: "Gündəlik təmas təhlükəsizdir. Ayrı-seçkilik həm yanlış, həm də qanuna ziddir." }
    ],
    sade: "Şəkilə bax və seç: HİV bu yolla keçir, yoxsa keçmir? Əl sıxmaq, qucaqlaşmaq təhlükəsizdir.",
    ipucu: [
      { k: 0, t: "Kartı oxu. HİV bu yolla keçmirsə, “Keçmir” düyməsini bas." },
      { k: 1, t: "Qan və ya iynə varsa, ola bilər ki, “Keçə bilər” düzgün cavabdır." },
      { k: 2, t: "İzahı oxu, sonra “Növbəti” düyməsini bas." }
    ],
    addimlar: [
      "Mövzuya həssas yanaşın: dərsdə heç kimin sağlamlıq vəziyyəti soruşulmur.",
      "Şagirdlərdən HİV haqqında eşitdikləri “mif”ləri anonim kağızlara yazmağı xahiş edin.",
      "Simulyatorda vəziyyətləri birlikdə qutulara ayırın, hər izahı ucadan oxuyun.",
      "Mifləri simulyatorun nəticələri ilə yoxlayın: hansı düz, hansı səhv idi?",
      "“HİV və QİÇS: immun sistem” simulyatoru ilə virusun bədənə təsirini göstərin və mini-testi həll edin."
    ]
  }
];

// İnklüziv bölmə: ehtiyaca görə bələdçi
window.EHTIYACLAR = [
  { id: "gorme", ikon: "👁️", ad: "Görmə çətinliyi",
    ayar: "Böyük şrift (150%), yüksək kontrast, səsli oxuma. Ekran oxuyucusu ilə simulyatorun vəziyyəti sözlə elan olunur.",
    hazir: { font_scale: 150, high_contrast: true, tts_enabled: true }, sim: ["ph", "ohm"], sade: false,
    sinifde: "Uşağı ekrana yaxın oturdun, simulyatoru “⛶ Tam ekran” ilə açın, ekranda nə baş verdiyini sözlə deyin.",
    qeyd: "pH-da rəngdən başqa yazı və nişan da göstərilir." },
  { id: "esitme", ikon: "👂", ad: "Eşitmə çətinliyi",
    ayar: "Saytda heç bir məlumat yalnız səslə verilmir: hər səsli mesaj ekranda yazı kimi də görünür. Addım-addım bələdçi tapşırığı yazı ilə göstərir.",
    hazir: { beledci: true }, sim: ["atis", "kesrler"], sade: false,
    sinifde: "Təlimatı lövhəyə də yazın, danışarkən üzünüz uşağa görünsün, simulyatorda nəyə baxmalı olduğunu barmaqla göstərin.",
    qeyd: "Robotun sadə rejimindəki səsli addımlar ekranda da yazılır." },
  { id: "disleksiya", ikon: "📖", ad: "Disleksiya (oxuma çətinliyi)",
    ayar: "Disleksiyaya uyğun şrift və aralıq, böyük şrift (125%), səsli oxuma (🔊 düymələri).",
    hazir: { dyslexia_font: true, font_scale: 125, tts_enabled: true }, sim: ["bitki", "robot"], sade: false,
    sinifde: "Test suallarını 🔊 düyməsi ilə oxutdurun, cavabı şifahi qəbul edin. “Sadə lüğət”dəki sözləri əvvəlcədən birlikdə oxuyun.",
    qeyd: "Mətnlər qısa saxlanılıb, hər tapşırıq ayrıca sətirdədir." },
  { id: "dehb", ikon: "🎯", ad: "Diqqət çətinliyi (DEHB)",
    ayar: "Sakit rejim, addım-addım bələdçi, sadə rejim. Bir dəfəyə bir tapşırıq.",
    hazir: { calm_mode: true, beledci: true, simple_mode: true }, sim: ["robot", "atis"], sade: true,
    sinifde: "10–15 dəqiqəlik qısa seanslar edin, aralarda hərəkətli fasilə verin. Hər bitən tapşırığı qutucuqla işarələtdirin.",
    qeyd: "Tapşırıqların yanında qeyd qutuları var: “bitirdim” işarəsi motivasiya verir." },
  { id: "autizm", ikon: "🧩", ad: "Autizm spektri",
    ayar: "Sakit rejim (animasiyalar yavaşlayır, avtomatik səs sönür), sadə rejim, addım-addım bələdçi. Sürprizsiz, proqnozlaşdırıla bilən interfeys.",
    hazir: { calm_mode: true, simple_mode: true, beledci: true }, sim: ["kesrler", "robot"], sade: true,
    sinifde: "Dərsdən əvvəl “Mənim planım” vizual cədvəlini çap edib göstərin. Dəyişiklik olacaqsa, əvvəlcədən xəbər verin.",
    qeyd: "Əvvəlcədən addımları göstərmək üçün “5 addımda” kartından istifadə edin." },
  { id: "motor", ikon: "✋", ad: "Hərəkət (motor) çətinliyi",
    ayar: "Bütün sayt klaviatura ilə idarə olunur (Tab, oxlar, Enter, Space). Düymələr ən azı 44 px-dir, böyük şrift onları daha da böyüdür. Sadə rejimdə düymə azdır.",
    hazir: { font_scale: 125, simple_mode: true }, sim: ["ph", "fesiller"], sade: true,
    sinifde: "Uşağa siçan əvəzinə klaviatura və ya planşet təklif edin. Vaxt məhdudiyyəti qoymayın.",
    qeyd: "Sürüşdürmə tələb edən hər hərəkətin düymə ilə alternativi var." },
  { id: "oyrenme", ikon: "🌱", ad: "Öyrənmə çətinliyi",
    ayar: "Sadə rejim, şəkilli qısa izah, addım-addım bələdçi, səsli oxuma.",
    hazir: { simple_mode: true, beledci: true, tts_enabled: true }, sim: ["bitki", "kesrler"], sade: true,
    sinifde: "Bir anlayışı bir neçə dəfə, müxtəlif yolla göstərin: simulyator, real əşya, şəkil. Kiçik uğuru da tərifləyin.",
    qeyd: "Əvvəl sadə rejimdə, sonra normal rejimdə işləyin." }
];

// Sadə lüğət: simulyatorlardakı əsas sözlərin qısa, sadə izahı (oxuma və öyrənmə çətinliyi olan uşaqlar üçün)
// s: söz, i: ikon, t: izah, sim: aid olduğu simulyator
window.SADE_LUGET = [
  { s: "Cərəyan", i: "⚡", sim: "ohm", t: "Naqildə elektrik yüklərinin (elektronların) bir istiqamətdə hərəkəti. Amperlə (A) ölçülür." },
  { s: "Gərginlik", i: "🔋", sim: "ohm", t: "Elektrik yüklərini dövrədə hərəkətə gətirən səbəb. Batareya gərginlik yaradır. Voltla (V) ölçülür." },
  { s: "Müqavimət", i: "🧱", sim: "ohm", t: "Maddənin cərəyana mane olması. Müqavimət böyük olanda cərəyan kiçik olur. Omla (Ω) ölçülür." },
  { s: "Trayektoriya", i: "🎯", sim: "atis", t: "Cismin hərəkət edərkən keçdiyi xətt. Atılan top əyri xətlə (parabola ilə) uçur." },
  { s: "Cazibə", i: "🌍", sim: "atis", t: "Planetin cisimləri özünə tərəf çəkməsi. Ayda cazibə Yerdəkindən təxminən 6 dəfə zəifdir." },
  { s: "pH", i: "🧪", sim: "ph", t: "Məhlulun nə qədər turş və ya qələvi olduğunu göstərən rəqəm (0-dan 14-ə qədər). 7 neytraldır." },
  { s: "Turşu", i: "🍋", sim: "ph", t: "pH-ı 7-dən kiçik olan maddə, məsələn limon şirəsi və sirkə. Laboratoriyada maddələri dadmaq olmaz!" },
  { s: "Qələvi", i: "🧼", sim: "ph", t: "pH-ı 7-dən böyük olan maddə, məsələn sabunlu su və ammonyak məhlulu." },
  { s: "İndikator", i: "🎨", sim: "ph", t: "Mühitə görə rəngini dəyişən maddə. Turşunu və qələvini tanımağa kömək edir." },
  { s: "Fotosintez", i: "🌱", sim: "bitki", t: "Bitkinin işıqdan istifadə edərək su və karbon qazından özü üçün qida hazırlaması. Bu zaman oksigen ayrılır." },
  { s: "İmmunitet", i: "🛡️", sim: "qics", t: "Bədənin mikroblardan və viruslardan özünü qoruma bacarığı." },
  { s: "Sulfat turşusu", i: "⚗️", sim: "sulfat", t: "Güclü turşu, formulu H₂SO₄. Metallarla reaksiyada çox vaxt hidrogen qazı ayrılır. Dəriyə toxunmamalıdır." },
  { s: "Çöküntü", i: "🧂", sim: "sulfat", t: "Reaksiya zamanı əmələ gələn və suda həll olmayan bərk maddə. Stəkanın dibinə çökür." },
  { s: "Yoluxma", i: "🎗️", sim: "qicsyol", t: "Xəstəlik törədicisinin bir insandan başqasına keçməsi. HİV gündəlik təmasla keçmir." },
  { s: "Virus", i: "🦠", sim: "qics", t: "Çox kiçik törədici. Yalnız canlı hüceyrənin içində çoxala bilir." },
  { s: "Populyasiya", i: "🐇", sim: "ekosistem", t: "Eyni yerdə yaşayan eyni növ canlıların hamısı, məsələn meşədəki bütün dovşanlar." },
  { s: "Yırtıcı və şikar", i: "🦊", sim: "ekosistem", t: "Yırtıcı başqa heyvanı ovlayıb yeyir (tülkü). Şikar ovlanan heyvandır (dovşan)." },
  { s: "Kəsr", i: "🍕", sim: "kesrler", t: "Bütövün bərabər hissələrindən bir neçəsi. 3/4: bütöv 4 bərabər hissəyə bölünüb, 3 hissə götürülüb." },
  { s: "Surət və məxrəc", i: "➗", sim: "kesrler", t: "Kəsrin üstündəki rəqəm surətdir (neçə hissə götürülüb), altındakı məxrəcdir (bütöv neçə hissəyə bölünüb)." },
  { s: "Yerin oxu", i: "🌐", sim: "fesiller", t: "Yerin öz ətrafında fırlandığı xəyali xətt. Ox təxminən 23,5° maildir, buna görə fəsillər dəyişir." },
  { s: "Alqoritm", i: "🤖", sim: "robot", t: "Məqsədə çatmaq üçün ardıcıl, dəqiq addımlar. Robot üçün yazdığın proqram da alqoritmdir." },
  { s: "Dövr (təkrarla)", i: "🔁", sim: "robot", t: "Eyni əmrin bir neçə dəfə yerinə yetirilməsi. Məsələn: “irəli” × 4." }
];

// "Mənim planım": autizm spektri və diqqət çətinliyi olan uşaqlar üçün çap olunan vizual cədvəl
window.VIZUAL_PLAN = [
  { i: "💻", t: "Simulyatoru açıram" },
  { i: "👀", t: "Ekrana baxıram, nə olduğunu deyirəm" },
  { i: "👆", t: "Bir düyməni basıram və ya sürgünü çəkirəm" },
  { i: "✅", t: "Tapşırığı bitirib qutucuğu işarələyirəm" },
  { i: "📝", t: "Test suallarını cavablandırıram" },
  { i: "🎉", t: "Fasilə! Bacardım" }
];
