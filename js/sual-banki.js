// Bu fayl mini-testlər üçün əlavə sual bankıdır. Hər simulyatorun öz 3 sualı (data.js) bu suallarla birləşir,
// test hər dəfə bankdan fərqli 5 sual seçir və variantların yerini qarışdırır. Yeni sual əlavə etmək üçün buraya yazın.
// Format: { s: sual, v: [variantlar], d: düzgün variantın nömrəsi (0-dan), i: qısa izah }
window.SUAL_BANKI = {
  ohm: [
    { s: "U = 6 V, R = 3 Ω. Cərəyan şiddəti neçədir?", v: ["2 A", "18 A", "0,5 A", "3 A"], d: 0, i: "I = U / R = 6 / 3 = 2 A." },
    { s: "I = 2 A, R = 5 Ω. Gərginlik neçədir?", v: ["2,5 V", "7 V", "10 V", "3 V"], d: 2, i: "U = I · R = 2 · 5 = 10 V." },
    { s: "U = 9 V, I = 3 A. Müqavimət neçədir?", v: ["27 Ω", "3 Ω", "6 Ω", "12 Ω"], d: 1, i: "R = U / I = 9 / 3 = 3 Ω." },
    { s: "Cərəyan şiddəti hansı cihazla ölçülür?", v: ["Voltmetr", "Ampermetr", "Termometr", "Barometr"], d: 1, i: "Ampermetr dövrəyə ardıcıl qoşulur və cərəyanı amperlə ölçür." },
    { s: "Gərginlik hansı cihazla ölçülür?", v: ["Ampermetr", "Dinamometr", "Voltmetr", "Ommetr"], d: 2, i: "Voltmetr ölçülən hissəyə paralel qoşulur." },
    { s: "Müqavimət sabitdir, gərginlik 2 dəfə artır. Cərəyan necə dəyişir?", v: ["2 dəfə azalır", "Dəyişmir", "2 dəfə artır", "4 dəfə artır"], d: 2, i: "I = U / R: R sabit olanda I gərginliklə düz mütənasibdir." },
    { s: "Om qanununun düsturu hansıdır?", v: ["I = U · R", "I = U / R", "I = R / U", "U = I / R"], d: 1, i: "Dövrə hissəsi üçün Om qanunu: I = U / R." },
    { s: "Hansı maddə elektrik cərəyanını yaxşı keçirir?", v: ["Rezin", "Şüşə", "Mis", "Plastik"], d: 2, i: "Metallar, xüsusən mis, yaxşı keçiricidir. Ona görə naqillər misdən olur." },
    { s: "Dövrədə açar açıq olanda lampaya nə olur?", v: ["Daha parlaq yanır", "Sönür, cərəyan axmır", "Yanıb-sönür", "Heç nə dəyişmir"], d: 1, i: "Açıq dövrədə cərəyan axmır, lampa yanmır." },
    { s: "Gərginliyin ölçü vahidi hansıdır?", v: ["Amper", "Om", "Volt", "Coul"], d: 2, i: "Gərginlik voltla (V) ölçülür, adını alim Alessandro Voltadan alıb." }
  ],
  atis: [
    { s: "Top 30° və 60° bucaq altında eyni sürətlə atılır. Uçuş məsafələri necə olar?", v: ["30°-də 2 dəfə çox", "Təxminən bərabər", "60°-də 2 dəfə çox", "60°-də top uçmaz"], d: 1, i: "Hava müqaviməti olmasa, 45°-yə görə simmetrik bucaqlar (30° və 60°) eyni məsafə verir." },
    { s: "Top ən yüksək nöqtədə olanda şaquli sürəti nə qədərdir?", v: ["Ən böyükdür", "Sıfırdır", "Başlanğıc sürətə bərabərdir", "Mənfidir"], d: 1, i: "Ən yüksək nöqtədə top artıq qalxmır, hələ enmir: şaquli sürət sıfırdır." },
    { s: "Atılan topun trayektoriyası hansı xəttə bənzəyir?", v: ["Düz xətt", "Çevrə", "Parabola", "Spiral"], d: 2, i: "Hava müqaviməti olmadıqda atılan cisim parabola üzrə hərəkət edir." },
    { s: "Topun uçuşu zamanı onu aşağı çəkən qüvvə hansıdır?", v: ["Sürtünmə", "Ağırlıq qüvvəsi", "Elastiklik qüvvəsi", "Maqnit qüvvəsi"], d: 1, i: "Yer cismi özünə çəkir: ağırlıq qüvvəsi topu aşağı endirir." },
    { s: "Hansı bucaqda top ən hündürə qalxır (sürət eyni)?", v: ["15°", "45°", "60°", "90°"], d: 3, i: "90°-də bütün sürət yuxarı yönəlir, top ən hündürə qalxır, amma irəli getmir." },
    { s: "Hava müqaviməti olmasa, topun üfüqi sürəti uçuş zamanı necə dəyişir?", v: ["Artır", "Azalır", "Dəyişmir", "Sıfır olur"], d: 2, i: "Üfüqi istiqamətdə qüvvə təsir etmir, ona görə üfüqi sürət sabit qalır." },
    { s: "Yerdə sərbəstdüşmə təcili təxminən neçədir?", v: ["1,6 m/s²", "9,8 m/s²", "98 m/s²", "0,98 m/s²"], d: 1, i: "Yer səthində g ≈ 9,8 m/s². Ayda bu təxminən 1,6 m/s²-dir." },
    { s: "Basketbolçu topu səbətə atır. Sürəti artırsa, nə dəyişər?", v: ["Top daha uzağa və hündürə uçar", "Top daha yaxına düşər", "Heç nə dəyişməz", "Top düz xətlə uçar"], d: 0, i: "Başlanğıc sürət artanda həm məsafə, həm hündürlük artır." },
    { s: "Futbolçu topu çox kiçik bucaqla (5°) vurur. Nə olar?", v: ["Top çox hündürə qalxar", "Top tez yerə düşər, az uçar", "Top ən uzağa uçar", "Top geri qayıdar"], d: 1, i: "Kiçik bucaqda şaquli sürət azdır, top havada az qalır." }
  ],
  ph: [
    { s: "pH = 2 olan məhlul hansı mühitdir?", v: ["Güclü turşu", "Neytral", "Zəif qələvi", "Güclü qələvi"], d: 0, i: "pH 7-dən nə qədər kiçikdirsə, mühit bir o qədər turşdur." },
    { s: "pH = 12 olan məhlul hansı mühitdir?", v: ["Turşu", "Neytral", "Qələvi", "Duz"], d: 2, i: "pH 7-dən böyük olanda mühit qələvidir, məsələn sabunlu su." },
    { s: "Universal indikator turşuda adətən hansı rəngə boyanır?", v: ["Qırmızı", "Yaşıl", "Bənövşəyi", "Rəngsiz"], d: 0, i: "Turşuda qırmızı-narıncı, neytralda yaşıl, qələvidə göy-bənövşəyi olur." },
    { s: "Fenolftalein qələvidə hansı rəngə boyanır?", v: ["Rəngsiz qalır", "Moruğu (çəhrayı)", "Sarı", "Göy"], d: 1, i: "Fenolftalein turşu və neytral mühitdə rəngsizdir, qələvidə moruğu rəng alır." },
    { s: "Turşu ilə qələvi qarışanda hansı reaksiya baş verir?", v: ["Yanma", "Neytrallaşma", "Paslanma", "Fotosintez"], d: 1, i: "Turşu + qələvi → duz + su. Buna neytrallaşma reaksiyası deyilir." },
    { s: "Sirkənin pH-ı təxminən neçədir?", v: ["3", "7", "10", "14"], d: 0, i: "Sirkə zəif turşudur (sirkə turşusu), pH-ı təxminən 3-dür." },
    { s: "Mədə şirəsində hansı turşu var?", v: ["Sulfat turşusu", "Xlorid turşusu", "Sirkə turşusu", "Limon turşusu"], d: 1, i: "Mədədə xlorid turşusu (HCl) var, qidanın həzminə kömək edir." },
    { s: "Laboratoriyada naməlum maddəni necə yoxlamaq olar?", v: ["Dadına baxmaqla", "İndikatorla", "Əllə toxunmaqla", "İyləmək üçün yaxına gətirməklə"], d: 1, i: "Laboratoriyada maddələri dadmaq və toxunmaq olmaz. İndikator təhlükəsiz üsuldur." },
    { s: "Qələviyə su əlavə etdikdə pH necə dəyişir?", v: ["Artır", "Azalıb 7-yə yaxınlaşır", "0 olur", "Dəyişmir"], d: 1, i: "Su qələvini durulaşdırır, pH 7-yə yaxınlaşır." }
  ],
  bitki: [
    { s: "Bitki suyu hansı orqanı ilə torpaqdan alır?", v: ["Yarpaq", "Kök", "Çiçək", "Meyvə"], d: 1, i: "Kök suyu və mineral maddələri torpaqdan sorur." },
    { s: "Yarpaqlar niyə yaşıl rəngdədir?", v: ["Boyandığı üçün", "Xlorofil olduğu üçün", "Su çox olduğu üçün", "Günəş yandırdığı üçün"], d: 1, i: "Yaşıl piqment xlorofil işığı tutur və qida hazırlamağa kömək edir." },
    { s: "Bitki işıqda havaya hansı qazı buraxır?", v: ["Karbon qazı", "Oksigen", "Azot", "Hidrogen"], d: 1, i: "Fotosintez zamanı bitki oksigen buraxır, biz də onunla nəfəs alırıq." },
    { s: "Bitki fotosintez üçün havadan hansı qazı götürür?", v: ["Oksigen", "Karbon qazı", "Helium", "Azot"], d: 1, i: "Bitki karbon qazını (CO₂) götürür və ondan qida hazırlayır." },
    { s: "Toxumdan ilk nə çıxır?", v: ["Çiçək", "Meyvə", "Kök (rüşeym kökü)", "Yarpaq və meyvə"], d: 2, i: "Toxum cücərəndə əvvəlcə kök çıxır, sonra gövdə və yarpaqlar." },
    { s: "Bitkini çox soyuq yerə qoysaq nə olar?", v: ["Daha tez böyüyər", "Böyüməsi yavaşlayar və ya donar", "Çiçək açar", "Heç nə olmaz"], d: 1, i: "Bitkiyə uyğun temperatur lazımdır. Soyuqda böyümə dayanır." },
    { s: "Bitki işığa tərəf niyə əyilir?", v: ["Küləkdən", "Daha çox işıq almaq üçün", "Ağır olduğu üçün", "Su axtardığı üçün"], d: 1, i: "Bitki işığa doğru böyüyür ki, qida hazırlamaq üçün çox işıq alsın." },
    { s: "Çiçəkdən sonra bitkidə nə yaranır?", v: ["Kök", "Meyvə və toxum", "Torpaq", "Yalnız yarpaq"], d: 1, i: "Tozlanmadan sonra çiçəkdən meyvə və toxum əmələ gəlir." },
    { s: "Hansı bitki deyil?", v: ["Alma ağacı", "Lalə", "Göbələk", "Buğda"], d: 2, i: "Göbələk bitki deyil: o, ayrıca canlılar aləminə aiddir və fotosintez etmir." }
  ],
  qics: [
    { s: "QİÇS sözünün açılışı hansıdır?", v: ["Qan İnfeksiyası Çox Sürətli", "Qazanılmış İmmun Çatışmazlığı Sindromu", "Qızdırma İltihab Çatışmazlığı Sindromu", "Qan İmmun Çatışmazlığı Səbəbi"], d: 1, i: "QİÇS: Qazanılmış İmmun Çatışmazlığı Sindromu. Onu HİV virusu törədir." },
    { s: "HİV nəyin qısaltmasıdır?", v: ["İnsanın İmmun Çatışmazlığı Virusu", "Hüceyrə İçi Virus", "Həzm İltihabı Virusu", "Hava İlə Keçən Virus"], d: 0, i: "HİV: İnsanın İmmun Çatışmazlığı Virusu." },
    { s: "Antiretrovirus müalicə (ART) nə edir?", v: ["Virusu tamamilə yox edir", "Virusun çoxalmasını dayandırır, CD4 bərpa olunur", "İmmuniteti zəiflədir", "Heç bir təsiri yoxdur"], d: 1, i: "ART virusu sağaltmır, amma çoxalmasını dayandırır. İnsan uzun və sağlam yaşaya bilər." },
    { s: "HİV-in olub-olmadığını necə bilmək olar?", v: ["Görünüşə görə", "Qan analizi (test) ilə", "Temperaturu ölçməklə", "Heç cür bilinmir"], d: 1, i: "HİV illərlə əlamətsiz ola bilər. Yalnız test dəqiq cavab verir." },
    { s: "Ağcaqanad HİV-i ötürə bilərmi?", v: ["Bəli", "Xeyr", "Yalnız yayda", "Yalnız gecə"], d: 1, i: "Ağcaqanad və digər həşəratlar HİV-i ötürmür." },
    { s: "Bunlardan hansı HİV-dən qoruyur?", v: ["Hər dəfə steril (birdəfəlik) iynədən istifadə", "Ortaq ülgüc istifadə etmək", "Yoxlanmamış qan köçürmək", "Ortaq diş fırçası"], d: 0, i: "Steril, birdəfəlik alətlər qan yolu ilə yoluxmanın qarşısını alır." },
    { s: "CD4 hüceyrələri bədəndə hansı işi görür?", v: ["Oksigen daşıyır", "İmmun cavabı idarə edir", "Qanı laxtalandırır", "Qidanı həzm edir"], d: 1, i: "CD4 T-limfositləri immun sistemin “komandiri” kimidir." },
    { s: "HİV-lə yaşayan insanla birlikdə oxumaq, oynamaq təhlükəlidirmi?", v: ["Bəli, çox təhlükəlidir", "Xeyr, gündəlik təmasla keçmir", "Yalnız qış aylarında", "Yalnız eyni partada oturanda"], d: 1, i: "Gündəlik təmas, qucaqlaşma, ortaq qab, hovuz HİV-i ötürmür. Ayrı-seçkilik etmək olmaz." },
    { s: "QİÇS mərhələsində insan niyə tez-tez xəstələnir?", v: ["Çox yediyi üçün", "İmmun sistemi zəiflədiyi üçün", "İdman etdiyi üçün", "Su içdiyi üçün"], d: 1, i: "CD4 azalanda bədən adi infeksiyalara qarşı da müdafiə edə bilmir." },
    { s: "Dünya QİÇS-ə qarşı mübarizə günü nə vaxt qeyd olunur?", v: ["1 dekabr", "8 mart", "1 iyun", "22 aprel"], d: 0, i: "Hər il 1 dekabr Ümumdünya QİÇS-lə Mübarizə Günüdür." }
  ],
  ekosistem: [
    { s: "Qida zəncirində ilk halqa adətən nədir?", v: ["Yırtıcı", "Bitki (istehsalçı)", "Göbələk", "İnsan"], d: 1, i: "Bitkilər Günəş enerjisindən qida hazırlayır, ona görə zəncir onlardan başlayır." },
    { s: "Dovşan nə ilə qidalanır?", v: ["Tülkü ilə", "Ot və bitkilərlə", "Balıqla", "Həşəratla"], d: 1, i: "Dovşan ot yeyən (bitki yeyən) heyvandır." },
    { s: "Tülkülər tamamilə yox olsa, dovşanlara əvvəlcə nə olar?", v: ["Azalar", "Çox artar", "Dəyişməz", "Yırtıcı olar"], d: 1, i: "Yırtıcı olmayanda dovşanlar sürətlə çoxalır, sonra ot çatışmır." },
    { s: "Ot azalanda dovşanlara nə olar?", v: ["Çoxalarlar", "Azalarlar", "Tülkü yeyərlər", "Dəyişməz"], d: 1, i: "Qida azalanda şikar populyasiyası da azalır." },
    { s: "Populyasiya nədir?", v: ["Müxtəlif növlərin toplusu", "Eyni yerdə yaşayan eyni növ canlılar", "Yalnız bitkilər", "Bir heyvan"], d: 1, i: "Məsələn, bir meşədəki bütün dovşanlar bir populyasiyadır." },
    { s: "Ölmüş bitki və heyvanları kim parçalayır?", v: ["Yırtıcılar", "Parçalayıcılar (bakteriya, göbələk)", "Quşlar", "Heç kim"], d: 1, i: "Parçalayıcılar qalıqları torpağa qaytarır, bitkilər yenə onlardan istifadə edir." },
    { s: "Bunlardan hansı yırtıcıdır?", v: ["Dovşan", "İnək", "Canavar", "Keçi"], d: 2, i: "Canavar başqa heyvanları ovlayır, yəni yırtıcıdır." },
    { s: "Ekosistemdə tarazlıq niyə vacibdir?", v: ["Vacib deyil", "Bütün növlər birlikdə yaşaya bilsin deyə", "Yalnız yırtıcılar üçün", "Yalnız bitkilər üçün"], d: 1, i: "Bir növ çox artsa və ya yox olsa, bütün zəncir pozulur." },
    { s: "Ot → çəyirtkə → qurbağa → ilan. Burada yırtıcı-şikar cütü hansıdır?", v: ["Ot və ilan", "Qurbağa və çəyirtkə", "Çəyirtkə və ilan", "Ot və qurbağa"], d: 1, i: "Qurbağa çəyirtkəni yeyir: qurbağa yırtıcı, çəyirtkə şikardır." }
  ],
  kesrler: [
    { s: "3/8 kəsrində məxrəc hansıdır?", v: ["3", "8", "11", "5"], d: 1, i: "Məxrəc kəsr xəttinin altındakı ədəddir: 8." },
    { s: "Hansı kəsr 1/2-yə bərabərdir?", v: ["2/3", "3/6", "1/3", "2/5"], d: 1, i: "3/6-nı 3-ə ixtisar etsək, 1/2 alınır." },
    { s: "Hansı kəsr daha böyükdür: 3/7 yoxsa 5/7?", v: ["3/7", "5/7", "Bərabərdir", "Bilmək olmaz"], d: 1, i: "Məxrəclər eynidirsə, surəti böyük olan kəsr böyükdür." },
    { s: "1/4 + 2/4 neçədir?", v: ["3/8", "3/4", "2/4", "1/2"], d: 1, i: "Məxrəclər eynidir: surətləri toplayırıq, 1 + 2 = 3, cavab 3/4." },
    { s: "Bütöv 6 bərabər hissəyə bölünüb, 6 hissənin hamısı götürülüb. Bu nəyə bərabərdir?", v: ["0", "1", "6", "1/6"], d: 1, i: "6/6 = 1, yəni bütövün hamısı." },
    { s: "Sinifdə 20 şagird var, 1/4-i qızdır. Neçə qız var?", v: ["4", "5", "10", "16"], d: 1, i: "20-ni 4-ə bölürük: 20 : 4 = 5." },
    { s: "Hansı kəsr ən kiçikdir?", v: ["1/2", "1/3", "1/8", "1/5"], d: 2, i: "Surət eyni (1) olanda məxrəci böyük olan kəsr kiçikdir: 1/8." },
    { s: "Saatın 1/2-si neçə dəqiqədir?", v: ["15 dəqiqə", "30 dəqiqə", "45 dəqiqə", "50 dəqiqə"], d: 1, i: "1 saat = 60 dəqiqə, yarısı 30 dəqiqədir." },
    { s: "4/8 kəsrini ixtisar edin.", v: ["2/3", "1/2", "1/4", "4/1"], d: 1, i: "Surət və məxrəci 4-ə bölürük: 4/8 = 1/2." }
  ],
  fesiller: [
    { s: "Yer öz oxu ətrafında bir dəfə neçə saata fırlanır?", v: ["12 saat", "24 saat", "365 saat", "7 saat"], d: 1, i: "Yer öz oxu ətrafında təxminən 24 saata bir dövr edir: bu, bir sutkadır." },
    { s: "Yer Günəş ətrafında bir dəfə nə qədər vaxta fırlanır?", v: ["Bir ay", "Bir gün", "Təxminən 365 gün (bir il)", "10 il"], d: 2, i: "Yerin Günəş ətrafında bir tam dövrü təxminən 365 gündür." },
    { s: "Yerin oxu orbit müstəvisinə perpendikulyar xəttə nisbətən neçə dərəcə maildir?", v: ["0°", "10°", "23,5°", "90°"], d: 2, i: "Yer oxu təxminən 23,5° maildir, fəsillər buna görə yaranır." },
    { s: "Bakıda yay olanda Cənubi yarımkürədə (məs. Avstraliyada) hansı fəsildir?", v: ["Yay", "Qış", "Yaz", "Payız"], d: 1, i: "Yarımkürələrdə fəsillər tərsinədir: bizdə yay olanda Avstraliyada qış olur." },
    { s: "Bakıda ən qısa gün hansı aydadır?", v: ["İyun", "Mart", "Dekabr", "Avqust"], d: 2, i: "Şimal yarımkürəsində ən qısa gün 21–22 dekabrda olur." },
    { s: "Gecə ilə gündüzün bərabər olduğu günlər necə adlanır?", v: ["Gecə-gündüz bərabərliyi", "Gündönümü", "Tutulma", "Ay fazası"], d: 0, i: "Mart və sentyabrda (təxminən 21–23) gecə ilə gündüz bərabər olur." },
    { s: "Günəş hansı tərəfdən çıxır?", v: ["Qərbdən", "Şərqdən", "Şimaldan", "Cənubdan"], d: 1, i: "Yer qərbdən şərqə fırlandığı üçün Günəş şərqdən çıxır, qərbdə batır." },
    { s: "Ekvatorda fəsillər necədir?", v: ["Çox sərt qış olur", "İl boyu isti, fəsil fərqi azdır", "Yalnız qış olur", "Yarım il gecədir"], d: 1, i: "Ekvatorda Günəş il boyu yüksəkdə olur, ona görə həmişə istidir." },
    { s: "Qütb gecəsi harada olur?", v: ["Ekvatorda", "Qütblərə yaxın ərazilərdə", "Bakıda", "Səhrada"], d: 1, i: "Qütb yaxınlığında qışda Günəş bir neçə gün, hətta aylarla çıxmır." }
  ],
  robot: [
    { s: "Robot şərqə baxır. “Sola dön” əmrindən sonra hara baxacaq?", v: ["Cənuba", "Şimala", "Qərbə", "Şərqə"], d: 1, i: "Şərqə baxarkən sol tərəf şimaldır." },
    { s: "Robot şimala baxır. İki dəfə “sağa dön” desək, hara baxacaq?", v: ["Şərqə", "Qərbə", "Cənuba", "Şimala"], d: 2, i: "İki dəfə sağa dönmək 180° dönməkdir: şimaldan cənuba." },
    { s: "Proqramda səhv tapıb düzəltməyə nə deyilir?", v: ["Yükləmə", "Sazlama (debugging)", "Çap", "Silmə"], d: 1, i: "Proqramdakı səhvi tapıb düzəltmək sazlama (ingiliscə debugging) adlanır." },
    { s: "“Təkrarla 3 dəfə: irəli, sağa dön” proqramında robot neçə addım irəli gedir?", v: ["1", "2", "3", "6"], d: 2, i: "Hər təkrarda 1 addım irəli: 3 təkrar = 3 addım." },
    { s: "Alqoritmdə addımların ardıcıllığı dəyişsə nə olar?", v: ["Heç nə", "Nəticə dəyişə bilər", "Proqram qısalır", "Robot sürətlənir"], d: 1, i: "Ardıcıllıq vacibdir: “dön, sonra get” ilə “get, sonra dön” fərqli nəticə verir." },
    { s: "Hansı gündəlik alqoritmdir?", v: ["Göy rəngi", "Çay dəmləmək qaydası", "Pişik", "Kitab"], d: 1, i: "Çay dəmləmək ardıcıl addımlardır: su qaynat, çayı qoy, dəmlə, süz." },
    { s: "“Əgər qarşıda divar varsa, dön” əmri necə adlanır?", v: ["Dövr", "Şərt", "Dəyişən", "Çap"], d: 1, i: "“Əgər ... onda ...” şərt əmridir: robot vəziyyətə görə qərar verir." },
    { s: "Robot 4 dəfə “sağa dön” əmrini yerinə yetirsə, hara baxar?", v: ["Əvvəlki istiqamətə", "Tərs istiqamətə", "Sağa", "Sola"], d: 0, i: "4 × 90° = 360°: robot tam dövr edib əvvəlki istiqamətə qayıdır." },
    { s: "Kvadrat çəkmək üçün ən qısa proqram hansıdır?", v: ["İrəli, sağa dön (1 dəfə)", "Təkrarla 4 dəfə: irəli, sağa dön", "Sağa dön × 4", "İrəli × 4"], d: 1, i: "Kvadratın 4 tərəfi və 4 küncü var: hər dəfə irəli get və dön." }
  ],
  sulfat: [
    { s: "Sulfat turşusunun formulu hansıdır?", v: ["HCl", "H₂SO₄", "HNO₃", "H₂CO₃"], d: 1, i: "Sulfat turşusu: H₂SO₄ (2 hidrogen, 1 kükürd, 4 oksigen)." },
    { s: "Sink seyreltilmiş sulfat turşusu ilə reaksiyaya girəndə hansı qaz ayrılır?", v: ["Oksigen", "Hidrogen", "Karbon qazı", "Xlor"], d: 1, i: "Zn + H₂SO₄ → ZnSO₄ + H₂↑. Hidrogen qabarcıqlar şəklində ayrılır." },
    { s: "Mis seyreltilmiş sulfat turşusu ilə reaksiyaya girirmi?", v: ["Bəli, hidrogen ayrılır", "Xeyr, mis hidrogendən sonra gəlir", "Bəli, partlayır", "Bəli, ağ çöküntü alınır"], d: 1, i: "Mis fəallıq sırasında hidrogendən sağdadır, seyreltilmiş turşudan hidrogeni sıxışdıra bilmir." },
    { s: "BaCl₂ məhlulu sulfat turşusuna əlavə edildikdə nə müşahidə olunur?", v: ["Göy məhlul", "Ağ çöküntü (BaSO₄)", "Qaz qabarcıqları", "Heç nə"], d: 1, i: "BaSO₄ suda həll olmur, ağ çöküntü verir. Bu, sulfat ionunun keyfiyyət reaksiyasıdır." },
    { s: "CuO (qara ovuntu) sulfat turşusunda həll olanda məhlul hansı rəngə boyanır?", v: ["Göy", "Qırmızı", "Rəngsiz", "Qara"], d: 0, i: "CuO + H₂SO₄ → CuSO₄ + H₂O. Mis(II) sulfat məhlulu göy rəngdədir." },
    { s: "Soda (Na₂CO₃) sulfat turşusu ilə reaksiyada hansı qaz ayrılır?", v: ["Hidrogen", "Karbon qazı (CO₂)", "Kükürd qazı", "Oksigen"], d: 1, i: "Na₂CO₃ + H₂SO₄ → Na₂SO₄ + H₂O + CO₂↑. Köpüklənmə olur." },
    { s: "NaOH və H₂SO₄ arasındakı reaksiya hansı növdür?", v: ["Neytrallaşma", "Parçalanma", "Yanma", "Əvəzetmə"], d: 0, i: "Qələvi + turşu → duz + su: 2NaOH + H₂SO₄ → Na₂SO₄ + 2H₂O." },
    { s: "Qatı sulfat turşusu şəkərə töküləndə niyə qara kütlə (kömür) alınır?", v: ["Şəkər yanır", "Turşu şəkərdən suyu çəkir (su çəkici)", "Şəkər əriyir", "Turşu qaralır"], d: 1, i: "Qatı H₂SO₄ güclü su çəkicidir: C₁₂H₂₂O₁₁ → 12C + 11H₂O." },
    { s: "Qatı sulfat turşusunu suda necə durulaşdırmaq lazımdır?", v: ["Suyu turşuya tökmək", "Turşunu nazik axınla suya tökmək", "İkisini birdən tökmək", "Qızdırıb qarışdırmaq"], d: 1, i: "Qayda: “turşunu suya tök, suyu turşuya yox!” Əks halda turşu sıçrayıb yandırar." },
    { s: "Dəmir soyuq qatı sulfat turşusunda niyə həll olmur?", v: ["Dəmir qızıldır", "Səthində qoruyucu təbəqə yaranır (passivləşmə)", "Turşu zəifdir", "Dəmir maqnitdir"], d: 1, i: "Soyuq qatı H₂SO₄ dəmiri və alüminiumu passivləşdirir, ona görə turşu dəmir çənlərdə daşınır." },
    { s: "Mis qatı sulfat turşusu ilə qızdırılanda hansı qaz ayrılır?", v: ["Hidrogen", "Kükürd dioksid (SO₂)", "Karbon qazı", "Oksigen"], d: 1, i: "Cu + 2H₂SO₄(qatı) → CuSO₄ + SO₂↑ + 2H₂O. SO₂ kəskin iyli qazdır." },
    { s: "Maqnezium seyreltilmiş sulfat turşusunda sinkdən necə reaksiya verir?", v: ["Daha zəif", "Daha sürətli, çox qaz və istilik", "Heç reaksiya vermir", "Eyni sürətlə"], d: 1, i: "Maqnezium sinkdən fəaldır: daha çox qabarcıq ayrılır, məhlul qızır." }
  ],
  qicsyol: [
    { s: "HİV hansı yolla keçə bilər?", v: ["Əl sıxanda", "Ortaq, steril olmayan iynə ilə", "Hovuzda üzəndə", "Eyni qabdan yeyəndə"], d: 1, i: "HİV qan vasitəsilə keçir: steril olmayan iynə, ülgüc, yoxlanmamış qan təhlükəlidir." },
    { s: "Hansı halda HİV KEÇMİR?", v: ["Ortaq iynə", "Yoxlanmamış qan köçürmə", "Qucaqlaşma", "Müalicəsiz anadan körpəyə"], d: 2, i: "Qucaqlaşma, öpüşmə, ortaq tualet və qab HİV-i ötürmür." },
    { s: "Ağcaqanad dişləməsi HİV-i ötürə bilərmi?", v: ["Bəli", "Xeyr", "Yalnız yayda", "Yalnız uşaqlara"], d: 1, i: "HİV həşəratın bədənində yaşaya və çoxala bilmir." },
    { s: "Bərbərdə və manikürdə nəyə diqqət etmək lazımdır?", v: ["Rəngə", "Alətlərin steril və ya birdəfəlik olmasına", "Musiqiyə", "Heç nəyə"], d: 1, i: "Qanla çirklənə bilən alətlər steril olmalıdır." },
    { s: "HİV-li ana körpəsini necə qoruya bilər?", v: ["Heç cür", "Hamiləlikdə müalicə (ART) qəbul etməklə", "Çox yeməklə", "İdmanla"], d: 1, i: "Müalicə alan anadan körpəyə yoluxma riski 1%-dən aşağı düşür." },
    { s: "HİV-lə yaşayan sinif yoldaşına necə davranmalıyıq?", v: ["Ondan uzaq durmalıyıq", "Hamı ilə olduğu kimi, hörmətlə", "Onunla oynamamalıyıq", "Başqalarına danışmalıyıq"], d: 1, i: "Gündəlik təmas təhlükəsizdir. Ayrı-seçkilik və sirr yaymaq olmaz." },
    { s: "Ortaq diş fırçası və ülgüc niyə istifadə edilməməlidir?", v: ["Gözəl deyil", "Üzərində qan qala bilər", "Tez xarab olur", "Bahadır"], d: 1, i: "Diş əti və dəri kəsiləndə alətdə qan qala bilər. Şəxsi gigiyena əşyaları ortaq olmur." },
    { s: "HİV testini harada etmək olar?", v: ["Yalnız xaricdə", "Poliklinikada, QİÇS mərkəzində (anonim və pulsuz)", "Apteklərdə dad ilə", "Heç yerdə"], d: 1, i: "Azərbaycanda Respublika QİÇS Mərkəzində və bölgə kabinetlərində test anonim və pulsuzdur." },
    { s: "Qan donoru olmaq HİV yoluxması üçün təhlükəlidirmi?", v: ["Bəli", "Xeyr, hər dəfə yeni birdəfəlik iynə istifadə olunur", "Yalnız qışda", "Yalnız uşaqlar üçün"], d: 1, i: "Qan verəndə steril birdəfəlik sistem istifadə olunur." }
  ]
};
