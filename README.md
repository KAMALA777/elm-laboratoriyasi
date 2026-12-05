# Elm Laboratoriyası

Azərbaycan dilində pulsuz, inklüziv interaktiv virtual laboratoriya: 6 fənn, 11 simulyator, əlçatanlıq paneli, Google ilə giriş.
Hazırlayan: **AiLab** komandası (Vəliyeva Kəmalə, Ləman Səmadzadə, Aytəkin Məhərrəmli).
Texnologiya: HTML + CSS + vanilla JavaScript (build yoxdur), Supabase (baza, Google girişi, Realtime), Vercel (yayım).

## Fayllar

| Fayl | Nə edir |
|---|---|
| `index.html` + `js/home.js` | Ana səhifə: məqsəd, 3 addım, axtarış, filtrlər, sıralama, canlı “Ən çox açılanlar” |
| `sim.html` + `js/sim-page.js` | Simulyator səhifəsi: sadə rejim, seçilmişlər, şəkil, link, tam ekran, bələdçi, tapşırıqlar, mini-test |
| `js/sims/*.js` | 11 simulyator: ohm, atis, ph, bitki, qics, qicsyol, ekosistem, kesrler, fesiller, robot, sulfat |
| `js/sual-banki.js` | Mini-testlər üçün əlavə sual bankı: test hər dəfə fərqli 5 sual seçir |
| `js/tercume.js` | Səsli oxuma üçün ingilis və rus tərcümələri |
| `nitq.html` + `js/nitq.js` | Loqopedik və psixoloji testlər, nitq simulyatorları |
| `js/sim-kit.js` | Simulyatorlar üçün ortaq alətlər (kətan, sürgü, düymə, sözlü təsvir) |
| `js/data.js` | Bütün məzmun: fənlər, simulyatorların mətnləri, tapşırıqlar, test sualları, inklüziv bələdçi |
| `js/elcatanliq.js` | Əlçatanlıq paneli: şrift, kontrast, qaranlıq rejim, disleksiya, sadə rejim, bələdçi, sakit rejim, səsli oxuma |
| `js/layout.js` | Menyu, giriş düyməsi, yol göstəricisi, altlıq, bildirişlər, “Mən kiməm?” sualı |
| `js/db.js` | Supabase ilə bütün əlaqə |
| `js/config.js` | Supabase URL və **anon public** açar (yalnız bunlar!) |
| `autizm.html` + `js/autizm.js` + `js/autizm-data.js` | Autizm spektri üçün 4 xüsusi simulyator: addım-addım, “İndi / Sonra” lövhəsi, istəyə bağlı səs, fasilə, ulduz |
| `muellim.html` + `js/muellim.js` | Müəllim studiyası: təsdiq istəmək, simulyator hazırlamaq, mənbə əlavə etmək, admin yoxlamasına göndərmək |
| `tsim.html` + `js/tsim.js` | Müəllimin hazırladığı simulyatoru oynatmaq (yalnız admin təsdiqindən sonra hamıya açıqdır) |
| `js/addim-sim.js` | Addım-addım simulyator mühərriki (autizm və müəllim simulyatorları üçün ortaq) |
| `js/menbeler.js` | Mənbələr: PDF, şəkil, video, YouTube, TRIMS və e-dərslik linki, mətn; yoxlama və göstərmə |
| `inkluziv.html`, `vereq.html`, `hesab.html`, `haqqimizda.html`, `admin.html` | Digər səhifələr |
| `supabase/schema.sql` | Bazanın sxemi |
| `supabase/qoruma-yenilemesi.sql` | Sayğac və test balı üçün əlavə qorunma |
| `supabase/muellim-simulyatorlari.sql` | Müəllim müraciətləri, müəllim simulyatorları, admin təsdiqi və “menbeler” fayl qovluğu (Storage) |
| `vercel.json` | Təhlükəsizlik başlıqları (CSP və s.). Yeni xarici skript və ya şəkil ünvanı əlavə etsəniz, buraya da yazın |

## Kompüterdə yoxlamaq

```
npx serve
```
Sonra brauzerdə `http://localhost:3000` açın. `config.js` boş olsa da sayt işləyir, yalnız giriş və sayğac “baza qoşulmayıb” göstərir.

## Supabase və Google girişi

1. supabase.com → layihəniz → **SQL Editor** → `supabase/schema.sql` faylını yapışdırıb **Run** edin. (İstəsəniz `supabase/elave-netice-silme.sql`-i də işə salın, “Tarixçəni təmizlə” düyməsi üçün.) Sonra `supabase/qoruma-yenilemesi.sql`-i də işə salın: sayğacı və test ballarını saxtalaşdırmaqdan qoruyur. Yeni simulyator əlavə edəndə onun id-sini bu fayldakı siyahıya da yazın.
2. Google Cloud-da OAuth client (Web application) yaradın. **Authorized redirect URI:** `https://<SUPABASE-LAYIHE>.supabase.co/auth/v1/callback`.
3. Supabase → **Authentication → Providers → Google**: Client ID və Client Secret yazın. Secret yalnız Supabase panelində qalır, koda yazılmır.
4. Supabase → **Authentication → URL Configuration**:
   - Site URL: `https://<sizin-sayt>.vercel.app`
   - Redirect URLs: `https://<sizin-sayt>.vercel.app/**` və `http://localhost:3000/**`
5. `js/config.js` faylına **Project URL** və **anon public** açarı yazın (Project Settings → API).
6. Admin olmaq üçün SQL Editor-də: `insert into public.admins (user_id) select id from auth.users where email = 'sizin@gmail.com';`
7. Müəllim simulyatorları üçün `supabase/muellim-simulyatorlari.sql`-i ən sonda işə salın (təkrar işə salmaq təhlükəsizdir). O, “menbeler” adlı **gizli** Storage qovluğunu da özü yaradır.

### Müəllim necə simulyator hazırlayır?

1. Müəllim Google ilə daxil olur, “Hesabım”da rolunu **Müəllim** seçir.
2. “Müəllim studiyası” (`muellim.html`) səhifəsində **“📨 Müəllim kimi təsdiq istə”** düyməsini basır.
3. Admin `admin.html`-də müraciəti təsdiqləyir. Şagird simulyator hazırlaya bilməz: bu qayda bazada (RLS) qorunur, yalnız düymədə yox.
4. Müəllim simulyatoru və mənbələri hazırlayıb **“Paylaşmağa göndər”** basır. Admin yoxlayıb təsdiqləyir və ya səbəb yazıb geri qaytarır. Təsdiqə qədər simulyatoru və yüklənmiş faylları yalnız müəllim özü və admin görür.

> `service_role` açarını və Google Client Secret-i heç vaxt heç bir fayla yazmayın.

## Vercel-də yayım

1. Layihəni GitHub reposuna yükləyin.
2. vercel.com → **Add New… → Project** → reponu seçin.
3. Framework Preset **Other**, Build Command **boş**, Output Directory **boş** → **Deploy**.
4. Alınan ünvanı Supabase-in **URL Configuration** bölməsinə əlavə edin (yuxarıda 4-cü addım).
5. Sonrakı dəyişikliklər: `git push` → Vercel avtomatik yeniləyir.

## Bazanın işləməsini göstərmək

1. İki cihazda ana səhifəni açın. Birində simulyatoru açın: digərində “Ən çox açılanlar” sayğacı canlı artır.
2. Google ilə daxil olun, mini-testi həll edin: nəticə “Hesabım”da görünür.
3. Böyük şrift seçin, çıxıb yenidən daxil olun: ayar yadda qalıb.
