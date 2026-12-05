// Bu fayl Supabase ilə bütün əlaqəni idarə edir: Google ilə giriş, profil, seçilmişlər, test nəticələri, ayarlar, sayğac və admin statistikası.
// config.js boşdursa, sayt bazasız işləyir: bütün funksiyalar sakitcə boş nəticə qaytarır.
(function () {
  var cfg = window.ELM_CONFIG || {};
  var client = null;
  try {
    if (cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY && window.supabase && window.supabase.createClient) {
      client = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);
    }
  } catch (e) { client = null; console.warn("Supabase qoşulmadı:", e); }

  var cariIstifadeci = null; // yaddaşda saxlanılan cari istifadəçi

  // Baza niyə qoşulmayıb? "config": config.js boşdur; "kitabxana": Supabase kitabxanası internetdən yüklənmədi
  // (məsələn, məktəb şəbəkəsi CDN-i bağlayıb). Bu iki halda istifadəçiyə fərqli mesaj göstərilir.
  var sebeb = client ? null : (!(cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY) ? "config" : "kitabxana");
  function qosulmaMesaji() {
    return sebeb === "kitabxana"
      ? "Bazaya qoşulmaq alınmadı: internet bağlantısını yoxlayın və ya başqa şəbəkədən cəhd edin. Simulyatorlar yenə də işləyir."
      : "Baza hələ qoşulmayıb. Simulyatorlar yenə də işləyir.";
  }

  var DB = {
    hazir: !!client,
    sebeb: sebeb,
    qosulmaMesaji: qosulmaMesaji,
    client: client,

    // Cari istifadəçini qaytarır (daxil olmayıbsa null)
    istifadeci: async function () {
      if (!client) return null;
      try {
        var r = await client.auth.getSession();
        cariIstifadeci = r.data.session ? r.data.session.user : null;
      } catch (e) { cariIstifadeci = null; }
      return cariIstifadeci;
    },
    cari: function () { return cariIstifadeci; },

    // "Google ilə daxil ol": istifadəçi Google səhifəsinə gedir və eyni səhifəyə qayıdır
    googleIleDaxil: async function () {
      if (!client) { window.toast && toast(qosulmaMesaji(), "xeta"); return; }
      sessionStorage.setItem("elm_giris_gozle", "1");
      var r = await client.auth.signInWithOAuth({
        provider: "google",
        // Qayıdış ünvanı: cari səhifə (# hissəsi olmadan). Supabase Redirect URLs-də "https://sayt.vercel.app/**" yazılmalıdır
        options: { redirectTo: window.location.origin + window.location.pathname + window.location.search }
      });
      if (r.error) toast("Giriş alınmadı: " + r.error.message, "xeta");
    },

    cixis: async function () {
      if (client) await client.auth.signOut();
      window.location.href = "index.html";
    },

    girisDeyisende: function (fn) {
      if (client) client.auth.onAuthStateChange(function (_e, session) { fn(session ? session.user : null, _e); });
    },

    // ---- Profil ----
    profil: async function () {
      if (!client || !cariIstifadeci) return null;
      var r = await client.from("profiles").select("*").eq("id", cariIstifadeci.id).maybeSingle();
      return r.error ? null : r.data;
    },
    sonGirisYaz: async function () {
      if (!client || !cariIstifadeci) return;
      await client.from("profiles").update({ last_login: new Date().toISOString() }).eq("id", cariIstifadeci.id);
    },
    profilYenile: async function (deyisiklik) {
      if (!client || !cariIstifadeci) return false;
      var r = await client.from("profiles").update(deyisiklik).eq("id", cariIstifadeci.id);
      return !r.error;
    },
    hesabiSil: async function () {
      if (!client || !cariIstifadeci) return false;
      var r = await client.rpc("delete_my_account");
      if (r.error) return false;
      await client.auth.signOut();
      return true;
    },

    // ---- Sayğac ----
    baxisArtir: async function (simId) {
      if (!client) return null;
      var r = await client.rpc("increment_view", { p_sim_id: simId });
      return r.error ? null : r.data;
    },
    baxislar: async function () {
      if (!client) return null;
      var r = await client.from("sim_views").select("sim_id, views");
      if (r.error) return null;
      var x = {}; r.data.forEach(function (s) { x[s.sim_id] = s.views; });
      return x;
    },
    // Canlı sayğac: sim_views cədvəlində hər dəyişiklikdə fn({sim_id, views}) çağırılır
    baxislariIzle: function (fn) {
      if (!client) return null;
      return client.channel("sim_views_canli")
        .on("postgres_changes", { event: "*", schema: "public", table: "sim_views" }, function (p) { if (p.new && p.new.sim_id) fn(p.new); })
        .subscribe();
    },

    // ---- Seçilmişlər ----
    secilmisler: async function () {
      if (!client || !cariIstifadeci) return [];
      var r = await client.from("favorites").select("sim_id, created_at").eq("user_id", cariIstifadeci.id).order("created_at", { ascending: false });
      return r.data || [];
    },
    secilmisDeyis: async function (simId, elaveEt) {
      if (!client || !cariIstifadeci) return false;
      var r = elaveEt
        ? await client.from("favorites").upsert({ user_id: cariIstifadeci.id, sim_id: simId })
        : await client.from("favorites").delete().eq("user_id", cariIstifadeci.id).eq("sim_id", simId);
      return !r.error;
    },

    // ---- Test nəticələri ----
    neticeYaz: async function (simId, bal, cem) {
      if (!client || !cariIstifadeci) return false;
      var r = await client.from("quiz_results").insert({ user_id: cariIstifadeci.id, sim_id: simId, score: bal, total: cem });
      return !r.error;
    },
    neticeler: async function () {
      if (!client || !cariIstifadeci) return [];
      var r = await client.from("quiz_results").select("id, sim_id, score, total, created_at").eq("user_id", cariIstifadeci.id).order("created_at", { ascending: false }).limit(200);
      return r.data || [];
    },
    // "Tarixçəni təmizlə": sxemdə nəticələri silmək üçün siyasət yoxdursa, xəta qaytarır
    neticeleriSil: async function () {
      if (!client || !cariIstifadeci) return false;
      var r = await client.from("quiz_results").delete().eq("user_id", cariIstifadeci.id).select("id");
      return !r.error && r.data && r.data.length > 0;
    },

    // ---- Əlçatanlıq ayarları ----
    ayarlar: async function () {
      if (!client || !cariIstifadeci) return null;
      var r = await client.from("user_settings").select("*").eq("user_id", cariIstifadeci.id).maybeSingle();
      return r.error ? null : r.data;
    },
    ayarYaz: async function (a) {
      if (!client || !cariIstifadeci) return false;
      var r = await client.from("user_settings").upsert({
        user_id: cariIstifadeci.id,
        font_scale: a.font_scale, high_contrast: a.high_contrast, dark_mode: a.dark_mode,
        dyslexia_font: a.dyslexia_font, simple_mode: a.simple_mode, calm_mode: a.calm_mode, tts_enabled: a.tts_enabled
      });
      return !r.error;
    },

    // ---- Müəllim simulyatorları (supabase/muellim-simulyatorlari.sql lazımdır) ----
    // Müəllim icazəsi: null (müraciət yoxdur) | "gozleyir" | "tesdiq" | "redd"
    muellimMuracieti: async function () {
      if (!client || !cariIstifadeci) return null;
      var r = await client.from("muellim_muraciet").select("status").eq("user_id", cariIstifadeci.id).maybeSingle();
      return r.error || !r.data ? null : r.data.status;
    },
    muellimMuracietEt: async function () {
      if (!client || !cariIstifadeci) return false;
      var r = await client.from("muellim_muraciet").insert({ user_id: cariIstifadeci.id });
      return !r.error;
    },
    muellimMuracietiGeriGotur: async function () {
      if (!client || !cariIstifadeci) return false;
      var r = await client.from("muellim_muraciet").delete().eq("user_id", cariIstifadeci.id);
      return !r.error;
    },
    muellimmi: async function () {
      if (!client || !cariIstifadeci) return false;
      var r = await client.rpc("is_teacher");
      return !r.error && r.data === true;
    },
    menimSimlerim: async function () {
      if (!client || !cariIstifadeci) return [];
      var r = await client.from("teacher_sims").select("*").eq("owner", cariIstifadeci.id).order("updated_at", { ascending: false });
      return r.data || [];
    },
    // Yeni simulyator yaradır və ya mövcudunu yeniləyir. Qaytarır: { ok, id, xeta }
    simYaz: async function (sim, id) {
      if (!client || !cariIstifadeci) return { ok: false, xeta: "Daxil olmamısınız." };
      var r = id
        ? await client.from("teacher_sims").update(sim).eq("id", id).select("id").maybeSingle()
        : await client.from("teacher_sims").insert(sim).select("id").maybeSingle();
      if (r.error || !r.data) return { ok: false, xeta: r.error ? r.error.message : "İcazə yoxdur." };
      return { ok: true, id: r.data.id };
    },
    simSil: async function (id) {
      if (!client || !cariIstifadeci) return false;
      var r = await client.from("teacher_sims").delete().eq("id", id).select("id");
      return !r.error && r.data && r.data.length > 0;
    },
    // Bir müəllim simulyatoru: təsdiqlənibsə hamı, deyilsə yalnız sahibi və admin görür (RLS)
    muellimSim: async function (id) {
      if (!client || !/^[0-9a-f-]{36}$/i.test(id || "")) return null;
      var r = await client.from("teacher_sims").select("*").eq("id", id).maybeSingle();
      return r.error ? null : r.data;
    },
    // ---- Mənbə faylları (Supabase Storage, gizli "menbeler" qovluğu) ----
    // Qaytarır: null (uğurlu) və ya xəta mətni
    menbeYukle: async function (yol, fayl) {
      if (!client || !cariIstifadeci) return "Daxil olmamısınız.";
      var r = await client.storage.from("menbeler").upload(yol, fayl, { contentType: fayl.type, upsert: false });
      return r.error ? r.error.message : null;
    },
    // Fayl üçün 1 saatlıq müvəqqəti link (icazə yoxdursa null)
    menbeLinki: async function (yol) {
      if (!client || !yol) return null;
      var r = await client.storage.from("menbeler").createSignedUrl(yol, 3600);
      return r.error || !r.data ? null : r.data.signedUrl;
    },
    menbeFayllariniSil: async function (yollar) {
      if (!client || !yollar || !yollar.length) return;
      try { await client.storage.from("menbeler").remove(yollar); } catch (e) {}
    },
    paylasilanSimler: async function () {
      if (!client) return null;
      var r = await client.from("teacher_sims").select("id, ad, fenn, seviyye, ikon, qisa, addimlar").eq("status", "tesdiq").order("updated_at", { ascending: false }).limit(60);
      return r.error ? null : r.data;
    },

    // ---- Admin ----
    adminmi: async function () {
      if (!client || !cariIstifadeci) return false;
      var r = await client.rpc("is_admin");
      return !r.error && r.data === true;
    },
    adminMuracietler: async function () {
      if (!client) return null;
      var r = await client.rpc("admin_muellim_muracietleri");
      return r.error ? null : r.data;
    },
    adminMuellimQerar: async function (userId, tesdiq) {
      if (!client) return false;
      var r = await client.rpc("admin_muellim_qerar", { p_user_id: userId, p_tesdiq: tesdiq });
      return !r.error;
    },
    adminMuellimSimleri: async function () {
      if (!client) return null;
      var r = await client.rpc("admin_muellim_simleri");
      return r.error ? null : r.data;
    },
    adminSimQerar: async function (id, tesdiq, qeyd) {
      if (!client) return false;
      var r = await client.rpc("admin_sim_qerar", { p_id: id, p_tesdiq: tesdiq, p_qeyd: qeyd || null });
      return !r.error;
    },
    adminStat: async function () {
      if (!client) return null;
      var r = await client.rpc("admin_stats");
      return r.error ? null : r.data;
    }
  };

  window.DB = DB;
})();
