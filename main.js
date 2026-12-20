/* =====================================================================
   SHREYA, PRODUCT PORTFOLIO
   One script, many pages. Shared shell first (header, footer, page
   transitions, cursor, theme), then one module per page.
   Animation is powered by anime.js v4 (vendor/anime.umd.min.js).
   ===================================================================== */
(() => {
  const A = window.anime;
  const { animate, createTimeline, stagger, splitText, createAnimatable, utils, svg } = A;
  const C = window.CONTENT;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const pad = (n) => String(n).padStart(2, "0");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const txt = (s) => (/^\[/.test(s) ? `<span class="todo">${esc(s)}</span>` : esc(s));
  const html = document.documentElement;
  const page = document.body.dataset.page;
  const reducedOS = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nomo = () => html.classList.contains("nomo") || reducedOS;
  const applySpeed = () => { try { A.engine.speed = nomo() ? 60 : 1; } catch (e) { /* ignore */ } };
  applySpeed();

  // the page arrived through a transition curtain (so content should wait for it to lift)
  const arrivedByCurtain = html.classList.contains("tn");
  const START = arrivedByCurtain ? 1150 : 150;

  const projBySlug = (s) => C.projects.find((p) => p.slug === s);
  const mediaHTML = (p) => p.img
    ? `<div class="shot"><img src="${p.img}" alt="${esc(p.title)} screenshot" loading="lazy" /></div>`
    : `<div class="shot"><div class="poster" style="--h:${p.hue}"><i></i><i></i><b>${esc(p.poster || p.title)}</b><span>${esc(p.title)}</span></div></div>`;
  const projURL = (p) => `project.html?p=${p.slug}`;

  /* ============================== SHELL ============================== */
  const NAV = [["Work", "work.html", C.projects.length], ["Journey", "journey.html"], ["About", "about.html"], ["Lab", "lab.html", C.lab.length], ["Contact", "contact.html"]];
  const fileName = location.pathname.split("/").pop() || "index.html";
  const activeFor = page === "project" ? "work.html" : fileName;

  // plus marks where the editorial grid lines cross
  const gl = $(".grid-lines");
  [25, 50, 75].forEach((x) => [33.34, 66.67].forEach((y) => gl.insertAdjacentHTML("beforeend", `<i class="x" style="left:${x}%;top:${y}%"></i>`)));

  const bar = document.createElement("header");
  bar.className = "bar";
  bar.innerHTML = `
    <a class="logo" href="index.html" data-label="Home">Shreya<sup>PM</sup></a>
    <nav class="nav" id="nav">${NAV.map(([l, h, n]) => `<a href="${h}" data-label="${l}" class="${h === activeFor ? "on" : ""}">${l}${n ? `<sup>${pad(n)}</sup>` : ""}</a>`).join("")}</nav>
    <div class="tools">
      <button class="tog" id="t-theme" type="button" aria-pressed="false" aria-label="Toggle dark mode"><span>Dark</span><i></i></button>
      <button class="tog" id="t-motion" type="button" aria-pressed="true" aria-label="Toggle motion"><span>Motion</span><i></i></button>
      <button class="menu-btn" id="menu" type="button">Menu</button>
    </div>`;
  document.body.prepend(bar);

  const foot = document.createElement("footer");
  foot.className = "foot";
  foot.innerHTML = `
    <span>© ${new Date().getFullYear()} Shreya</span>
    <span>${esc(C.location)} · <span id="clock">--:--:--</span> IST</span>
    <span><a href="${C.links[1].href}" target="_blank" rel="noopener">GitHub</a> · <a href="${C.links[0].href}" target="_blank" rel="noopener">LinkedIn</a></span>
    <span class="r">Designed like a film</span>`;
  document.body.appendChild(foot);
  const tickClock = () => { const c = $("#clock"); if (c) c.textContent = new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata" }); };
  tickClock(); setInterval(tickClock, 1000);

  // mobile menu
  $("#menu").addEventListener("click", () => {
    const open = $("#nav").classList.toggle("open");
    document.body.classList.toggle("menu-open", open);
    $("#menu").textContent = open ? "Close" : "Menu";
  });

  // theme + motion toggles
  const setTheme = (t) => { html.setAttribute("data-theme", t); localStorage.setItem("theme", t); $("#t-theme").setAttribute("aria-pressed", t === "dark"); window.dispatchEvent(new Event("themechange")); };
  $("#t-theme").setAttribute("aria-pressed", html.getAttribute("data-theme") === "dark");
  $("#t-theme").addEventListener("click", () => setTheme(html.getAttribute("data-theme") === "dark" ? "light" : "dark"));
  $("#t-motion").setAttribute("aria-pressed", !html.classList.contains("nomo"));
  $("#t-motion").addEventListener("click", () => {
    const off = html.classList.toggle("nomo");
    localStorage.setItem("motion", off ? "off" : "on");
    $("#t-motion").setAttribute("aria-pressed", !off);
    applySpeed(); window.dispatchEvent(new Event("motionchange"));
  });

  /* ---------- page transitions (curtain) ---------- */
  const curtain = $("#curtain"), curtainLabel = $("#curtain-label");
  const labelHTML = (l) => esc(l.replace(/\.$/, "")) + "<em>.</em>";
  function curtainOut() {
    if (!arrivedByCurtain) return;
    curtainLabel.innerHTML = labelHTML(sessionStorage.getItem("tn") || "");
    sessionStorage.removeItem("tn");
    utils.set(curtain, { translateY: "0%" });
    html.classList.remove("tn");
    animate(curtainLabel, { opacity: [1, 0], translateY: [0, -40], duration: 600, delay: 450, ease: "inQuad" });
    animate(curtain, { translateY: ["0%", "-101%"], duration: 1000, delay: 400, ease: "inOutExpo" });
  }
  function leave(label, href) {
    if (nomo()) { sessionStorage.setItem("tn", label); location.href = href; return; }
    sessionStorage.setItem("tn", label);
    curtainLabel.innerHTML = labelHTML(label);
    utils.set(curtainLabel, { opacity: 0, translateY: 40 });
    animate(curtainLabel, { opacity: [0, 1], translateY: [40, 0], duration: 700, delay: 350, ease: "outExpo" });
    animate(curtain, { translateY: ["101%", "0%"], duration: 800, ease: "inOutExpo", onComplete: () => { location.href = href; } });
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank") return;
    const href = a.getAttribute("href");
    if (!href || href.startsWith("#") || /^(https?:|mailto:|tel:)/.test(href)) return;
    e.preventDefault();
    if (page === "home" && href === "index.html") { scrollTo({ top: 0 }); return; }
    leave(a.dataset.label || a.textContent.trim().split("\n")[0], href);
  });
  addEventListener("pageshow", (e) => { if (e.persisted) { utils.set(curtain, { translateY: "101%" }); html.classList.remove("tn"); } });

  /* ---------- cursor ---------- */
  const cur = createAnimatable("#cursor", { x: 420, y: 420, ease: "out(3)" });
  const curEl = $("#cursor"), curLabel = $("span", curEl);
  const mouse = { x: -999, y: -999 };
  addEventListener("pointermove", (e) => {
    mouse.x = e.clientX; mouse.y = e.clientY;
    document.body.classList.add("has-pointer");
    cur.x(e.clientX); cur.y(e.clientY);
  });
  addEventListener("pointerover", (e) => {
    const t = e.target.closest("[data-cursor]");
    curEl.classList.toggle("big", !!t);
    curEl.classList.toggle("small", !t && !!e.target.closest("a,button,.fuel"));
    if (t) curLabel.textContent = t.dataset.cursor;
  });

  /* ---------- shared helpers ---------- */
  function magnetic(el, strength = 0.35) {
    const m = createAnimatable(el, { x: 500, y: 500, ease: "out(3)" });
    el.addEventListener("pointermove", (e) => { const r = el.getBoundingClientRect(); m.x((e.clientX - r.left - r.width / 2) * strength); m.y((e.clientY - r.top - r.height / 2) * strength * 1.4); });
    el.addEventListener("pointerleave", () => { m.x(0); m.y(0); });
  }
  function tilt(card, max = 12) {
    const t = createAnimatable(card, { rotateX: 500, rotateY: 500, ease: "out(3)" });
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect(); const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      t.rotateY((px - 0.5) * max); t.rotateX(-(py - 0.5) * max);
      card.style.setProperty("--px", px * 100 + "%"); card.style.setProperty("--py", py * 100 + "%");
    });
    card.addEventListener("pointerleave", () => { t.rotateX(0); t.rotateY(0); });
  }
  const fixClip = (words) => words.forEach((w) => { const p = w.parentElement; if (p && p !== w.closest("h1,h2,h3")) { p.style.paddingBottom = "0.16em"; p.style.marginBottom = "-0.16em"; } });

  // scroll registry
  const ticks = []; let ticking = false;
  const frame = () => { ticking = false; ticks.forEach((f) => f()); };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);

  // reveal on scroll: .rv blocks and split headlines
  const splits = new Map();
  $$("h1.split, .h2.split").forEach((el) => {
    const s = splitText(el, { words: { wrap: "clip" } });
    fixClip(s.words); utils.set(s.words, { translateY: "118%" }); splits.set(el, s);
  });
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    const el = en.target; io.unobserve(el);
    const sp = splits.get(el);
    if (sp) animate(sp.words, { translateY: ["118%", "0%"], duration: 1100, ease: "outExpo", delay: stagger(70, { start: el.matches("h1") ? START : 0 }) });
    if (el.matches(".rv")) {
      animate(el, { opacity: [0, 1], translateY: [28, 0], duration: 900, ease: "outExpo", delay: (parseFloat(el.style.getPropertyValue("--d")) || 0) * 1000 + (el.closest(".page-head") ? START + 300 : 0) });
      const b = $("b[data-n]", el); if (b) countUp(b);
    }
  }), { threshold: 0.2 });
  const observe = (sel, root = document) => $$(sel, root).forEach((el) => io.observe(el));
  splits.forEach((s, el) => io.observe(el));
  function countUp(b) {
    const to = +b.dataset.n, dec = +b.dataset.dec, suffix = b.dataset.suffix, o = { v: 0 };
    animate(o, { v: to, duration: 1600, ease: "outExpo", onUpdate: () => { b.innerHTML = o.v.toFixed(dec) + (suffix ? `<em>${esc(suffix)}</em>` : ""); } });
  }
  const marquee = (el, items) => {
    const m = items.map((x) => `<span>${esc(x)}</span>`).join(""); el.innerHTML = m + m;
    animate(el, { translateX: ["0%", "-50%"], duration: 42000, ease: "linear", loop: true });
  };
  function manifesto(host, textEl, text) {
    textEl.innerHTML = text.split(" ").map((w) => `<span class="w">${esc(w)}</span>`).join(" ");
    const words = $$(".w", textEl);
    ticks.push(() => {
      const r = host.getBoundingClientRect(), vh = innerHeight;
      const p = clamp(-r.top / (r.height - vh), 0, 1);
      const lit = Math.ceil(clamp(p * 1.2, 0, 1) * words.length);
      words.forEach((w, i) => w.classList.toggle("on", i < lit));
    });
  }
  const statsHTML = () => C.stats.map((s, i) => `<div class="stat rv" style="--d:${i * 0.1}"><b data-n="${s.n}" data-dec="${s.dec || 0}" data-suffix="${esc(s.suffix)}">0</b><span class="label">${esc(s.label)}</span></div>`).join("");

  /* ============================== PAGES ============================== */
  const PAGES = {};

  /* ---------- HOME ---------- */
  PAGES.home = () => {
    $("#hero-title").innerHTML = C.hero.lines.map((l) => `<span class="ln"><span>${l}</span></span>`).join("");
    $("#hero-sub").textContent = C.hero.sub;
    $("#hero-hint").textContent = C.hero.hint;
    $("#hero-year").textContent = "Portfolio " + new Date().getFullYear();
    marquee($("#marquee"), C.marquee);
    $("#stats").innerHTML = statsHTML();

    const feat = [C.projects[0], C.projects[4], C.projects[3]];
    $("#feat").innerHTML = feat.map((p, i) => `<a class="feat-card rv" style="--d:${i * 0.1}" href="${projURL(p)}" data-label="${esc(p.title)}" data-cursor="View">
      ${mediaHTML(p)}<div class="feat-meta"><h3>${esc(p.title)}</h3><span class="label">${p.year}</span></div><p class="tag">${esc(p.tagline)}</p></a>`).join("");

    $("#rows").innerHTML = [
      ["01", "Work", "work.html", `${C.projects.length} projects`], ["02", "Journey", "journey.html", "Stories and timeline"],
      ["03", "About", "about.html", "How I think"], ["04", "Lab", "lab.html", `${C.lab.length} experiments`], ["05", "Contact", "contact.html", "Say hello"],
    ].map(([n, t, h, s]) => `<a class="row rv" href="${h}" data-label="${t}"><span class="label">${n}</span><h3>${t}</h3><span class="label">${s}</span><span class="arrow">↗</span></a>`).join("");

    manifesto($("#manifesto"), $("#manifesto-text"), C.manifesto);
    observe(".rv");
    initField($("#field"));
    utils.set("#hero-title .ln > span", { translateY: "105%" });
    utils.set([".hero-top", ".hero-foot", "#field"], { opacity: 0 });

    const heroIn = () => {
      animate("#hero-title .ln > span", { translateY: ["105%", "0%"], duration: 1400, delay: stagger(140), ease: "outExpo" });
      animate([".hero-top", ".hero-foot"], { opacity: [0, 1], duration: 1200, delay: 700, ease: "outQuad" });
      animate("#field", { opacity: [0, 1], duration: 1800, delay: 300, ease: "outQuad" });
    };
    if (html.classList.contains("intro")) playIntro(heroIn);
    else { curtainOut(); setTimeout(heroIn, nomo() ? 0 : arrivedByCurtain ? 1000 : 100); }
  };

  // the hero field: dots of "user signal" that cluster around the cursor, and click to find the insight
  function initField(cv) {
    const ctx = cv.getContext("2d");
    let W = 0, H = 0, dots = [], vis = true, last = 0, ink = "#121212", accent = "#ff4b2b", frameN = 0;
    const clusters = [];
    const WORDS = ["pain point", "workaround", "unmet need", "insight", "job to be done", "friction", "quote", "pattern"];
    const rand = (a, b) => a + Math.random() * (b - a);
    const readColors = () => { const cs = getComputedStyle(html); ink = cs.getPropertyValue("--ink").trim() || ink; accent = cs.getPropertyValue("--accent").trim() || accent; };
    function resize() {
      const dpr = Math.min(2, devicePixelRatio || 1), r = cv.getBoundingClientRect();
      W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(clamp((W * H) / 8500, 60, 190));
      dots = Array.from({ length: n }, () => ({ x: rand(0, W), y: rand(0, H), vx: 0, vy: 0, a: rand(0, 6.28), s: rand(1.6, 4.4), sq: Math.random() < 0.5, c: null, ring: 0, ang: 0 }));
      readColors(); draw();
    }
    function local(e) { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
    function insight(x, y) {
      if (clusters.length > 3) clusters.shift().dots.forEach((d) => { d.c = null; });
      const near = dots.filter((d) => !d.c && Math.hypot(d.x - x, d.y - y) < 260).slice(0, 24);
      if (!near.length) return;
      const c = { x, y, t: performance.now(), label: `Insight ${pad(Math.floor(rand(1, 99)))} · ${WORDS[Math.floor(Math.random() * WORDS.length)]}`, dots: near };
      near.forEach((d, i) => { d.c = c; d.ring = rand(46, 92); d.ang = (i / near.length) * 6.283 + rand(-0.1, 0.1); });
      clusters.push(c);
    }
    addEventListener("click", (e) => { if (scrollY < innerHeight * 0.9 && !e.target.closest("a,button,header")) { const p = local(e); insight(p.x, p.y); if (nomo()) draw(); } });
    function step(t) {
      const m = local({ clientX: mouse.x, clientY: mouse.y });
      for (let i = clusters.length - 1; i >= 0; i--) if (t - clusters[i].t > 4800) { clusters[i].dots.forEach((d) => { d.c = null; d.vx += rand(-3, 3); d.vy += rand(-3, 3); }); clusters.splice(i, 1); }
      for (const d of dots) {
        d.a += 0.004;
        if (d.c) {
          const tx = d.c.x + Math.cos(d.ang + t * 0.0004) * d.ring, ty = d.c.y + Math.sin(d.ang + t * 0.0004) * d.ring;
          d.vx += (tx - d.x) * 0.018; d.vy += (ty - d.y) * 0.018;
        } else {
          d.vx += Math.cos(d.a) * 0.012; d.vy += Math.sin(d.a * 1.3) * 0.012;
          const dx = m.x - d.x, dy = m.y - d.y, dist = Math.hypot(dx, dy) || 1;
          if (dist < 200) { const f = (1 - dist / 200) * 0.07; d.vx += (dx / dist) * f; d.vy += (dy / dist) * f; }
          if (dist < 30) { d.vx -= (dx / dist) * 0.25; d.vy -= (dy / dist) * 0.25; }
        }
        d.vx *= 0.93; d.vy *= 0.93; d.x += d.vx; d.y += d.vy;
        if (d.x < -10) d.x = W + 10; if (d.x > W + 10) d.x = -10; if (d.y < -10) d.y = H + 10; if (d.y > H + 10) d.y = -10;
      }
    }
    function draw() {
      ctx.clearRect(0, 0, W, H);
      ctx.lineWidth = 1;
      for (const c of clusters) {
        ctx.strokeStyle = accent; ctx.globalAlpha = 0.28;
        ctx.beginPath(); for (const d of c.dots) { ctx.moveTo(c.x, c.y); ctx.lineTo(d.x, d.y); } ctx.stroke();
        ctx.globalAlpha = 1; ctx.fillStyle = accent; ctx.font = '500 10px "JetBrains Mono", monospace';
        ctx.fillText(c.label.toUpperCase(), c.x + 12, c.y - 12);
        ctx.beginPath(); ctx.arc(c.x, c.y, 3, 0, 6.283); ctx.fill();
      }
      for (const d of dots) {
        ctx.globalAlpha = d.c ? 1 : 0.5; ctx.fillStyle = d.c ? accent : ink;
        if (d.sq) ctx.fillRect(d.x - d.s / 2, d.y - d.s / 2, d.s, d.s); else { ctx.beginPath(); ctx.arc(d.x, d.y, d.s / 2, 0, 6.283); ctx.fill(); }
      }
      ctx.globalAlpha = 1;
    }
    function loop(t) {
      requestAnimationFrame(loop);
      if (!vis || document.hidden || nomo()) return;
      if (t - last < 14) return; last = t;
      if (++frameN % 40 === 0) readColors();
      step(t); draw();
    }
    new IntersectionObserver((en) => { vis = en[0].isIntersecting; }).observe(cv);
    addEventListener("themechange", () => { readColors(); draw(); });
    addEventListener("resize", resize);
    resize(); requestAnimationFrame(loop);
  }

  // the intro: one screen. hey, i'm shreya. then the pitch. then in.
  function playIntro(done) {
    const intro = $("#intro");
    sessionStorage.removeItem("tn");
    document.body.classList.add("locked");
    const hey = splitText("#i-hey", { chars: { class: "c" } });
    const pitch = splitText("#i-pitch", { words: { class: "w" } });
    utils.set(hey.chars, { opacity: 0 });
    utils.set(pitch.words, { opacity: 0 });
    let finished = false;
    const counter = { v: 0 }, cEl = $("#i-count");
    const total = 9800;
    animate("#i-bar", { scaleX: [0, 1], duration: total, ease: "linear" });
    animate(counter, { v: 100, duration: total, ease: "linear", onUpdate: () => { cEl.textContent = pad(Math.round(counter.v)); } });

    const tl = createTimeline({ defaults: { ease: "outExpo" } });
    tl.set("#i-hey", { opacity: 1 }, 800)
      .add(hey.chars, { opacity: [0, 1], color: ["#ff4b2b", "#f1f0ec"], duration: 360, delay: stagger(80), ease: "linear" }, 800)
      .add("#i-hey", { opacity: 0, translateY: -18, filter: "blur(10px)", duration: 650, ease: "inQuad" }, 3300)
      .set("#i-pitch", { opacity: 1 }, 3900)
      .add(pitch.words, { opacity: [0, 1], translateY: [26, 0], filter: ["blur(12px)", "blur(0px)"], duration: 900, delay: stagger(95) }, 3900)
      .call(() => reveal(), 8700);

    function reveal(fast) {
      if (finished) return; finished = true; tl.pause();
      sessionStorage.setItem("intro", "1");
      const dur = nomo() ? 1 : fast ? 900 : 1900;
      const max = Math.hypot(innerWidth, innerHeight) / 2 + 120, st = { r: 0 };
      intro.classList.add("iris");
      animate("#i-pitch", { scale: [1, 1.12], opacity: [1, 0], duration: dur * 0.6, ease: "inQuad" });
      animate("#i-hey", { opacity: 0, duration: 300 });
      animate(st, { r: max, duration: dur, ease: "inOutCubic", onUpdate: () => intro.style.setProperty("--r", st.r + "px"),
        onComplete: () => { intro.classList.add("gone"); html.classList.remove("intro"); document.body.classList.remove("locked"); } });
      setTimeout(done, dur * 0.5);
    }
    $("#skip").addEventListener("click", () => reveal(true));
    addEventListener("keydown", (e) => { if (!finished && ["Enter", "Escape", " "].includes(e.key)) { e.preventDefault(); reveal(true); } });
    if (nomo()) reveal(true);
  }

  /* ---------- WORK ---------- */
  PAGES.work = () => {
    curtainOut();
    $("#work-count").textContent = `(${pad(C.projects.length)})`;
    // the showcase: each project is a big card that stacks over the last as you scroll
    const total = C.projects.length;
    $("#shows").innerHTML = C.projects.map((p, i) => {
      const cs = C.cases[p.slug] || {};
      const subs = (cs.shots || []).slice(1, 3);
      const metrics = p.beats[p.beats.length - 1].metrics || [];
      return `<article class="show" style="--i:${i};--h:${p.hue}">
        <a class="show-in" href="${projURL(p)}" data-label="${esc(p.title)}" data-cursor="Open">
          <div class="show-copy rv">
            <span class="label">${pad(i + 1)} / ${pad(total)} · ${p.year} · ${esc(p.kind)}</span>
            <h2>${esc(p.title)}</h2>
            <p class="tag">${esc(p.tagline)}</p>
            <div class="metrics">${metrics.map((m) => `<span class="chip">${txt(m)}</span>`).join("")}</div>
            <span class="show-cta">Read the case study <i>↗</i></span>
          </div>
          <div class="show-media rv" style="--d:0.12">
            <div class="sm-main">${mediaHTML(p)}</div>
            ${subs.map((s, k) => `<div class="sm-sub s${k + 1}"><img src="${s.img}" alt="${esc(s.title)}" loading="lazy" /></div>`).join("")}
          </div>
        </a></article>`;
    }).join("");

    const list = $("#list");
    list.innerHTML = C.projects.map((p, i) => `<a class="item rv" href="${projURL(p)}" data-label="${esc(p.title)}" data-i="${i}">
      <span class="label">${pad(i + 1)}</span><h3>${esc(p.title)}</h3><div class="tags">${p.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
      <span class="label yr">${p.year}</span><span class="arrow">↗</span></a>`).join("");
    observe(".rv");
    // the floating preview that follows the cursor
    const peek = $("#peek"), pk = createAnimatable(peek, { x: 600, y: 600, rotate: 500, ease: "out(3)" });
    let lastX = 0;
    $$(".item", list).forEach((it) => {
      it.addEventListener("pointerenter", () => { peek.innerHTML = mediaHTML(C.projects[+it.dataset.i]); animate(peek, { opacity: 1, scale: [0.6, 1], duration: 500, ease: "outExpo" }); });
      it.addEventListener("pointerleave", () => animate(peek, { opacity: 0, scale: 0.6, duration: 350, ease: "outQuad" }));
      it.addEventListener("pointermove", (e) => { pk.x(e.clientX - 180); pk.y(e.clientY - 112); pk.rotate(clamp((e.clientX - lastX) * 0.5, -10, 10)); lastX = e.clientX; });
    });
  };

  /* ---------- PROJECT (one template, five films) ---------- */
  const VIZ = {
    auth: () => `
      <div class="bubble" data-b="0">How long until I can launch? What will block me?</div>
      <div class="fric" data-b="1">${[["GitHub", "no gate", 12], ["Notion", "review queue", 45], ["Spotify", "user quota", 72], ["Google", "verification wall", 100]]
        .map(([n, t, w]) => `<div class="fric-row"><span>${n}</span><div class="fric-bar"><i data-w="${w}"></i></div><em>${t}</em></div>`).join("")}</div>
      <div class="ev" data-b="2"><span class="t">TESTED</span><span class="d">DOCUMENTED</span><span class="r">REPORTED</span><span class="u">UNCERTAIN</span></div>
      <div class="live-badge" data-b="3"><i></i>LIVE · /llms.txt for other agents</div>`,
    journey: () => {
      const nodes = ["Install", "Info", "Theme", "Content", "Publish", "Share", "Upgrade"];
      return `
      <div class="j-track" data-b="0">${nodes.map((n, i) => `<div class="j-node${[4, 5, 6].includes(i) ? " drop" : ""}"><b>${i + 1}</b>${n}</div>`).join("")}</div>
      <div class="j-chips fear" data-b="1"><span>mobile-first</span><span>UPI-first</span><span>fear of going public</span><span>no content ready</span></div>
      <div class="j-chips fix" data-b="2"><span>Instant preview</span><span>3 to 5 question onboarding</span><span>Completion score</span><span>Festival kit</span><span>ROI-first upgrade</span></div>
      <div class="j-kpis" data-b="3"><div><b>+10%</b>free to paid<br>target</div><div><b>80%+</b>setup score<br>target</div><div><b>Lower</b>30 to 90 day churn<br>target</div></div>`;
    },
    energy: () => `
      <svg viewBox="0 0 400 210" aria-hidden="true">
        <line class="grid" x1="20" y1="170" x2="385" y2="170"/>
        <text x="30" y="190">6AM</text><text x="165" y="190">NOON</text><text x="262" y="190">6PM</text><text x="345" y="190">10PM</text>
        <g data-b="0"><rect x="250" y="40" width="95" height="130" fill="rgba(255,75,43,.12)"/>
          <path class="draw s-ink" d="M20 130 H110 V112 H250 V60 H345 V112 H385" stroke-width="2"/>
          <text class="t-acc" x="256" y="92">PEAK +40%</text></g>
        <g data-b="1"><path d="M40 170 C90 170 115 72 175 72 C235 72 260 170 310 170 Z" fill="rgba(201,130,0,.16)"/>
          <path class="draw s-amb" d="M40 170 C90 170 115 72 175 72 C235 72 260 170 310 170" stroke-width="2"/>
          <text class="t-amb" x="128" y="128">SOLAR, UNUSED</text></g>
        <g data-b="2"><path class="draw s-acc" d="M300 56 C282 6 214 6 190 56" stroke-width="2"/>
          <polygon class="f-acc" points="190,64 182,51 197,52"/><text class="t-acc" x="140" y="22">SHIFT THE LOAD</text></g>
      </svg>
      <div class="badge" data-b="3">up to 25% lower cost, projected</div>`,
    zoning: () => `
      <svg viewBox="0 0 400 210" aria-hidden="true">
        <g data-b="0"><path class="draw s-ink" d="M40 160 L120 40 L250 70 L270 170 Z" stroke-width="1.5"/>
          <path class="draw s-acc" d="M270 170 L40 160" stroke-width="4"/>
          <text class="t-acc" x="140" y="190">ROAD EDGE</text><text x="150" y="108">PLOT</text></g>
        <g data-b="1"><path d="M72 148 L128 66 L232 90 L246 152 Z" fill="rgba(255,75,43,.12)" class="s-acc" stroke-width="1.5" stroke-dasharray="4 4"/>
          <text class="t-acc" x="96" y="124">BUILDABLE ENVELOPE</text>
          <text x="292" y="30">RULES, EACH CITED</text><text x="292" y="48">FAR</text><text x="292" y="64">SETBACKS</text><text x="292" y="80">ROAD HEIGHT</text></g>
        <g data-b="2"><g class="f-acc" fill-opacity=".5" stroke="var(--accent)" stroke-width="1">
          <rect x="296" y="118" width="22" height="72"/><rect x="328" y="164" width="30" height="26"/><rect x="334" y="120" width="16" height="44"/>
          <rect x="368" y="130" width="10" height="60"/><rect x="378" y="164" width="16" height="26"/></g>
          <text x="302" y="204">A</text><text x="338" y="204">B</text><text x="376" y="204">C</text></g>
      </svg>
      <div class="checks" data-b="3"><span>✓ SETBACKS</span><span>✓ FAR</span><span>✓ HEIGHT</span><span>✓ PARKING</span></div>`,
    journal: () => `
      <div data-b="0"><div class="skel-cap">Dear diary, today felt…</div><div class="skel"><i></i><i></i><i></i></div></div>
      <svg viewBox="0 0 400 90" data-b="1" aria-hidden="true"><path class="draw s-acc" d="M10 60 C40 8 60 8 90 50 S140 92 170 50 S230 6 260 44 S330 86 390 24" stroke-width="2.5"/><text x="10" y="86">MOOD OVER TIME</text></svg>
      <div class="tagrow" data-b="2"><span>Private by design</span><span>Grounded chat</span><span>Entry history</span></div>
      <div class="tagrow" data-b="3"><span>calm</span><span>hopeful</span><span>tired</span><span class="x">Export JSON · TXT · CSV</span></div>`,
  };
  const VIZ_CAP = { auth: "Illustrative", journey: "User journey", energy: "Illustrative", zoning: "Simplified", journal: "Illustrative" };

  function revealEl(el) {
    const isSvg = el instanceof SVGElement;
    animate(el, isSvg ? { opacity: [0, 1], duration: 500 } : { opacity: [0, 1], translateY: [14, 0], duration: 700, ease: "outExpo" });
    const paths = $$("path.draw", el);
    if (paths.length) animate(svg.createDrawable(paths), { draw: ["0 0", "0 1"], duration: 1300, ease: "inOutQuad", delay: stagger(140) });
    const bars = $$("[data-w]", el);
    if (bars.length) animate(bars, { width: ["0%", (t) => t.dataset.w + "%"], duration: 900, ease: "outExpo", delay: stagger(130) });
  }
  function setBeat(root, k) {
    $$("[data-b]", root).forEach((el) => {
      const should = +el.dataset.b <= k;
      if (should && !el._on) { el._on = true; revealEl(el); }
      else if (!should && el._on) { el._on = false; animate(el, { opacity: 0, duration: 300, ease: "outQuad" }); }
    });
  }

  // click any screen to see it full size, then use the arrows or keys to move between screens
  function lightbox(shots) {
    const lb = document.createElement("div");
    lb.className = "lb"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true"); lb.setAttribute("aria-label", "Screenshot viewer");
    lb.innerHTML = `<button class="lb-x" aria-label="Close viewer">Close</button>
      <button class="lb-p" aria-label="Previous screen">←</button><button class="lb-n" aria-label="Next screen">→</button>
      <figure><img alt="" /><figcaption></figcaption></figure>`;
    document.body.appendChild(lb);
    const img = $("img", lb), cap = $("figcaption", lb);
    let i = 0, isOpen = false, opener = null;
    const show = (k) => { i = (k + shots.length) % shots.length; img.src = shots[i].img; img.alt = shots[i].title; cap.innerHTML = `<span class="label">${pad(i + 1)} / ${pad(shots.length)}</span>${esc(shots[i].title)}`; };
    const open = (k, from) => {
      show(k); isOpen = true; opener = from; lb.classList.add("on"); document.body.classList.add("locked");
      animate(lb, { opacity: [0, 1], duration: 300, ease: "outQuad" });
      animate($("figure", lb), { scale: [0.94, 1], translateY: [24, 0], duration: 700, ease: "outExpo" });
      $(".lb-x", lb).focus();
    };
    const close = () => {
      if (!isOpen) return; isOpen = false; document.body.classList.remove("locked");
      animate(lb, { opacity: 0, duration: 220, ease: "outQuad", onComplete: () => lb.classList.remove("on") });
      if (opener) opener.focus();
    };
    $$(".wfig").forEach((b) => b.addEventListener("click", () => open(+b.dataset.zoom, b)));
    $(".lb-x", lb).addEventListener("click", close);
    $(".lb-p", lb).addEventListener("click", (e) => { e.stopPropagation(); show(i - 1); });
    $(".lb-n", lb).addEventListener("click", (e) => { e.stopPropagation(); show(i + 1); });
    lb.addEventListener("click", (e) => { if (e.target === lb || e.target.tagName === "FIGURE") close(); });
    addEventListener("keydown", (e) => {
      if (!isOpen) return;
      if (e.key === "Escape") close(); else if (e.key === "ArrowLeft") show(i - 1); else if (e.key === "ArrowRight") show(i + 1);
    });
  }

  PAGES.project = () => {
    const slug = new URLSearchParams(location.search).get("p");
    const idx = Math.max(0, C.projects.findIndex((p) => p.slug === slug));
    const p = C.projects[idx], nx = C.projects[(idx + 1) % C.projects.length], nb = p.beats.length;
    document.title = `${p.title} | Shreya`;
    const host = (() => { try { return new URL(p.links[0].href).host; } catch (e) { return "github.com/shreyahhh"; } })();

    const cs = C.cases[p.slug] || {};
    const shots = cs.shots || [];
    const numsHTML = (cs.numbers || []).map((m, i) => `<div class="num rv" style="--d:${i * 0.08}"><b ${m.t ? "" : `data-n="${m.n}" data-dec="0" data-suffix="${esc(m.suffix || "")}"`}>${m.t ? esc(m.t) : "0"}</b><span>${esc(m.label)}</span></div>`).join("");
    const headHTML = (label, h, right) => `<div class="sec-head"><div><p class="label" style="margin-bottom:18px">${label}</p><h2 class="h2 split">${h}</h2></div>${right ? `<span class="label">${right}</span>` : ""}</div>`;
    const walkHTML = shots.length
      ? `<section class="walk" id="walk">${headHTML("Inside the product", "Real screens, <em>real thinking.</em>", `${pad(shots.length)} screens`)}
          ${shots.map((s, i) => `<figure class="wrow${i % 2 ? " flip" : ""}">
            <button class="wfig rv" data-zoom="${i}" data-cursor="Zoom" aria-label="Zoom into screen ${i + 1}"><div class="chrome"><i></i><i></i><i></i><span>${esc(host)}</span></div><img src="${s.img}" alt="${esc(s.title)}" loading="lazy" /></button>
            <figcaption class="wcap rv"><span class="label">Screen ${pad(i + 1)} / ${pad(shots.length)}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></figcaption></figure>`).join("")}
        </section>`
      : cs.board
        ? `<section class="walk" id="walk">${headHTML("The journey map", "Stage by stage, <em>where they leave.</em>", `${cs.board.filter((b) => b.drop).length} drop-off points`)}
            <div class="board">${cs.board.map((b, i) => `<div class="bcol rv${b.drop ? " has-drop" : ""}" style="--d:${i * 0.07}"><span class="label">${pad(i + 1)}</span><h3>${esc(b.stage)}</h3><p class="bnote">${esc(b.note)}</p>${b.drop ? `<p class="bdrop"><i></i>${esc(b.drop)}</p>` : ""}<p class="bfix"><span class="label">Fix</span>${esc(b.fix)}</p></div>`).join("")}</div>
          </section>`
        : "";
    const decideHTML = (cs.decisions || []).length
      ? `<section class="decide">${headHTML("Product thinking", "Decisions, <em>and trade-offs.</em>")}
          <div class="dgrid">${cs.decisions.map((d, i) => `<div class="dcard rv" style="--d:${(i % 2) * 0.08}"><span class="dtag t-${d.tag.toLowerCase().replace(/\s+/g, "")}">${esc(d.tag)}</span><p>${esc(d.text)}</p></div>`).join("")}</div>
        </section>`
      : "";
    const tryHTML = `<section class="try"><p class="label" style="margin-bottom:20px">Take a look</p>
        ${p.links.map((l) => `<a class="try-row rv" href="${esc(l.href)}" target="_blank" rel="noopener" data-cursor="Open"><h3>${esc(l.label)}</h3><span class="label">${esc((() => { try { return new URL(l.href).host; } catch (e) { return ""; } })())}</span><i>↗</i></a>`).join("")}
      </section>`;

    $("#proj").innerHTML = `
      <section class="proj-head">
        <div class="proj-top label"><a href="work.html" data-label="Work">← All work</a><span><b>${pad(idx + 1)}</b> / ${pad(C.projects.length)} · ${p.year} · ${esc(p.kind)}</span></div>
        <h1 class="proj-title split">${esc(p.title)}</h1>
        <div class="proj-info">
          <p class="tag rv">${esc(p.tagline)}</p>
          <dl class="rv">${Object.entries(p.meta).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${txt(v)}</dd></div>`).join("")}</dl>
          <div class="rv"><p class="label" style="margin-bottom:10px">Take a look</p><div class="pj-links">${p.links.map((l) => `<a href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("")}</div></div>
        </div>
      </section>
      <div class="proj-hero rv"><div class="chrome"><i></i><i></i><i></i><span>${esc(host)}</span></div>${mediaHTML(p)}</div>
      <section class="case-over">
        <div class="co-text rv"><p class="label" style="margin-bottom:18px">Overview</p><p class="co-lede">${txt(cs.overview || p.tagline)}</p></div>
        <div class="co-nums">${numsHTML}</div>
      </section>
      <section class="film" style="--beats:${nb}" id="film">
        <div class="film-stick">
          <div>
            <div class="film-count"><b id="fc">01</b><span>/ ${pad(nb)}</span></div>
            <div class="beats">${p.beats.map((b, j) => `<div class="beat"><p class="label">${esc(b.label)}</p><p>${txt(b.text)}</p>
              ${b.metrics ? `<div class="metrics">${b.metrics.map((m) => `<span class="chip">${txt(m)}</span>`).join("")}</div>` : ""}</div>`).join("")}</div>
          </div>
          <div class="viz" data-cap="${VIZ_CAP[p.viz]}">${VIZ[p.viz]()}</div>
          <div class="rail">${p.beats.map(() => "<i></i>").join("")}</div>
        </div>
      </section>
      ${walkHTML}
      ${decideHTML}
      ${tryHTML}
      <a class="next" href="${projURL(nx)}" data-label="${esc(nx.title)}" data-cursor="Next">
        <p class="label" style="margin-bottom:24px">Next project · ${pad(((idx + 1) % C.projects.length) + 1)}</p>
        <h2>${esc(nx.title)} <em>→</em></h2>
      </a>`;

    // re-run the split now that the title exists
    const t = $(".proj-title"); const s = splitText(t, { words: { wrap: "clip" } }); fixClip(s.words); utils.set(s.words, { translateY: "118%" });
    splits.set(t, s); io.observe(t);
    $$(".h2.split", $("#proj")).forEach((h) => { const sp = splitText(h, { words: { wrap: "clip" } }); fixClip(sp.words); utils.set(sp.words, { translateY: "118%" }); splits.set(h, sp); io.observe(h); });
    observe(".rv");
    if (shots.length) lightbox(shots);
    curtainOut();

    const film = $("#film"), beats = $$(".beat", film), rail = $$(".rail i", film), fc = $("#fc"), viz = $(".viz", film), img = $(".proj-hero img");
    let lastK = -2;
    ticks.push(() => {
      const r = film.getBoundingClientRect(), vh = innerHeight;
      if (img) { const hr = img.parentElement.getBoundingClientRect(); img.style.translate = `0 ${(hr.top + hr.height / 2 - vh / 2) * -0.06}px`; }
      if (r.bottom < -vh || r.top > vh * 2) return;
      const pp = clamp((-r.top + vh * 0.25) / (r.height - vh * 0.6), 0, 0.9999);
      const k = r.top > vh * 0.25 ? -1 : Math.floor(pp * nb);
      if (k === lastK) return; lastK = k;
      beats.forEach((b, i) => { b.classList.toggle("on", i === k); b.classList.toggle("past", i < k); });
      rail.forEach((d, i) => d.classList.toggle("on", i === k));
      fc.textContent = pad(Math.max(1, k + 1));
      setBeat(viz, k);
    });
    onScroll();
  };

  /* ---------- JOURNEY ---------- */
  PAGES.journey = () => {
    curtainOut();
    $("#stories").innerHTML = C.stories.map((s, i) => `<article class="story" style="--i:${i}">
      <div class="story-side"><span class="label">${txt(s.dates)}</span><div class="org">${txt(s.org)}</div><div class="role">${txt(s.role)}</div><div class="note">${txt(s.note)}</div></div>
      <div><h3>${txt(s.title)}</h3><div class="story-cols">
        <div><h4 class="label">Situation</h4><p>${txt(s.situation)}</p></div>
        <div><h4 class="label">What I did</h4><p>${txt(s.action)}</p></div>
        <div><h4 class="label">The takeaway</h4><p>${txt(s.result)}</p></div></div></div></article>`).join("");
    $("#timeline").innerHTML = C.timeline.map((t, i) => `<div class="tl-row rv" style="--d:${(i % 3) * 0.06}"><b>${t.y}</b><h4>${esc(t.t)}</h4><p>${esc(t.d)}</p></div>`).join("");
    observe(".rv");
  };

  /* ---------- ABOUT ---------- */
  PAGES.about = () => {
    curtainOut();
    manifesto($("#manifesto"), $("#manifesto-text"), C.manifesto);
    $("#now").innerHTML = [["Building", C.now.building], ["Learning", C.now.learning], ["Reading", C.now.reading]]
      .map(([l, t], i) => `<div class="rv" style="--d:${i * 0.1}"><span class="label"><b>${l}</b></span><p>${txt(t)}</p></div>`).join("");
    $("#principles").innerHTML = C.principles.map((p, i) => `<div class="principle rv" style="--d:${(i % 2) * 0.1}"><span class="n">${p.n}</span><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></div>`).join("");
    $("#chips").innerHTML = C.marquee.map((m) => `<span class="rv">${esc(m)}</span>`).join("");
    $("#fuels").innerHTML = C.fuels.map((f) => `<div class="fuel" style="--h:${f.hue}" tabindex="0"><span class="n">${f.n}</span><h3>${esc(f.title)}</h3><p>${esc(f.text)}</p></div>`).join("");
    $$(".fuel").forEach((el) => el.addEventListener("click", () => { const was = el.classList.contains("open"); $$(".fuel").forEach((x) => x.classList.remove("open")); if (!was) el.classList.add("open"); }));
    observe(".rv");
  };

  /* ---------- LAB ---------- */
  PAGES.lab = () => {
    curtainOut();
    const tags = ["All", ...new Set(C.lab.map((l) => l.tag))];
    $("#filters").innerHTML = tags.map((t, i) => `<button class="${i ? "" : "on"}" data-t="${esc(t)}" type="button">${esc(t)}</button>`).join("");
    $("#lab").innerHTML = C.lab.map((l, i) => `<a class="lab-card rv" style="--d:${(i % 3) * 0.08}" href="${esc(l.href)}" target="_blank" rel="noopener" data-tag="${esc(l.tag)}" data-cursor="Open">
      <div><span class="label"><b>${esc(l.tag)}</b></span><h3>${esc(l.title)}</h3><p>${esc(l.text)}</p></div><span class="go">↗</span></a>`).join("");
    $$(".lab-card").forEach((c) => tilt(c, 10));
    observe(".rv");
    $("#filters").addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      $$("#filters button").forEach((x) => x.classList.toggle("on", x === b));
      const t = b.dataset.t;
      $$(".lab-card").forEach((c) => {
        const show = t === "All" || c.dataset.tag === t;
        if (show) { c.style.display = ""; animate(c, { opacity: [0, 1], translateY: [24, 0], duration: 700, ease: "outExpo", delay: stagger(50) }); }
        else c.style.display = "none";
      });
    });
  };

  /* ---------- CONTACT ---------- */
  PAGES.contact = () => {
    curtainOut();
    const m = $("#mail"); m.href = "mailto:" + C.email; m.innerHTML = [...C.email].map((ch) => `<span class="c">${esc(ch)}</span>`).join("");
    utils.set("h1 .ln > span", { translateY: "110%" });
    animate("h1 .ln > span", { translateY: ["110%", "0%"], duration: 1400, delay: stagger(150, { start: START }), ease: "outExpo" });
    utils.set(m, { opacity: 0 }); animate(m, { opacity: [0, 1], duration: 900, delay: START + 600 });
    magnetic(m, 0.15);
    m.addEventListener("pointerenter", () => animate($$(".c", m), { translateY: [0, -8, 0], duration: 600, delay: stagger(18), ease: "outQuad" }));
    $("#links").innerHTML = C.links.map((l) => `<a href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("");
    $("#replay").addEventListener("click", () => { sessionStorage.removeItem("intro"); sessionStorage.removeItem("tn"); location.href = "index.html"; });
  };

  PAGES[page]();
})();
