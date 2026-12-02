# Təhvil qeydi

Sınaqda nə gördük?
- Telefonda tapşırıq qutucuqları (24 px), test variantları (22 px) və altlıq keçidləri (24 px) 44 pikseldən kiçik idi.
- Simulyatorun şəkli üzərində barmaqla səhifəni aşağı sürüşdürmək olmurdu.
- Kəsrlər simulyatorunda bələdçinin 3-cü addımı səhv düyməni ("Dairə") vurğulayırdı.
- Baxış sayğacını hər kəs uydurma simulyator adı ilə artıra bilirdi, test balı cəmdən böyük yazıla bilirdi.
- Supabase kitabxanası versiyasız yüklənirdi, təhlükəsizlik başlıqları yox idi.
- Kəsrlərdə iki sürgünün adı eyni idi, pH-da iki "Sıfırla" düyməsi var idi, axtarış sahəsinin fokusu zəif görünürdü.

Nəyi dəyişdirdik?
- Bütün qutucuqları, test variantlarını və keçidləri ən azı 44 px etdik.
- Sürüşmə yalnız pH-ın sadə rejimində (maddəni stəkana sürüşdürmək üçün) bağlı qalır.
- Bələdçini düzəltdik, sürgülərə fərqli adlar verdik, pH-dakı ikinci düymənin adını "Stəkanı təzələ" etdik.
- `supabase/qoruma-yenilemesi.sql`: sayğac yalnız mövcud 9 simulyator üçün işləyir, test balı 0 ilə cəm arasında olmalıdır.
- Supabase kitabxanasının versiyası sabitləndi (SRI yoxlaması ilə), `vercel.json`-a təhlükəsizlik başlıqları əlavə olundu.
- Kitabxana yüklənməyəndə (məs. məktəb şəbəkəsi bloklayanda) aydın mesaj çıxır.
- Girişsiz "Seçilmişlərə əlavə et" basılanda əvvəlcə soruşulur.

Dəyişikliyi necə yoxladıq?
- 9 simulyatorun hamısını normal və sadə rejimdə 360 px enində telefon ekranında brauzerdə açıb sınadıq: JavaScript xətası yoxdur, ekran yana daşmır.

---

# Təhvil qeydi 2: İnklüziv təhsil bölməsi

Nə gördük?
- Ehtiyac kartları yalnız mətnlə məsləhət verirdi: ayarları uşaq və ya valideyn özü bir-bir axtarıb açmalı idi.
- Autizm kartında “sakit rejimdə səs yoxdur” yazılmışdı, amma robotun səsli addımları sakit rejimdə də danışırdı.
- Oxuma və öyrənmə çətinliyi olan uşaqlar üçün çətin sözlərin sadə izahı yox idi.
- Autizm spektri üçün dərsin addımlarını əvvəlcədən göstərən vizual cədvəl yox idi.
- Müəllim üçün sinifdə necə uyğunlaşdırmaq (təqdimat, iştirak, qiymətləndirmə) barədə məsləhət yox idi.

Nəyi dəyişdirdik?
- Hər ehtiyac kartına “⚙️ Bu ayarları aç” düyməsi: uyğun ayarlar bir kliklə açılır, açıq olanda düymə “✔ Ayarlar açıqdır” göstərir.
- Səhifənin başında hazırda açıq olan ayarlar yazılır və “↺ Ayarları sıfırla” düyməsi var.
- Hər ehtiyac kartına “Sinifdə nə edim?” məsləhəti əlavə olundu. DEHB, autizm, motor və öyrənmə çətinliyi üçün simulyator keçidləri sadə rejimdə açılır.
- Sakit rejimdə avtomatik səs (robotun səsli addımları) artıq çıxmır, mətn ekranda qalır.
- “📚 Sadə lüğət”: 19 əsas söz sadə dillə, 🔊 ilə dinləmək və axtarış imkanı ilə, hər söz öz simulyatoruna keçid verir.
- “🗓️ Mənim planım”: 6 şəkilli addımdan ibarət vizual cədvəl, ayrıca çap olunur.
- Müəllim və valideyn bələdçisi: “Təqdimat / İştirak / Qiymətləndirmə” kartları və “Valideyn üçün: evdə” məsləhətləri.
- Səhifədaxili menyu, sadə simulyator kartlarında fənn və sinif etiketi, bütün düymə və keçidlər ən azı 44 px.

Dəyişikliyi necə yoxladıq?
- Səhifəni 360 px telefon və 1280 px kompüter ekranında brauzerdə açdıq: xəta yoxdur, ekran yana daşmır, 44 px-dən kiçik düymə yoxdur.
- “Görmə çətinliyi” düyməsi şrifti 150%, kontrastı və səsli oxumanı açdı, “Ayarları sıfırla” hamısını bağladı.
- Lüğətdə “cereyan” (hərfsiz) yazanda “Cərəyan” tapıldı.
- Çap görünüşündə yalnız vizual cədvəl çıxır.
- DEHB ayarları ilə robot simulyatoru sadə rejimdə, bələdçi ilə açıldı və sakit rejimdə danışmadı.

---

# Təhvil qeydi 3: Autizm üçün xüsusi simulyatorlar

Nə gördük?
- Saytdakı simulyatorlarda çoxlu düymə, sürgü və hərəkətli şəkil var. Autizm spektrində olan uşaq üçün bu, gözlənilməz və yorucu ola bilər, sadə rejim də hələ bir neçə idarəetmə göstərir.

Nəyi dəyişdirdik?
- Yeni `autizm.html` səhifəsi və 4 xüsusi simulyator: 🌷 Toxumdan çiçəyə (biologiya), 💡 Lampanı yandır (fizika), 💧 Su: buz, maye, buxar (fizika), 🌗 Gecə və gündüz (coğrafiya).
- Hər simulyatorda: bütün addımlar əvvəlcədən şəkillə görünür (✓ bitdi / ● indi / sonra), “İNDİ / SONRA” lövhəsi, hər dəfə yalnız bir böyük əsas düymə.
- Sakit dizayn: yanıb-sönmə, qəfil hərəkət və avtomatik səs yoxdur. Səs “🔈 Səs” düyməsi ilə açılır və seçim yadda qalır.
- “⏸ Fasilə” düyməsi sakit fasilə ekranı açır (yavaş nəfəs dairəsi, sakit rejimdə hərəkətsiz). Vaxt məhdudiyyəti yoxdur, “← Geri” ilə əvvəlki addıma qayıtmaq olur.
- Sonda ⭐ mükafat, əsas elmi fikir və “Necə hiss edirsən?” sualı (cavab heç yerdə saxlanılmır). Ulduzlar yalnız bu cihazda sayılır.
- İnklüziv bölməyə “🧩 Autizm üçün xüsusi simulyatorlar” hissəsi, autizm ehtiyac kartına keçid əlavə olundu.

Dəyişikliyi necə yoxladıq?
- 360 px telefon ekranında 4 simulyatorun hamısı əvvəldən sona keçildi: xəta yoxdur, ekran yana daşmır, 44 px-dən kiçik düymə yoxdur.
- Səs bağlı olanda heç nə danışmadı, açanda danışdı. Fasilə pəncərəsi açıldı və bağlananda fokus “Fasilə” düyməsinə qayıtdı.
- “Geri” ilə qayıdıb yenidən bitirəndə ikinci ulduz verilmədi.

# Təhvil qeydi 4: Müəllim simulyatorları, admin icazəsi və mənbələr

Nə gördük?
- Simulyatorları yalnız biz hazırlaya bilirdik. Müəllimlər öz dərsləri üçün simulyator istəyir, amma hər kəs hazırlasa, yoxlanmamış məzmun şagirdlərə çata bilər.

Nəyi dəyişdirdik?
- Yeni “Müəllim studiyası” (`muellim.html`): müəllim təsdiq istəyir, admin icazə verir. Şagird simulyator hazırlaya bilmir: bu, bazada (RLS) qorunur.
- Müəllim addım-addım simulyator hazırlayır (2–8 addım) və “Paylaşmağa göndər” basır. Admin təsdiqləmədən heç kim görmür, geri qaytaranda səbəb yazmalıdır.
- Mənbələr (ən çox 10): PDF (20 MB), şəkil (5 MB), video (50 MB), YouTube linki, TRIMS və e-dərslik kitab linki, kopyalanmış mətn (5000 simvol). Fayllar gizli qovluqda saxlanılır, təsdiqdən sonra yalnız müvəqqəti (1 saatlıq) linklə açılır. SVG qəbul edilmir.
- Ana səhifədə “Müəllimlərdən” bölməsi təsdiqlənmiş simulyatorları göstərir.

Bilərəkdən etdiyimiz istisnalar
- Tapşırıqda “sərbəst mətn yoxdur” qaydası var idi. Müəllim simulyatorları sərbəst mətndir, ona görə hər biri admin yoxlamasından keçir.
- TRIMS və e-dərslik saytlarından kitabı avtomatik götürmürük, yalnız link saxlayırıq. Dəqiq domenləri yoxlaya bilmədiyimiz üçün linkdə yalnız “https://” tələb olunur, domen yoxlanmır.
- YouTube videosu məxfilik üçün düyməyə basanda yüklənir (youtube-nocookie).
- Hesab silinəndə müəllimin yüklədiyi fayllar Storage-dən avtomatik silinmir. Simulyatoru “Sil” düyməsi ilə silmək faylları da silir.

Dəyişikliyi necə yoxladıq?
- Bazanın qaydaları ayrıca Postgres-də 22 testlə yoxlandı: şagird yaza bilmir, təsdiqsiz simulyatoru və faylı başqası görmür, səhv link və ölçü qəbul edilmir.
- 360 px telefon ekranında bütün yol keçildi: müraciət → admin icazəsi → 5 mənbə ilə simulyator → göndərmə → admin təsdiqi → qonaq oynadı. Xəta yoxdur, ekran yana daşmır, 44 px-dən kiçik düymə yoxdur. Mətnə yazılan HTML kodu işləmədi.

Əlavə: “Simulyator hazırla” hamıya görünür
- Menyuya hamı üçün “Simulyator hazırla” bəndi əlavə olundu. Qonaq və şagird ora daxil olanda studiya açılmır: “Simulyatoru yalnız müəllimlər hazırlaya bilər” mesajı və hazır simulyatorlara keçid görünür. Qadağa yenə bazada (RLS) qorunur.
- Menyuda 6 bənd olduğu üçün 1240 px-dən dar ekranlarda və böyük şriftdə menyu “☰ Menyu” düyməsinə yığılır. 360, 1024, 1280 və 1800 px-də yoxlandı: başlıq daşmır.
