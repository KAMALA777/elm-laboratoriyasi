// Bu fayl "Müəllim studiyası" səhifəsidir (muellim.html): təsdiqlənmiş müəllim addım-addım simulyator hazırlayır, redaktə edir və paylaşmaq üçün adminə göndərir.
// Şagird və təsdiqlənməmiş istifadəçi simulyator yarada bilməz: səhifə bunu göstərir, bazadakı RLS qaydası isə bunu məcburi edir.
// Müəllimin yazdığı bütün mətnlər DOM-a yalnız textContent ilə yazılır.
(function () {
  yolGosterici([["index.html", "Ana səhifə"], ["hesab.html", "Hesabım"], [null, "Müəllim studiyası"]]);
  var esas = document.getElementById("esas");
  var kont = el("div", { class: "konteyner bolme muellim-studiya" });
  esas.appendChild(kont);

  var STATUS = {
    qaralama: { ad: "📝 Qaralama", izah: "Yalnız siz görürsünüz." },
    gozleyir: { ad: "⏳ Admin yoxlayır", izah: "Admin icazə verəndən sonra hamı görəcək." },
    tesdiq: { ad: "✅ Paylaşılıb", izah: "Ana səhifədə hamı görür." },
    redd: { ad: "↩️ Geri qaytarılıb", izah: "Düzəldib yenidən göndərin." }
  };
  var MIN_ADDIM = 2, MAX_ADDIM = 8;

  function bas(metn) { kont.textContent = ""; kont.appendChild(el("h1", { text: "🧑‍🏫 Müəllim studiyası" })); if (metn) kont.appendChild(el("p", { class: "az-giris", text: metn })); }
  function blok(ikon, metn, usaqlar) {
    var b = el("div", { class: "blok", style: "max-width:680px" }, [el("p", { style: "font-size:2.4rem;margin:0", "aria-hidden": "true", text: ikon }), el("p", { style: "font-weight:600", text: metn })]);
    (usaqlar || []).forEach(function (u) { b.appendChild(u); });
    kont.appendChild(b);
    return b;
  }

  // ---- Giriş və icazə yoxlaması ----
  async function basla(user) {
    if (!DB.hazir) { bas(); blok("🔌", DB.qosulmaMesaji()); return; }
    if (!user) {
      bas();
      var g = el("button", { type: "button", class: "btn btn-google boyuk" });
      g.innerHTML = GOOGLE_IKON + "<span>Google ilə daxil ol</span>";
      g.querySelector("span").style.display = "inline";
      g.addEventListener("click", DB.googleIleDaxil);
      blok("🧑‍🏫", "Simulyatoru yalnız müəllimlər hazırlaya bilər. Müəllimsinizsə, Google ilə daxil olun, “Hesabım”da “Müəllim” seçin və təsdiq istəyin. Şagirdlər hazır simulyatorların hamısından pulsuz istifadə edə bilər.", [g, el("a", { class: "btn ikinci", href: "index.html#simulyatorlar", text: "Simulyatorlara bax" })]);
      return;
    }
    if (await DB.muellimmi()) return studiya();

    bas();
    var p = (await DB.profil()) || {};
    var m = await DB.muellimMuracieti();
    if (m === "gozleyir") {
      blok("⏳", "Müəllim müraciətiniz admin tərəfindən yoxlanılır. Təsdiqlənəndən sonra bu səhifədə simulyator hazırlaya biləcəksiniz.", [
        el("button", { type: "button", class: "btn ikinci", text: "Müraciəti geri götür", onclick: async function () {
          if (await DB.muellimMuracietiGeriGotur()) { toast("Müraciət geri götürüldü."); basla(user); } else toast("Alınmadı.", "xeta");
        } })
      ]);
    } else if (m === "redd") {
      blok("ℹ️", "Müəllim müraciətiniz təsdiqlənmədi. Sualınız varsa, sayt adminləri ilə əlaqə saxlayın.");
    } else if (p.role !== "muellim") {
      blok("🎒", (p.role === "sagird" ? "Siz şagird kimi daxil olmusunuz. " : "") + "Simulyatoru yalnız müəllimlər hazırlaya bilər. Siz isə hazır simulyatorların hamısından istifadə edə bilərsiniz.", [
        el("a", { class: "btn", href: "index.html#simulyatorlar", text: "Simulyatorlara bax" }),
        el("p", { style: "color:var(--zeif)", text: "Müəllimsinizsə, əvvəlcə “Hesabım” səhifəsində “Mən kiməm?” sualına “Müəllim” cavabını seçin, sonra buraya qayıdın." }),
        el("a", { class: "btn ikinci", href: "hesab.html", text: "Hesabım" })
      ]);
    } else {
      blok("🧑‍🏫", "Simulyator hazırlamaq üçün müəllim olduğunuzu admin təsdiqləməlidir. Müraciət edin: admin təsdiqləyəndən sonra studiya açılacaq.", [
        el("button", { type: "button", class: "btn", text: "📨 Müəllim kimi təsdiq istə", onclick: async function () {
          if (await DB.muellimMuracietEt()) { toast("Müraciət göndərildi.", "ugur"); basla(user); }
          else toast("Müraciət göndərilmədi. Baza yenilənməyib ola bilər (supabase/muellim-simulyatorlari.sql).", "xeta");
        } })
      ]);
    }
  }

  // ---- Studiya: simulyatorlarım ----
  async function studiya() {
    bas("Addım-addım simulyator hazırlayın: hər addımda şagird bir düymə basır və nəticəni görür. Simulyatoru hamı yalnız admin icazə verəndən sonra görür.");
    var dq = el("div", { class: "dugme-qrup", style: "margin-bottom:18px" }, [
      el("button", { type: "button", class: "btn", text: "➕ Yeni simulyator", onclick: function () { redaktor(null); } })
    ]);
    kont.appendChild(dq);
    var siyahi = el("section", { "aria-labelledby": "menim-bas" }, [el("h2", { id: "menim-bas", text: "Simulyatorlarım" })]);
    kont.appendChild(siyahi);
    var simler = await DB.menimSimlerim();
    if (!simler.length) { siyahi.appendChild(el("p", { class: "bos-veziyyet", text: "Hələ simulyatorunuz yoxdur. “➕ Yeni simulyator” düyməsini basın." })); return; }
    var seb = el("div", { class: "sebeke" });
    simler.forEach(function (t) {
      var st = STATUS[t.status] || { ad: t.status, izah: "" };
      var f = FENNLER[t.fenn] || { ad: t.fenn, ikon: "" };
      var k = el("article", { class: "blok ms-kart", "aria-labelledby": "ms-" + t.id }, [
        el("div", { class: "ms-ust" }, [el("span", { class: "ikon", "aria-hidden": "true", text: t.ikon }), el("span", { class: "etiket ms-st ms-" + t.status, text: st.ad })]),
        el("h3", { id: "ms-" + t.id, text: t.ad }),
        el("p", { style: "margin:0;color:var(--zeif)", text: f.ikon + " " + f.ad + " · " + SEVIYYELER[t.seviyye].ad + " · " + t.addimlar.length + " addım · 📚 " + (t.menbeler || []).length + " mənbə" }),
        el("p", { style: "margin:0;font-size:.9rem", text: st.izah })
      ]);
      if (t.status === "redd" && t.admin_qeyd) k.appendChild(el("p", { class: "qeyd xeberdar", style: "margin:0", text: "Adminin qeydi: " + t.admin_qeyd }));
      var q = el("div", { class: "dugme-qrup" });
      q.appendChild(el("button", { type: "button", class: "btn ikinci kicik", text: "✏️ Redaktə", onclick: function () { redaktor(t); } }));
      q.appendChild(el("a", { class: "btn ikinci kicik", href: "tsim.html?id=" + t.id, text: "👁 Önizlə" }));
      if (t.status === "qaralama" || t.status === "redd") q.appendChild(el("button", { type: "button", class: "btn kicik", text: "📤 Paylaşmağa göndər", onclick: async function () {
        var r = await DB.simYaz({ status: "gozleyir" }, t.id);
        toast(r.ok ? "Admin yoxlamasına göndərildi." : "Alınmadı: " + r.xeta, r.ok ? "ugur" : "xeta");
        studiya();
      } }));
      if (t.status === "tesdiq") q.appendChild(el("button", { type: "button", class: "btn ikinci kicik", text: "🔗 Linki kopyala", onclick: async function () {
        var u = new URL("tsim.html?id=" + t.id, location.href).href;
        try { await navigator.clipboard.writeText(u); toast("Link kopyalandı.", "ugur"); } catch (e) { window.prompt("Linki kopyalayın:", u); }
      } }));
      q.appendChild(el("button", { type: "button", class: "btn bos kicik", text: "🗑 Sil", "aria-label": t.ad + " simulyatorunu sil", onclick: async function () {
        if (!window.confirm("“" + t.ad + "” simulyatoru həmişəlik silinsin?")) return;
        if (await DB.simSil(t.id)) {
          DB.menbeFayllariniSil((t.menbeler || []).filter(function (m) { return m.yol; }).map(function (m) { return m.yol; }));
          toast("Simulyator silindi."); studiya();
        } else toast("Silmək alınmadı.", "xeta");
      } }));
      k.appendChild(q);
      seb.appendChild(k);
    });
    siyahi.appendChild(seb);
  }

  // ---- Redaktor ----
  function sahe(etiket, inp, komek) {
    var idx = "f-" + Math.random().toString(36).slice(2, 8);
    inp.id = idx;
    var d = el("div", { class: "ms-sahe" }, [el("label", { for: idx, text: etiket }), inp]);
    if (komek) { var kid = idx + "-k"; d.appendChild(el("small", { id: kid, text: komek })); inp.setAttribute("aria-describedby", kid); }
    return d;
  }
  function secimEl(variantlar, cari) {
    var s = el("select");
    variantlar.forEach(function (v) { s.appendChild(el("option", { value: v[0], text: v[1] })); });
    s.value = cari; return s;
  }

  function redaktor(t) {
    var yeni = !t;
    t = t || { ad: "", fenn: "fizika", seviyye: "orta", ikon: "🔬", qisa: "", baslangic: "", son: "", status: "qaralama",
      addimlar: [{ ikon: "", dugme: "", metn: "" }, { ikon: "", dugme: "", metn: "" }] };
    bas();
    var f = el("form", { class: "blok ms-form", novalidate: true, "aria-labelledby": "red-bas" });
    f.appendChild(el("h2", { id: "red-bas", text: yeni ? "➕ Yeni simulyator" : "✏️ Simulyatoru redaktə et" }));
    if (t.status === "tesdiq") f.appendChild(el("p", { class: "qeyd xeberdar", text: "Bu simulyator paylaşılıb. Dəyişikliyi saxlasanız, o yenidən admin yoxlamasına gedəcək və yoxlanana qədər başqalarına görünməyəcək." }));
    var xetaYer = el("div", { class: "qeyd xeberdar", role: "alert", hidden: true, tabindex: "-1" });
    f.appendChild(xetaYer);

    var ad = el("input", { type: "text", maxlength: "80", required: true, autocomplete: "off" }); ad.value = t.ad;
    var ikon = el("input", { type: "text", maxlength: "8", autocomplete: "off", class: "ms-ikon" }); ikon.value = t.ikon;
    var fenn = secimEl(Object.keys(FENNLER).map(function (k) { return [k, FENNLER[k].ikon + " " + FENNLER[k].ad]; }), t.fenn);
    var sev = secimEl(Object.keys(SEVIYYELER).map(function (k) { return [k, SEVIYYELER[k].ad]; }), t.seviyye);
    var qisa = el("textarea", { maxlength: "200", rows: "2" }); qisa.value = t.qisa;
    var basl = el("input", { type: "text", maxlength: "200", autocomplete: "off" }); basl.value = t.baslangic || "";
    var son = el("textarea", { maxlength: "300", rows: "2" }); son.value = t.son;

    f.appendChild(sahe("Simulyatorun adı *", ad, "3–80 simvol. Məsələn: “Maqnit nəyi çəkir?”"));
    f.appendChild(el("div", { class: "ms-setir" }, [sahe("Fənn *", fenn), sahe("Sinif səviyyəsi *", sev), sahe("İkon", ikon, "Bir emoji, məsələn 🧲")]));
    f.appendChild(sahe("Qısa izah *", qisa, "Kartda görünəcək 1 cümlə (5–200 simvol)."));
    f.appendChild(sahe("Başlanğıc vəziyyəti", basl, "İstəyə bağlı. Məsələn: “Masada maqnit və bir neçə əşya var.”"));

    // Addımlar
    var addimlar = t.addimlar.map(function (a) { return { ikon: a.ikon || "", dugme: a.dugme || "", metn: a.metn || "" }; });
    var adSet = el("fieldset", { class: "ms-addimlar" }, [el("legend", { text: "Addımlar * (" + MIN_ADDIM + "–" + MAX_ADDIM + ")" })]);
    adSet.appendChild(el("p", { style: "margin:0 0 8px;color:var(--zeif);font-size:.92rem", text: "Hər addımda şagird bir düymə basır. “Düymə yazısı” şagirdin nə edəcəyini, “Nəticə” isə nə baş verdiyini deyir." }));
    var adYer = el("div");
    adSet.appendChild(adYer);
    var elaveBtn = el("button", { type: "button", class: "btn ikinci", text: "➕ Addım əlavə et" });
    adSet.appendChild(elaveBtn);
    f.appendChild(adSet);
    f.appendChild(sahe("Əsas fikir (sonda göstərilir) *", son, "Şagird nəyi öyrəndi? 5–300 simvol."));

    function oxuAddimlar() {
      adYer.querySelectorAll(".ms-addim").forEach(function (fs, i) {
        addimlar[i] = { ikon: fs.querySelector(".a-ikon").value, dugme: fs.querySelector(".a-dugme").value, metn: fs.querySelector(".a-metn").value };
      });
    }
    function addimCek(fokus) {
      adYer.textContent = "";
      addimlar.forEach(function (a, i) {
        var fs = el("fieldset", { class: "ms-addim" }, [el("legend", { text: (i + 1) + "-ci addım" })]);
        var ai = el("input", { type: "text", maxlength: "8", class: "a-ikon ms-ikon", autocomplete: "off" }); ai.value = a.ikon;
        var ad2 = el("input", { type: "text", maxlength: "40", class: "a-dugme", autocomplete: "off" }); ad2.value = a.dugme;
        var am = el("textarea", { maxlength: "200", rows: "2", class: "a-metn" }); am.value = a.metn;
        fs.appendChild(el("div", { class: "ms-setir" }, [sahe("İkon", ai), sahe("Düymə yazısı *", ad2, "Məsələn: “Maqniti mismara yaxınlaşdır”")]));
        fs.appendChild(sahe("Nəticə *", am, "Məsələn: “Mismar maqnitə yapışdı. Dəmir maqnitə çəkilir.”"));
        var q = el("div", { class: "dugme-qrup" });
        q.appendChild(el("button", { type: "button", class: "btn bos kicik", text: "↑", "aria-label": (i + 1) + "-ci addımı yuxarı apar", disabled: i === 0, onclick: function () { oxuAddimlar(); var x = addimlar[i]; addimlar[i] = addimlar[i - 1]; addimlar[i - 1] = x; addimCek(i - 1); } }));
        q.appendChild(el("button", { type: "button", class: "btn bos kicik", text: "↓", "aria-label": (i + 1) + "-ci addımı aşağı apar", disabled: i === addimlar.length - 1, onclick: function () { oxuAddimlar(); var x = addimlar[i]; addimlar[i] = addimlar[i + 1]; addimlar[i + 1] = x; addimCek(i + 1); } }));
        q.appendChild(el("button", { type: "button", class: "btn bos kicik", text: "🗑 Sil", "aria-label": (i + 1) + "-ci addımı sil", disabled: addimlar.length <= MIN_ADDIM, onclick: function () { oxuAddimlar(); addimlar.splice(i, 1); addimCek(Math.max(0, i - 1)); } }));
        fs.appendChild(q);
        adYer.appendChild(fs);
      });
      elaveBtn.disabled = addimlar.length >= MAX_ADDIM;
      if (fokus != null) { var h = adYer.querySelectorAll(".a-dugme")[fokus]; if (h) h.focus(); }
    }
    elaveBtn.addEventListener("click", function () { oxuAddimlar(); if (addimlar.length < MAX_ADDIM) { addimlar.push({ ikon: "", dugme: "", metn: "" }); addimCek(addimlar.length - 1); } });
    addimCek();

    // ---- Mənbələr: PDF, şəkil, video faylı; YouTube, TRIMS, elektron dərslik linki; mətn ----
    var menbeler = (t.menbeler || []).map(function (m) { return Object.assign({}, m); });
    var silinecekFayllar = []; // redaktədə silinən köhnə fayllar (saxlandıqdan sonra silinir)
    var mSet = el("fieldset", { class: "ms-addimlar" }, [el("legend", { text: "📚 Mənbələr (istəyə bağlı, ən çox " + MENBE.MAX_MENBE + ")" })]);
    mSet.appendChild(el("p", { style: "margin:0 0 8px;color:var(--zeif);font-size:.92rem", text: "Şagirdə kömək edən materiallar: dərslikdən PDF, TRIMS və ya elektron dərslikdən kitab linki, YouTube videosu, mətn, şəkil və ya video. Hamısı yalnız admin yoxladıqdan sonra görünəcək. Müəllif hüququna diqqət edin: kitabdan yalnız lazım olan hissəni əlavə edin və ya linkini verin." }));
    var mList = el("ul", { class: "menbe-siyahi", "aria-label": "Əlavə olunmuş mənbələr" });
    mSet.appendChild(mList);
    function mCek() {
      mList.textContent = "";
      if (!menbeler.length) { mList.appendChild(el("li", { class: "bos-veziyyet", text: "Hələ mənbə yoxdur." })); }
      menbeler.forEach(function (m, i) {
        var n = MENBE.NOV[m.nov] || { ikon: "", ad: m.nov };
        var detal = m.fayl ? MENBE.olcuMetni(m.fayl.size) + ", saxlayanda yüklənəcək" : m.yol ? "fayl yüklənib" : m.url ? (MENBE.httpsLink(m.url) || { hostname: m.url }).hostname : m.metn ? String(m.metn).slice(0, 60) + (m.metn.length > 60 ? "…" : "") : "";
        mList.appendChild(el("li", null, [
          el("span", { "aria-hidden": "true", text: n.ikon }),
          el("span", { class: "menbe-ad" }, [el("b", { text: m.ad }), el("small", { text: n.ad + " · " + detal })]),
          el("button", { type: "button", class: "btn bos kicik", text: "🗑", "aria-label": "“" + m.ad + "” mənbəsini sil", onclick: function () {
            if (m.yol) silinecekFayllar.push(m.yol);
            menbeler.splice(i, 1); mCek(); toast("Mənbə siyahıdan çıxarıldı.");
          } })
        ]));
      });
      mElave.disabled = menbeler.length >= MENBE.MAX_MENBE;
    }
    var mNov = secimEl(Object.keys(MENBE.NOV).map(function (k) { return [k, MENBE.NOV[k].ikon + " " + MENBE.NOV[k].ad]; }), "pdf");
    var mAd = el("input", { type: "text", maxlength: "120", autocomplete: "off" });
    var mDin = el("div");
    var mXeta = el("p", { class: "menbe-xeta", role: "alert" });
    var mElave = el("button", { type: "button", class: "btn ikinci", text: "➕ Mənbəni əlavə et" });
    var mGiris = null;
    function mDinCek() {
      mDin.textContent = ""; mXeta.textContent = "";
      var n = MENBE.NOV[mNov.value];
      if (n.fayl) {
        mGiris = el("input", { type: "file", accept: n.accept, class: "menbe-fayl" });
        mGiris.addEventListener("change", function () {
          var fl = mGiris.files[0];
          if (fl && !mAd.value.trim()) mAd.value = fl.name.replace(/\.[^.]+$/, "").slice(0, 120);
        });
        mDin.appendChild(sahe("Fayl * (ən çox " + n.maxMB + " MB)", mGiris, "Qəbul edilir: " + n.accept.replace(/[a-z]+\//g, "").toUpperCase()));
      } else if (n.link) {
        mGiris = el("input", { type: "text", inputmode: "url", maxlength: "500", autocomplete: "off", placeholder: "https://" });
        mDin.appendChild(sahe("Link *", mGiris, n.numune));
      } else {
        mGiris = el("textarea", { maxlength: String(MENBE.MAX_METN), rows: "5" });
        mDin.appendChild(sahe("Mətn * (ən çox " + MENBE.MAX_METN + " simvol)", mGiris, "Dərslikdən və ya başqa mənbədən qısa mətni buraya yapışdırın."));
      }
    }
    mNov.addEventListener("change", mDinCek);
    mElave.addEventListener("click", function () {
      if (menbeler.length >= MENBE.MAX_MENBE) return;
      var n = MENBE.NOV[mNov.value];
      var m = { nov: mNov.value, ad: mAd.value };
      if (n.fayl) m.fayl = mGiris.files[0]; else if (n.link) m.url = mGiris.value.trim(); else m.metn = mGiris.value;
      var x = MENBE.yoxla(m);
      if (x) { mXeta.textContent = x; (m.ad.trim() ? mGiris : mAd).focus(); return; }
      m.ad = m.ad.trim(); if (m.metn) m.metn = m.metn.trim();
      menbeler.push(m);
      mAd.value = ""; mDinCek(); mCek();
      toast("Mənbə əlavə olundu. Simulyatoru saxlamağı unutmayın.", "ugur");
      mNov.focus();
    });
    var mForm = el("div", { class: "menbe-elave" }, [el("b", { text: "Yeni mənbə" }), el("div", { class: "ms-setir" }, [sahe("Növ", mNov), sahe("Adı *", mAd, "Məsələn: “Fizika 8, səh. 45”")]), mDin, mXeta, mElave]);
    // Mənbə sahəsində Enter basanda bütün forma saxlanmasın, mənbə əlavə olunsun
    mForm.addEventListener("keydown", function (e) { if (e.key === "Enter" && e.target.tagName === "INPUT") { e.preventDefault(); mElave.click(); } });
    mSet.appendChild(mForm);
    f.appendChild(mSet);
    mDinCek(); mCek();

    // Mənbəni bazaya yazılacaq formaya salır (yalnız lazımi sahələr)
    function temiz(m) {
      if (m.yol) return { nov: m.nov, ad: m.ad, yol: m.yol };
      if (m.url) return { nov: m.nov, ad: m.ad, url: m.url };
      return { nov: m.nov, ad: m.ad, metn: m.metn };
    }
    var GENISLEME = { "application/pdf": "pdf", "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp", "image/gif": "gif", "video/mp4": "mp4", "video/webm": "webm" };

    // Yoxlama (bazadakı qaydalarla eyni)
    function yoxla() {
      oxuAddimlar();
      var x = [];
      function uz(v) { return v.trim().length; }
      if (uz(ad.value) < 3) x.push([ad, "Simulyatorun adı ən az 3 simvol olmalıdır."]);
      if (uz(qisa.value) < 5) x.push([qisa, "Qısa izah ən az 5 simvol olmalıdır."]);
      if (uz(son.value) < 5) x.push([son, "Əsas fikir ən az 5 simvol olmalıdır."]);
      if (!ikon.value.trim()) ikon.value = "🔬";
      adYer.querySelectorAll(".ms-addim").forEach(function (fs, i) {
        if (!uz(fs.querySelector(".a-dugme").value)) x.push([fs.querySelector(".a-dugme"), (i + 1) + "-ci addımın düymə yazısı boşdur."]);
        if (!uz(fs.querySelector(".a-metn").value)) x.push([fs.querySelector(".a-metn"), (i + 1) + "-ci addımın nəticəsi boşdur."]);
      });
      f.querySelectorAll("[aria-invalid]").forEach(function (e) { e.removeAttribute("aria-invalid"); });
      xetaYer.textContent = "";
      if (!x.length) { xetaYer.hidden = true; return true; }
      xetaYer.hidden = false;
      xetaYer.appendChild(el("b", { text: "Zəhmət olmasa, düzəldin:" }));
      var ul = el("ul", { style: "margin:.3em 0 0" });
      x.forEach(function (p) { p[0].setAttribute("aria-invalid", "true"); ul.appendChild(el("li", { text: p[1] })); });
      xetaYer.appendChild(ul);
      x[0][0].focus();
      return false;
    }

    async function saxla(status) {
      if (!yoxla()) return;
      var data = {
        ad: ad.value.trim(), fenn: fenn.value, seviyye: sev.value, ikon: ikon.value.trim().slice(0, 8),
        qisa: qisa.value.trim(), baslangic: basl.value.trim(), son: son.value.trim(), status: status,
        addimlar: addimlar.map(function (a) { return { ikon: a.ikon.trim().slice(0, 8), dugme: a.dugme.trim(), metn: a.metn.trim() }; }),
        menbeler: menbeler.filter(function (m) { return !m.fayl; }).map(temiz)
      };
      var r = await DB.simYaz(data, yeni ? null : t.id);
      if (!r.ok) { toast("Saxlamaq alınmadı: " + r.xeta, "xeta"); return; }
      // Yeni faylları yükləyirik: yol "<müəllim id>/<simulyator id>/..." olmalıdır (bazadakı qayda)
      var xetalar = [];
      if (menbeler.some(function (m) { return m.fayl; })) {
        toast("Fayllar yüklənir, gözləyin…");
        var yeniMenbeler = [], uid = DB.cari().id;
        for (var i = 0; i < menbeler.length; i++) {
          var m = menbeler[i];
          if (!m.fayl) { yeniMenbeler.push(temiz(m)); continue; }
          var yol = uid + "/" + r.id + "/" + Date.now() + "-" + Math.random().toString(36).slice(2, 8) + "." + (GENISLEME[m.fayl.type] || "bin");
          var x = await DB.menbeYukle(yol, m.fayl);
          if (x) { xetalar.push(m.ad); continue; }
          yeniMenbeler.push({ nov: m.nov, ad: m.ad, yol: yol });
        }
        var r2 = await DB.simYaz({ menbeler: yeniMenbeler, status: status }, r.id);
        if (!r2.ok) xetalar.push("mənbə siyahısı");
      }
      DB.menbeFayllariniSil(silinecekFayllar);
      if (xetalar.length) toast("Simulyator saxlandı, amma bunlar yüklənmədi: " + xetalar.join(", ") + ". Yenidən əlavə edin.", "xeta");
      else toast(status === "gozleyir" ? "Saxlandı və admin yoxlamasına göndərildi." : "Qaralama saxlandı.", "ugur");
      studiya();
    }

    f.appendChild(el("div", { class: "dugme-qrup", style: "margin-top:16px" }, [
      el("button", { type: "button", class: "btn ikinci", text: "💾 Qaralama kimi saxla", onclick: function () { saxla("qaralama"); } }),
      el("button", { type: "submit", class: "btn", text: "📤 Saxla və paylaşmağa göndər" }),
      el("button", { type: "button", class: "btn bos", text: "Ləğv et", onclick: function () { studiya(); } })
    ]));
    f.addEventListener("submit", function (e) { e.preventDefault(); saxla("gozleyir"); });
    f.addEventListener("input", function (e) { if (e.target.removeAttribute) e.target.removeAttribute("aria-invalid"); });
    kont.appendChild(f);
    ad.focus();
  }

  var basladi = false;
  document.addEventListener("elm:istifadeci", function (e) { if (basladi) return; basladi = true; basla(e.detail); });
})();
