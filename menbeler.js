// Bu fayl müəllim simulyatorlarının mənbələrini idarə edir: PDF, şəkil və video faylı, YouTube videosu, TRIMS və elektron dərslik linki, mətn.
// Fayllar Supabase Storage-in gizli "menbeler" qovluğunda saxlanılır və yalnız admin icazəsindən sonra hamıya açılır (bazadakı qaydalar).
// Bütün mətnlər DOM-a textContent ilə yazılır. YouTube videosu uşağın məxfiliyi üçün yalnız düyməyə basanda yüklənir.
(function () {
  var NOV = {
    pdf:      { ikon: "📄", ad: "PDF fayl", fayl: true, accept: "application/pdf", mime: ["application/pdf"], maxMB: 20 },
    sekil:    { ikon: "🖼️", ad: "Şəkil", fayl: true, accept: "image/png,image/jpeg,image/webp,image/gif", mime: ["image/png", "image/jpeg", "image/webp", "image/gif"], maxMB: 5 },
    video:    { ikon: "🎞️", ad: "Video fayl", fayl: true, accept: "video/mp4,video/webm", mime: ["video/mp4", "video/webm"], maxMB: 50 },
    youtube:  { ikon: "▶️", ad: "YouTube videosu", link: true, numune: "https://www.youtube.com/watch?v=..." },
    trims:    { ikon: "📚", ad: "TRIMS-dən kitab", link: true, numune: "TRIMS-də kitabın səhifəsini açın və ünvanı buraya yapışdırın" },
    ederslik: { ikon: "📘", ad: "Elektron dərslik", link: true, numune: "Elektron dərslikdə kitabın səhifəsini açın və ünvanı buraya yapışdırın" },
    metn:     { ikon: "📝", ad: "Mətn" }
  };
  var MAX_MENBE = 10, MAX_METN = 5000;

  // YouTube linkindən 11 simvollu video kodunu çıxarır (watch?v=, youtu.be/, shorts/, embed/)
  function youtubeId(url) {
    try {
      var u = new URL(url);
      if (u.protocol !== "https:") return null;
      var h = u.hostname.replace(/^(www\.|m\.)/, ""), id = null;
      if (h === "youtu.be") id = u.pathname.slice(1);
      else if (h === "youtube.com") id = u.searchParams.get("v") || (u.pathname.match(/^\/(shorts|embed|live)\/([^/?]+)/) || [])[2];
      return id && /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
    } catch (e) { return null; }
  }
  function httpsLink(url) {
    try { var u = new URL(url); return u.protocol === "https:" && url.length <= 500 && !/[\s<>"]/.test(url) ? u : null; } catch (e) { return null; }
  }

  // Yeni mənbəni yoxlayır. Qaytarır: xəta mətni və ya null
  function yoxla(m) {
    var n = NOV[m.nov];
    if (!n) return "Mənbə növünü seçin.";
    if (!m.ad || !m.ad.trim()) return "Mənbənin adını yazın.";
    if (m.ad.trim().length > 120) return "Mənbənin adı ən çox 120 simvol ola bilər.";
    if (n.fayl) {
      if (!m.fayl) return "Faylı seçin.";
      if (n.mime.indexOf(m.fayl.type) < 0) return "Bu fayl növü qəbul edilmir. İcazə verilir: " + n.accept.replace(/[a-z]+\//g, "").toUpperCase() + ".";
      if (m.fayl.size > n.maxMB * 1024 * 1024) return "Fayl çox böyükdür: ən çox " + n.maxMB + " MB ola bilər.";
    }
    if (m.nov === "youtube" && !youtubeId(m.url || "")) return "YouTube linki düzgün deyil. Videonu YouTube-da açıb ünvanı kopyalayın.";
    if ((m.nov === "trims" || m.nov === "ederslik") && !httpsLink(m.url || "")) return "Link “https://” ilə başlamalıdır.";
    if (m.nov === "metn") {
      if (!m.metn || !m.metn.trim()) return "Mətni yapışdırın.";
      if (m.metn.trim().length > MAX_METN) return "Mətn ən çox " + MAX_METN + " simvol ola bilər.";
    }
    return null;
  }

  function olcuMetni(b) { return b > 1024 * 1024 ? (b / 1024 / 1024).toFixed(1).replace(".", ",") + " MB" : Math.ceil(b / 1024) + " KB"; }

  // Mənbələri səhifədə göstərir (simulyator səhifəsi və önizləmə)
  async function goster(yer, menbeler) {
    yer.textContent = "";
    if (!Array.isArray(menbeler) || !menbeler.length) return;
    var sec = el("section", { class: "blok menbe-bolme", "aria-labelledby": "menbe-bas" }, [
      el("h2", { id: "menbe-bas", text: "📚 Mənbələr" }),
      el("p", { style: "color:var(--zeif);margin-top:0", text: "Müəllimin bu simulyator üçün seçdiyi materiallar." })
    ]);
    yer.appendChild(sec);
    for (var i = 0; i < menbeler.length; i++) {
      var m = menbeler[i], n = NOV[m.nov];
      if (!n) continue;
      var k = el("article", { class: "menbe-kart" }, [el("h3", null, [el("span", { "aria-hidden": "true", text: n.ikon + " " }), String(m.ad)]), el("small", { class: "menbe-nov", text: n.ad })]);
      sec.appendChild(k);
      if (n.fayl) {
        var link = await DB.menbeLinki(m.yol);
        if (!link) { k.appendChild(el("p", { class: "bos-veziyyet", text: "Faylı açmaq alınmadı." })); continue; }
        if (m.nov === "pdf") k.appendChild(el("a", { class: "btn ikinci", href: link, target: "_blank", rel: "noopener noreferrer", text: "📄 PDF-i aç (yeni pəncərədə)" }));
        if (m.nov === "sekil") k.appendChild(el("img", { class: "menbe-sekil", src: link, alt: String(m.ad), loading: "lazy" }));
        if (m.nov === "video") k.appendChild(el("video", { class: "menbe-video", src: link, controls: true, preload: "metadata", "aria-label": String(m.ad) }));
      } else if (m.nov === "youtube") {
        (function (k, m) {
          var id = youtubeId(m.url);
          if (!id) return;
          var b = el("button", { type: "button", class: "btn ikinci", text: "▶️ Videonu göstər" });
          b.addEventListener("click", function () {
            var f = el("iframe", { class: "menbe-youtube", src: "https://www.youtube-nocookie.com/embed/" + id, title: String(m.ad), loading: "lazy",
              allow: "accelerometer; encrypted-media; gyroscope; picture-in-picture", allowfullscreen: true, referrerpolicy: "strict-origin-when-cross-origin" });
            b.replaceWith(f);
          });
          k.appendChild(b);
          k.appendChild(el("small", { style: "display:block;color:var(--zeif);margin-top:6px", text: "Video YouTube-dan yalnız düyməyə basanda yüklənir." }));
        })(k, m);
      } else if (m.nov === "trims" || m.nov === "ederslik") {
        var u = httpsLink(m.url);
        if (u) k.appendChild(el("a", { class: "btn ikinci", href: u.href, target: "_blank", rel: "noopener noreferrer", text: "🔗 Aç: " + u.hostname }));
      } else if (m.nov === "metn") {
        k.appendChild(el("div", { class: "menbe-metn", "data-oxu": "", text: String(m.metn) }));
      }
    }
    if (window.ELC) ELC.oxuTara(sec);
  }

  window.MENBE = { NOV: NOV, MAX_MENBE: MAX_MENBE, MAX_METN: MAX_METN, youtubeId: youtubeId, httpsLink: httpsLink, yoxla: yoxla, olcuMetni: olcuMetni, goster: goster };
})();
