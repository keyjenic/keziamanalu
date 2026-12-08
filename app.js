{
  const D = window.PORTFOLIO;
  const $ = (s) => document.querySelector(s);
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const isTodo = (v) => !v || /^\s*TODO:/i.test(String(v));
  // "TODO: ..." menjadi kotak kuning "Lengkapi"
  const t = (v, fallback) => {
    if (!v) return fallback ? `<mark class="todo">${esc(fallback)}</mark>` : "";
    return isTodo(v) ? `<mark class="todo">${esc(String(v).replace(/^\s*TODO:\s*/i, ""))}</mark>` : esc(v);
  };
  const safeUrl = (u) => /^(https?:|mailto:|assets\/|\.\/)/i.test(String(u || "")) ? u : "";
  const imgs = (p) => (p.images || []).map((x) => typeof x === "string" ? { src: x, caption: "" } : x).filter((x) => safeUrl(x.src));
  const bg = (src) => src ? `background-image:url('${encodeURI(src)}');` : "";
  const tone = (p) => `--tone:var(--t-${p.tone || "a"});`;
  const ext = (url, label, cls = "btn-line") => `<a class="btn ${cls}" href="${esc(url)}" target="_blank" rel="noopener">${esc(label)} ↗</a>`;

  /* ---------- hero ---------- */
  const displayName = isTodo(D.shortName) ? D.name : D.shortName;
  $("#heroStatus").textContent = D.status || "Open to work";
  $("#heroName").innerHTML = t(displayName);
  $("#heroRole").textContent = D.role;
  $("#heroIntro").innerHTML = t(D.intro);
  $("#heroLoc").innerHTML = t(D.location);
  const realName = isTodo(D.name) ? "" : D.name;
  $("#brand").textContent = realName || "Portofolio";
  $("#footName").textContent = (realName || "Portofolio") + " · " + D.role;
  if (realName) document.title = realName + " · Portofolio";

  const cv = safeUrl(D.contact.cv);
  const heroCv = $("#heroCv");
  if (cv) { heroCv.href = cv; heroCv.target = "_blank"; heroCv.rel = "noopener"; }
  else heroCv.textContent = "Hubungi aku";

  const initial = isTodo(displayName) ? "?" : displayName.trim()[0].toUpperCase();
  $("#phoneAvatar").innerHTML = D.photo ? `<i style="${bg(D.photo)}" aria-hidden="true"></i>` : `<i aria-hidden="true">${esc(initial)}</i>`;
  $("#phoneHandle").textContent = isTodo(displayName) ? "namakamu" : displayName.toLowerCase().replace(/\s+/g, ".");
  $("#phoneCount").textContent = D.projects.length;
  $("#phoneExp").textContent = D.experience.length;
  $("#phoneFeed").innerHTML =
    D.projects.map((p) => `<button class="tile" type="button" data-open="${esc(p.id)}" style="${tone(p)}${bg(imgs(p)[0]?.src)}"><span>${esc(p.title)}</span></button>`).join("") +
    `<a class="tile" href="#contact" style="--tone:#17121a"><span>Hubungi aku →</span></a>`;

  /* ---------- ticker ---------- */
  const words = (D.ticker || D.skills).map((w) => `<span>${esc(w)}</span><span>✦</span>`).join("");
  $("#ticker").innerHTML = words + words; // dobel agar berjalan mulus

  /* ---------- about ---------- */
  $("#aboutPhoto").innerHTML = D.photo ? "" : `<mark class="todo">Tambahkan foto profil (assets/…)</mark>`;
  if (D.photo) $("#aboutPhoto").style.backgroundImage = `url('${encodeURI(D.photo)}')`;
  $("#aboutText").innerHTML = D.about.map((x) => `<p>${t(x)}</p>`).join("");
  $("#facts").innerHTML = (D.facts || []).map((f) => `<div><b>${esc(f.big)}</b><span>${esc(f.small)}</span></div>`).join("");
  $("#skills").innerHTML = D.skills.map((s) => `<li>${esc(s)}</li>`).join("");
  $("#tools").innerHTML = t(D.tools);

  /* ---------- experience ---------- */
  const AGENCY = ["pansus", "simetrie"];
  $("#timeline").innerHTML = D.experience.map((e) => {
    const hasProject = D.projects.some((p) => p.id === e.id);
    const agency = AGENCY.includes(e.id);
    return `<li class="job${agency ? " agency" : ""}">
      ${agency ? `<span class="stk ribbon">Agency internship</span>` : ""}
      <div class="when">${t(e.period)}</div>
      <h3>${esc(e.role)}</h3>
      <p class="org">${esc(e.org)}</p>
      <div class="tags">${(e.tags || []).map((x) => `<span>${esc(x)}</span>`).join("")}</div>
      <ul>${e.points.map((x) => `<li>${t(x)}</li>`).join("")}</ul>
      ${hasProject ? `<button class="open" type="button" data-open="${esc(e.id)}">Lihat karya terkait</button>` : ""}
    </li>`;
  }).join("");

  /* ---------- bento ---------- */
  const SPAN = { reels: 3, post: 3, stage: 4, audio: 2, research: 6 };
  const wave = Array.from({ length: 28 }, (_, i) => 20 + Math.round(70 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * .45)))).map((h) => `<span style="height:${h}%"></span>`).join("");
  const picture = (p) => {
    const im = imgs(p);
    const need = "";
    switch (p.kind) {
      case "reels":
        return `<div class="reel ghost"></div><div class="reel" style="${bg(im[0]?.src)}"><b>Reels</b></div>${need}`;
      case "post":
        if (im[0]) return `<div class="snap"><img src="${esc(im[0].src)}" alt="${esc(im[0].caption || p.title)}" loading="lazy"></div>`;
        return `<div class="post"><div class="ph"><i></i>${esc(p.title)}</div><div class="ln" style="width:90%"></div><div class="ln" style="width:70%"></div>
          <div class="img" style="${bg(im[0]?.src)}">${im[0] ? "" : "screenshot postingan"}</div></div>${need}`;
      case "stage":
        return `<div class="polas">${im.slice(0, 3).map((x) => `<figure class="pola" style="margin:0"><img src="${esc(x.src)}" alt="${esc(isTodo(x.caption) ? p.title : x.caption)}" loading="lazy"></figure>`).join("")}</div>`;
      case "audio":
        return `<div class="player"><div class="art" style="${bg(im[0]?.src)}">${im[0] ? "" : esc(p.title.split(" ")[0])}</div><div class="wave">${wave}</div><small>Podcast · Spotify</small></div>`;
      default:
        return `<div class="wire">${[0, 1, 2].map(() => `<div><i></i><i></i><i style="width:60%"></i></div>`).join("")}</div>`;
    }
  };
  $("#bento").innerHTML = D.projects.map((p) => {
    const links = (p.links || []).filter((l) => safeUrl(l.url));
    return `<article class="bx s${SPAN[p.kind] || 3}">
      ${p.sticker ? `<span class="stk">${esc(p.sticker)}</span>` : ""}
      <button class="hit" type="button" data-open="${esc(p.id)}" aria-label="Detail ${esc(p.title)}">
        <div class="vis" style="${tone(p)}">${picture(p)}</div>
        <div class="bx-body">
          <p class="tag">${esc(p.category)}</p>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.subtitle)}</p>
          <p>${t(p.summary)}</p>
        </div>
      </button>
      <div class="bx-foot">
        <button class="btn btn-solid" type="button" data-open="${esc(p.id)}">Lihat detail</button>
        ${links.map((l) => ext(l.url, l.label)).join("")}
      </div>
    </article>`;
  }).join("");

  /* ---------- writing ---------- */
  $("#articles").innerHTML = (D.articles || []).map((a) => {
    const img = safeUrl(a.image), url = safeUrl(a.url);
    return `<article class="art">
      <div class="shot" style="${bg(img)}">${img ? "" : `<div class="paper"><small>${esc(a.outlet)}</small><b>${esc(a.title)}</b><i></i><i></i><i style="width:70%"></i></div>`}</div>
      <div class="body">
        <p class="tag">${t(a.outlet)}</p>
        <h3>${t(a.title)}</h3>
        <p>${t(a.date)}</p>
        ${url ? ext(url, "Baca artikel", "btn-solid") : `<p><mark class="todo">Tambahkan link artikel</mark></p>`}
      </div>
    </article>`;
  }).join("");

  /* ---------- contact ---------- */
  const C = D.contact;
  const emailOk = !isTodo(C.email) && /@/.test(C.email);
  const li = safeUrl(C.linkedin), ig = safeUrl(C.instagram), old = safeUrl(C.oldPortfolio);
  $("#contactRow").innerHTML = [
    emailOk ? `<a class="btn btn-solid" href="mailto:${esc(C.email)}">Kirim email</a><button class="btn btn-line" type="button" id="copyEmail">Salin email</button>` : `<mark class="todo">Isi alamat email di content.js</mark>`,
    li ? ext(li, "LinkedIn") : `<mark class="todo">Tambahkan URL LinkedIn</mark>`,
    cv ? ext(cv, "Lihat CV") : `<mark class="todo">Tambahkan link CV</mark>`,
    ig ? ext(ig, "Instagram") : "",
    old ? ext(old, "Arsip portofolio") : ""
  ].join("") + (emailOk ? `<p class="contact-email">${esc(C.email)}</p>` : "");
  const copyBtn = $("#copyEmail");
  if (copyBtn) copyBtn.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(C.email); $("#copied").textContent = "Alamat email tersalin."; }
    catch { $("#copied").textContent = "Tidak bisa menyalin otomatis. Email: " + C.email; }
  });

  /* ---------- project detail (modal) ---------- */
  const modal = $("#modal"), sheet = modal.querySelector(".sheet");
  const N = D.projects.length;
  let current = -1, lastFocus = null;

  const render = (i) => {
    const p = D.projects[i], im = imgs(p);
    current = i;
    $("#mCat").textContent = p.category;
    $("#mTitle").textContent = p.title;
    $("#mSub").textContent = p.subtitle;
    $("#mMedia").innerHTML = im.length
      ? `<div class="slides" id="slides" tabindex="0" aria-label="Galeri karya">${im.map((x, k) => `<figure><img src="${esc(x.src)}" alt="${esc(isTodo(x.caption) || !x.caption ? p.title + " " + (k + 1) : x.caption)}" loading="lazy">${x.caption ? `<figcaption>${t(x.caption)}</figcaption>` : ""}</figure>`).join("")}</div>
         ${im.length > 1 ? `<div class="slide-ctl"><button type="button" data-s="-1">← Sebelumnya</button><span id="slideNo">1 / ${im.length}</span><button type="button" data-s="1">Berikutnya →</button></div>` : ""}`
      : `<div class="empty-media" style="${tone(p)}"><b>${esc(p.title)}</b><small>${esc(p.category)}</small></div>`;
    const links = (p.links || []).filter((l) => safeUrl(l.url));
    $("#mContent").innerHTML = `
      <p>${t(p.summary)}</p>
      <h3>Konteks</h3><p>${t(p.context)}</p>
      <h3>Yang aku kerjakan</h3><ul>${p.did.map((x) => `<li>${t(x)}</li>`).join("")}</ul>
      ${p.result ? `<h3>Hasil</h3><p>${t(p.result)}</p>` : ""}
      <div class="links">${links.length ? links.map((l) => ext(l.url, l.label, "btn-solid")).join("") : `<mark class="todo">Tambahkan tautan karya jika ada</mark>`}</div>`;
    $("#mPrev").textContent = "← " + D.projects[(i - 1 + N) % N].title;
    $("#mNext").textContent = D.projects[(i + 1) % N].title + " →";
    sheet.scrollTop = 0;
  };
  const open = (id) => {
    const i = D.projects.findIndex((p) => p.id === id);
    if (i < 0) return;
    if (modal.hidden) lastFocus = document.activeElement;
    render(i);
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    sheet.focus();
  };
  const close = () => {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (location.hash.startsWith("#p-")) history.replaceState(null, "", location.pathname + location.search);
    if (lastFocus) lastFocus.focus();
  };
  const go = (id) => { if (location.hash === "#p-" + id) open(id); else location.hash = "p-" + id; };
  const slide = (dir) => {
    const s = $("#slides");
    if (!s) return;
    const n = s.children.length, w = s.clientWidth + 10;
    const k = Math.max(0, Math.min(n - 1, Math.round(s.scrollLeft / w) + dir));
    s.scrollTo({ left: k * w, behavior: "smooth" });
    const no = $("#slideNo");
    if (no) no.textContent = `${k + 1} / ${n}`;
  };

  document.addEventListener("click", (ev) => {
    const o = ev.target.closest("[data-open]");
    if (o) { ev.preventDefault(); go(o.dataset.open); return; }
    if (ev.target.closest("[data-close]")) close();
    const s = ev.target.closest("[data-s]");
    if (s) slide(+s.dataset.s);
  });
  $("#mPrev").addEventListener("click", () => go(D.projects[(current - 1 + N) % N].id));
  $("#mNext").addEventListener("click", () => go(D.projects[(current + 1) % N].id));
  document.addEventListener("keydown", (ev) => {
    if (modal.hidden) return;
    if (ev.key === "Escape") close();
    if (ev.key === "ArrowRight") slide(1);
    if (ev.key === "ArrowLeft") slide(-1);
    if (ev.key === "Tab") {
      const f = [...sheet.querySelectorAll("button,a[href],[tabindex='0']")].filter((x) => x.offsetParent);
      if (!f.length) return;
      if (ev.shiftKey && document.activeElement === f[0]) { ev.preventDefault(); f[f.length - 1].focus(); }
      else if (!ev.shiftKey && document.activeElement === f[f.length - 1]) { ev.preventDefault(); f[0].focus(); }
    }
  });
  const route = () => { const h = location.hash.slice(1); if (h.startsWith("p-")) open(h.slice(2)); else close(); };
  window.addEventListener("hashchange", route);
  route();

  /* ---------- nav ---------- */
  const menu = $("#menu"), menuBtn = $("#menuBtn");
  const setMenu = (on) => { menu.classList.toggle("open", on); menuBtn.setAttribute("aria-expanded", on); menuBtn.textContent = on ? "Tutup" : "Menu"; };
  menuBtn.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  menu.addEventListener("click", (ev) => { if (ev.target.closest("a")) setMenu(false); });
  const navLinks = [...menu.querySelectorAll("a")];
  if ("IntersectionObserver" in window) {
    const navObs = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) navLinks.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + en.target.id)); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach((s) => navObs.observe(s));
  }

  /* ---------- draft banner ---------- */
  const todos = document.querySelectorAll("mark.todo").length;
  let dismissed = false;
  try { dismissed = sessionStorage.getItem("draftClosed") === "1"; } catch {}
  if (todos && !dismissed) { $("#todoCount").textContent = todos; $("#draft").hidden = false; }
  $("#draftClose").addEventListener("click", () => { $("#draft").hidden = true; try { sessionStorage.setItem("draftClosed", "1"); } catch {} });
}
