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
