// RUA-Arena — Interactive Frontend Controller
(function () {
  "use strict";
  const D = window.RUA_DATA;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canHover = window.matchMedia("(hover: hover)").matches;
  const pad2 = n => String(n).padStart(2, "0");

  // Run a callback once when an element first enters the viewport.
  function onReveal(el, fn, rootMargin = "0px 0px -12% 0px") {
    if (!el) return;
    if (!("IntersectionObserver" in window)) { fn(); return; }
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { fn(); io.disconnect(); } });
    }, { rootMargin });
    io.observe(el);
  }

  // Play/pause a set of videos as their container enters/leaves the viewport.
  function autoplayInView(videos, shouldPlay = () => true) {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        const v = e.target;
        v._inView = e.isIntersecting;
        if (e.isIntersecting && shouldPlay(v)) v.play().catch(() => {});
        else v.pause();
      });
    }, { rootMargin: "160px" });
    videos.forEach(v => io.observe(v));
  }

  // ── Reveal-on-scroll ─────────────────────────────────────────────────
  const reveals = $$(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const rio = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); rio.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -40px 0px", threshold: 0.02 });
    reveals.forEach(el => rio.observe(el));
  } else {
    reveals.forEach(el => el.classList.add("in"));
  }

  // ── 0. Floating Capsule Nav · Sliding ScrollSpy Indicator ────────────
  const capsule = $("#capsule");
  const indicator = $("#nav-indicator");
  const navLinks = $$("#nav-track a");
  const sheetLinks = $$("#nav-sheet a");
  const sections = navLinks.map(a => document.querySelector(a.hash)).filter(Boolean);
  const toTop = $("#to-top");
  let activeHash = null;

  function moveIndicator() {
    const a = navLinks.find(l => l.hash === activeHash);
    if (!a || !a.offsetParent) { indicator.classList.remove("on"); return; }
    indicator.style.width = a.offsetWidth + "px";
    indicator.style.transform = `translateX(${a.offsetLeft}px)`;
    indicator.classList.add("on");
  }

  function updateScroll() {
    const y = window.scrollY;
    capsule.classList.toggle("scrolled", y > 12);
    toTop.classList.toggle("show", y > 900);

    const atBottom = window.innerHeight + y >= document.documentElement.scrollHeight - 40;
    let hash = null;
    if (atBottom) hash = "#" + sections[sections.length - 1].id;
    else {
      const probe = y + Math.min(260, window.innerHeight * 0.3);
      sections.forEach(s => { if (s.offsetTop <= probe) hash = "#" + s.id; });
    }
    if (hash !== activeHash) {
      activeHash = hash;
      navLinks.forEach(a => a.classList.toggle("active", a.hash === hash));
      sheetLinks.forEach(a => a.classList.toggle("active", a.hash === hash));
      moveIndicator();
    }
  }
  let scrollTick = false;
  window.addEventListener("scroll", () => {
    if (scrollTick) return;
    scrollTick = true;
    requestAnimationFrame(() => { updateScroll(); scrollTick = false; });
  }, { passive: true });
  window.addEventListener("resize", moveIndicator);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveIndicator);
  updateScroll();

  // Mobile sheet
  const burger = $("#nav-burger");
  const sheet = $("#nav-sheet");
  function setSheet(open) {
    sheet.classList.toggle("open", open);
    sheet.setAttribute("aria-hidden", String(!open));
    burger.setAttribute("aria-expanded", String(open));
  }
  burger.addEventListener("click", () => setSheet(!sheet.classList.contains("open")));
  sheetLinks.forEach(a => a.addEventListener("click", () => setSheet(false)));

  // ── Unified Lightbox ─────────────────────────────────────────────────
  const lightbox = $("#lightbox");
  const lbMedia = $("#lb-media");
  let lastFocus = null;

  function openLightbox({ type, src, poster, title, desc, figure }) {
    lastFocus = document.activeElement;
    lbMedia.innerHTML = "";
    let el;
    if (type === "video") {
      el = document.createElement("video");
      Object.assign(el, { src, controls: true, autoplay: true, loop: true, muted: true, playsInline: true });
      if (poster) el.poster = poster;
    } else {
      el = document.createElement("img");
      el.src = src;
      el.alt = title || "Preview";
      if (figure) el.classList.add("is-fig");
    }
    lbMedia.appendChild(el);
    $("#lb-title").textContent = title || "";
    $("#lb-desc").textContent = desc || "";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    $("#lb-close").focus({ preventScroll: true });
  }
  function closeLightbox() {
    if (!lightbox.classList.contains("open")) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    setTimeout(() => { lbMedia.innerHTML = ""; }, 350);
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  $("#lb-close").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") { closeLightbox(); setSheet(false); }
  });

  // ── 1. Hero Dual-Mode Cinema ─────────────────────────────────────────
  const cinema = $("#cinema");
  const mosaicEl = $("#hero-mosaic");
  const pauseBtn = $("#mosaic-toggle");
  const captionText = $("#cinema-caption-text");
  let heroPaused = false;
  let heroInView = true;

  D.heroMosaic.forEach(item => {
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = "mosaic-tile";
    tile.setAttribute("aria-label", `Play ${item.title}`);
    tile.innerHTML = `
      <video src="${item.video}" poster="${item.poster}" autoplay muted loop playsinline preload="metadata"></video>
      <span class="mosaic-label">${item.title}<i>${item.arm}</i></span>
      <span class="mosaic-expand" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/></svg></span>`;
    tile.addEventListener("click", () => openLightbox({
      type: "video", src: item.video, poster: item.poster,
      title: `${item.title} · ${item.domain}`, desc: `${item.arm} — ${item.caption}`
    }));
    mosaicEl.appendChild(tile);
  });
  const mosaicVideos = $$("video", mosaicEl);

  // 6-Axis HUD (Spring Drawer Hold — every axis that has a rollout video)
  const hudDemo = D.shiftDemos.find(d => d.hasVideo) || D.shiftDemos[0];
  const hudAxes = D.shiftAxes.filter(a => hudDemo.videos && hudDemo.videos[a.id]);
  const [devArm, oodArm] = hudDemo.armPair.split("→").map(s => s.trim());
  const hudVideo = $("#hud-video");
  const hudAxesEl = $("#hud-axes");
  let hudIdx = 0;
  let hudLoaded = false;

  $("#hud-task").textContent = hudDemo.label;
  hudAxesEl.innerHTML = hudAxes.map((a, i) => `
    <button class="hud-axis" type="button" role="tab" data-i="${i}" style="--axis:${a.color}">
      <i></i><span>${a.badge}</span><span class="hud-prog"></span>
    </button>`).join("");
  const hudBtns = $$(".hud-axis", hudAxesEl);

  function setHudAxis(i) {
    hudIdx = (i + hudAxes.length) % hudAxes.length;
    const ax = hudAxes[hudIdx];
    hudBtns.forEach(b => { b.classList.remove("active"); b.setAttribute("aria-selected", "false"); });
    void hudAxesEl.offsetWidth; // restart progress animation
    hudBtns[hudIdx].classList.add("active");
    hudBtns[hudIdx].setAttribute("aria-selected", "true");

    cinema.style.setProperty("--axis", ax.color);
    $("#hud-index").textContent = `${ax.index} · ${ax.badge}`;
    $("#hud-title").textContent = ax.title;
    $("#hud-note").textContent = hudDemo.notes[ax.id];
    $("#hud-arm").textContent = ax.changed.includes("emb") ? oodArm : devArm;

    hudVideo.classList.add("swapping");
    setTimeout(() => {
      hudVideo.poster = hudDemo.images[ax.id];
      hudVideo.src = hudDemo.videos[ax.id];
      hudLoaded = true;
      setTimeout(() => hudVideo.classList.remove("swapping"), 900);
      if (!heroPaused && cinema.dataset.mode === "hud") hudVideo.play().catch(() => {});
    }, reduceMotion ? 0 : 200);
  }
  ["loadeddata", "canplay"].forEach(ev => hudVideo.addEventListener(ev, () => hudVideo.classList.remove("swapping")));
  hudVideo.addEventListener("error", () => hudVideo.classList.remove("swapping"));
  hudBtns.forEach(b => b.addEventListener("click", () => setHudAxis(Number(b.dataset.i))));
  hudAxesEl.addEventListener("animationend", e => {
    if (e.animationName === "hudprog" && cinema.dataset.mode === "hud" && !heroPaused) setHudAxis(hudIdx + 1);
  });

  function syncHeroPlayback() {
    const mode = cinema.dataset.mode;
    const run = !heroPaused && heroInView;
    mosaicVideos.forEach(v => (run && mode === "mosaic") ? v.play().catch(() => {}) : v.pause());
    if (hudLoaded) (run && mode === "hud") ? hudVideo.play().catch(() => {}) : hudVideo.pause();
  }

  function setMode(mode) {
    cinema.dataset.mode = mode;
    $$("#mode-toggle button").forEach(b => {
      const on = b.dataset.mode === mode;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", String(on));
    });
    captionText.textContent = mode === "mosaic"
      ? "Nine live Isaac Sim rollouts · click any tile to expand"
      : `${hudDemo.label} · ${hudAxes.length} rollouts across controlled shifts`;
    if (mode === "hud" && !hudLoaded) setHudAxis(0);
    else if (mode === "hud") setHudAxis(hudIdx);
    syncHeroPlayback();
  }
  $$("#mode-toggle button").forEach(b => b.addEventListener("click", () => setMode(b.dataset.mode)));

  pauseBtn.addEventListener("click", () => {
    heroPaused = !heroPaused;
    cinema.classList.toggle("paused", heroPaused);
    pauseBtn.classList.toggle("is-paused", heroPaused);
    $(".lbl", pauseBtn).textContent = heroPaused ? "Play All" : "Pause All";
    syncHeroPlayback();
  });

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => { heroInView = e.isIntersecting; syncHeroPlayback(); }, { threshold: 0.05 }).observe(cinema);
  }

  // ── 2. Museum-Framed Paper Figure Viewer ─────────────────────────────
  const figImg = $("#fig-img");
  const figTabs = $("#fig-tabs");
  let figIdx = 0;

  figTabs.innerHTML = D.paperFigures.map((f, i) =>
    `<button type="button" role="tab" data-i="${i}">${f.label}</button>`).join("");

  function renderFig(i, animate = true) {
    figIdx = (i + D.paperFigures.length) % D.paperFigures.length;
    const f = D.paperFigures[figIdx];
    $$("button", figTabs).forEach((b, j) => {
      b.classList.toggle("active", j === figIdx);
      b.setAttribute("aria-selected", String(j === figIdx));
    });
    const num = (f.label.match(/Fig\s*(\d+)/) || [])[1] || figIdx + 1;
    $("#fig-label").textContent = `Figure ${num}.`;
    $("#fig-cap").textContent = f.caption;
    $("#fig-count").textContent = `${figIdx + 1} / ${D.paperFigures.length}`;
    if (!animate || figImg.getAttribute("src") === f.src) { figImg.src = f.src; figImg.alt = f.label; return; }
    figImg.classList.add("fading");
    setTimeout(() => {
      figImg.onload = () => figImg.classList.remove("fading");
      figImg.src = f.src;
      figImg.alt = f.label;
      if (figImg.complete) figImg.classList.remove("fading");
    }, reduceMotion ? 0 : 220);
  }
  $$("button", figTabs).forEach(b => b.addEventListener("click", () => renderFig(Number(b.dataset.i))));
  $("#fig-prev").addEventListener("click", () => renderFig(figIdx - 1));
  $("#fig-next").addEventListener("click", () => renderFig(figIdx + 1));
  $("#fig-stage").addEventListener("click", () => {
    const f = D.paperFigures[figIdx];
    openLightbox({ type: "image", src: f.src, title: f.label, desc: f.caption, figure: true });
  });
  renderFig(0, false);

  // ── 3. 6-Axis Generalization Studio ──────────────────────────────────
  const FACTORS = [
    ["scene", "Scene", "M3 21h18M5 21V8l7-5 7 5v13"],
    ["object", "Object", "M21 16V8l-9-5-9 5v8l9 5 9-5zM3.3 7 12 12l8.7-5M12 22V12"],
    ["task", "Task Rule", "M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"],
    ["instr", "Instruction", "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"],
    ["emb", "Embodiment", "M12 3v6M5 19l4.5-4.5M19 19l-4.5-4.5M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"]
  ];
  const icon = d => `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
  const prettyVal = v => (v === "SHIFTED" ? "Shifted" : v);

  let demoId = D.shiftDemos[0].id;
  let axisId = "Dev";
  let studioMode = "video";
  let filmDemo = null;
  const stage = $(".studio-stage");
  const media = $("#studio-media");
  const filmstrip = $("#filmstrip");

  $("#demo-tabs").innerHTML = D.shiftDemos.map(d => {
    const kind = d.badge.split("·")[0].trim();
    return `<button class="demo-tab" type="button" role="tab" data-demo="${d.id}">
      <img src="${d.images.Dev}" alt="" loading="lazy">
      <span><b>${d.label}</b><small>${kind} · ${d.hasVideo ? "Video + Stills" : "Stills"}</small></span>
    </button>`;
  }).join("");

  $("#axis-list").innerHTML = D.shiftAxes.map(a => `
    <button class="axis-item" type="button" role="tab" data-axis="${a.id}" style="--axis:${a.color}">
      <span class="axis-idx">${a.index}</span>
      <span><span class="axis-name">${a.badge}</span><span class="axis-sub">${a.title}</span></span>
      <span class="axis-dots">${FACTORS.map(([k]) => `<i class="${a.changed.includes(k) ? "on" : ""}"></i>`).join("")}</span>
      <span class="axis-count">${a.layouts}</span>
    </button>`).join("");

  function renderStudio() {
    const demo = D.shiftDemos.find(d => d.id === demoId) || D.shiftDemos[0];
    const ax = D.shiftAxes.find(a => a.id === axisId) || D.shiftAxes[0];
    const videoSrc = demo.videos && demo.videos[ax.id];
    const imgSrc = demo.images[ax.id];
    const useVideo = Boolean(videoSrc) && studioMode === "video";
    const title = `${demo.label} — ${ax.badge} · ${ax.title}`;

    stage.style.setProperty("--axis", ax.color);
    $$(".demo-tab").forEach(b => {
      const on = b.dataset.demo === demo.id;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", String(on));
    });

    // Media mode toggle
    const vidBtn = $('#media-mode [data-mode="video"]');
    vidBtn.disabled = !videoSrc;
    vidBtn.title = videoSrc ? "" : "No rollout video for this view";
    $$("#media-mode button").forEach(b => b.classList.toggle("active", b.dataset.mode === (useVideo ? "video" : "still")));

    let hint = "";
    if (demo.hasVideo && !videoSrc) hint = "Language-only shift — the physical scene matches Dev";
    else if (!demo.hasVideo) hint = "1280 × 720 studio render";
    $("#studio-hint").textContent = hint;

    $$(":scope > img, :scope > video", media).forEach(n => n.remove());
    let node;
    if (useVideo) {
      node = document.createElement("video");
      Object.assign(node, { src: videoSrc, poster: imgSrc, autoplay: true, muted: true, loop: true, playsInline: true });
      node.addEventListener("click", () => openLightbox({ type: "video", src: videoSrc, poster: imgSrc, title, desc: demo.notes[ax.id] }));
    } else {
      node = document.createElement("img");
      node.src = imgSrc;
      node.alt = `${demo.label}, ${ax.badge} split`;
      node.addEventListener("click", () => openLightbox({ type: "image", src: imgSrc, title, desc: demo.notes[ax.id] }));
    }
    media.prepend(node);

    $("#studio-badge").textContent = `${ax.index} · ${ax.badge}`;
    $("#studio-badge").style.setProperty("--axis", ax.color);
    $("#studio-title").textContent = ax.title;
    $("#studio-arm").textContent = `${demo.label} · ${demo.armPair}`;
    $("#studio-note").textContent = demo.notes[ax.id];

    $("#var-lock").innerHTML = FACTORS.map(([k, lbl, d]) => {
      const shifted = ax.changed.includes(k);
      const lockIco = "M7 11V7a5 5 0 0 1 10 0v4M5 11h14v10H5z";
      return `<div class="var-cell ${shifted ? "shifted" : ""}">
        <span class="var-k">${icon(shifted ? d : lockIco)}${lbl}</span>
        <span class="var-v" title="${prettyVal(ax.vars[k])}">${prettyVal(ax.vars[k])}</span>
      </div>`;
    }).join("");

    $$(".axis-item").forEach(b => {
      const on = b.dataset.axis === ax.id;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", String(on));
    });

    if (filmDemo !== demo.id) {
      filmDemo = demo.id;
      filmstrip.innerHTML = D.shiftAxes.map(a => `
        <button class="film" type="button" data-axis="${a.id}" style="--axis:${a.color}">
          <img src="${demo.images[a.id]}" alt="${demo.label}, ${a.badge} split" loading="lazy">
          <span class="film-cap"><span>${a.badge}</span><i></i></span>
        </button>`).join("");
      $$(".film", filmstrip).forEach(b => b.addEventListener("click", () => { axisId = b.dataset.axis; renderStudio(); }));
    }
    $$(".film", filmstrip).forEach(b => b.classList.toggle("active", b.dataset.axis === ax.id));
  }

  $$(".demo-tab").forEach(b => b.addEventListener("click", () => { demoId = b.dataset.demo; renderStudio(); }));
  $$(".axis-item").forEach(b => b.addEventListener("click", () => { axisId = b.dataset.axis; renderStudio(); }));
  $$("#media-mode button").forEach(b => b.addEventListener("click", () => {
    if (b.disabled) return;
    studioMode = b.dataset.mode;
    renderStudio();
  }));
  renderStudio();

  // ── 4. Two-Stage Protocol · 7-Harness Cyclic Architecture ───────────
  let stageName = "practice";
  let harnessId = "aspire";
  const cycle = $("#cycle");
  const stageSwitch = $("#stage-switch");

  $("#harness-pills").innerHTML = D.harnesses.map(h =>
    `<button class="harness-pill" type="button" role="tab" data-h="${h.id}">${h.name === "Pure VLM Zero-Shot" ? "Zero-Shot" : h.name}</button>`).join("");

  function renderProtocol() {
    const h = D.harnesses.find(x => x.id === harnessId) || D.harnesses[0];
    const practice = stageName === "practice";

    cycle.dataset.stage = stageName;
    stageSwitch.classList.toggle("transfer", !practice);
    $$("button", stageSwitch).forEach(b => {
      const on = b.dataset.stage === stageName;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", String(on));
    });
    $$(".harness-pill").forEach(b => {
      const on = b.dataset.h === h.id;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", String(on));
    });

    $("#hub-label").textContent = practice ? "Practice" : "Transfer";
    $("#harness-title").textContent = h.name;
    $("#harness-meta").textContent = `${h.mech} · ${h.ref}`;
    $("#harness-desc").textContent = practice ? h.practiceBehavior : h.transferBehavior;
    $("#harness-pill").textContent = practice ? "Unfrozen · Evolving" : "Frozen · Read-Only";
    $("#artifact-val").textContent = h.artifact;
    $("#artifact-lock").textContent = practice ? "· writable" : "· locked";
    $("#perc-pill").textContent = h.perc;
    $("#sim-pill").textContent = practice ? "Feedback On" : "Grading Off";
    $("#feedback-lbl").textContent = practice ? "Task feedback" : "Grading disabled";
    $("#sim-desc").textContent = practice
      ? "Development layouts in the wood-desk practice room expose task-completion feedback, so harnesses can debug control code, verify skills, and distill failure lessons."
      : "Zero-shot deployment onto unseen seeds and six controlled OOD splits. Grading is off and each episode is a single autonomous closed-loop rollout inside an OS-isolated workspace.";
    const chips = practice
      ? ["Development splits", "Iterative rollouts", "Skill & memory writes", "PhysX arm dynamics"]
      : ["6 controlled OOD splits", "Single closed-loop rollout", "OS-level sandbox", "No cross-task leakage"];
    $("#sim-chips").innerHTML = chips.map(c => `<span class="chip">${c}</span>`).join("");
  }
  $$("button", stageSwitch).forEach(b => b.addEventListener("click", () => { stageName = b.dataset.stage; renderProtocol(); }));
  $$(".harness-pill").forEach(b => b.addEventListener("click", () => { harnessId = b.dataset.h; renderProtocol(); }));
  renderProtocol();

  const maxEmb = Math.max(...D.embodiments.map(e => e.layouts));
  $("#emb-strip").innerHTML = D.embodiments.map((e, i) => `
    <button class="emb-card" type="button" data-i="${i}" style="--c:${e.color}">
      <span class="emb-img"><img src="${e.img}" alt="${e.name}" loading="lazy"><span class="emb-role">${e.role}</span></span>
      <span class="emb-body" style="display:block">
        <span class="emb-name" style="display:block">${e.name}</span>
        <span class="emb-meta" style="display:block">${e.dof}</span>
        <span class="emb-bar"><span><i style="width:${(e.layouts / maxEmb * 100).toFixed(1)}%"></i></span><span>${e.layouts} layouts</span></span>
      </span>
    </button>`).join("");
  $$(".emb-card").forEach(c => c.addEventListener("click", () => {
    const e = D.embodiments[Number(c.dataset.i)];
    openLightbox({ type: "image", src: e.img, title: `${e.name} · ${e.role}`, desc: `${e.dof} · ${e.layouts} verified layouts.` });
  }));
  autoplayInView($$("#cycle video"));

  $("#open-fig4").addEventListener("click", () => {
    const f = D.paperFigures.find(x => x.id === "fig4");
    openLightbox({ type: "image", src: f.src, title: f.label, desc: f.caption, figure: true });
  });

  // ── 5. Publication Charts ────────────────────────────────────────────
  // 5a. Domain donut
  (function donut() {
    const svg = $("#donut");
    const leg = $("#donut-legend");
    const doms = D.stats.domains;
    const total = doms.reduce((s, d) => s + d.count, 0);
    const R = 72, C = 2 * Math.PI * R, GAP = 2.4;
    let off = 0;
    const segs = doms.map((d, i) => {
      const len = (d.count / total) * C;
      const vis = Math.max(1, len - GAP);
      const s = { i, vis, off, color: d.color };
      off += len;
      return s;
    });
    svg.innerHTML = `
      <circle cx="100" cy="100" r="${R}" fill="none" stroke="#EEF1F4" stroke-width="22"/>
      ${segs.map(s => `<circle class="donut-seg" data-i="${s.i}" cx="100" cy="100" r="${R}" fill="none" stroke="${s.color}" stroke-width="22"
        stroke-dasharray="0 ${C}" stroke-dashoffset="${-s.off}" transform="rotate(-90 100 100)"/>`).join("")}
      <text id="donut-num" x="100" y="100" text-anchor="middle" font-family="Outfit, sans-serif" font-weight="300" font-size="40" letter-spacing="-1.5" fill="#151E27">${total}</text>
      <text id="donut-lbl" x="100" y="121" text-anchor="middle" font-family="DM Mono, monospace" font-size="9.5" letter-spacing="1.4" fill="#7A8896">TASKS</text>`;
    leg.innerHTML = doms.map((d, i) => `
      <div class="leg-row" data-i="${i}" style="--c:${d.color}"><span><i></i>${d.name}</span><b>${d.count}</b></div>`).join("");

    const segEls = $$(".donut-seg", svg);
    onReveal(svg, () => {
      segEls.forEach((el, k) => setTimeout(() => el.setAttribute("stroke-dasharray", `${segs[k].vis} ${C - segs[k].vis}`), k * 90));
    });

    const num = $("#donut-num"), lbl = $("#donut-lbl");
    function focus(i) {
      segEls.forEach((el, k) => {
        el.style.opacity = i === null || k === i ? "1" : "0.25";
        el.setAttribute("stroke-width", k === i ? "27" : "22");
      });
      $$(".leg-row", leg).forEach((el, k) => el.classList.toggle("active", k === i));
      leg.classList.toggle("focus", i !== null);
      if (i === null) { num.textContent = total; lbl.textContent = "TASKS"; }
      else { num.textContent = doms[i].count; lbl.textContent = doms[i].name.split(/[ &]/)[0].toUpperCase(); }
    }
    [...segEls, ...$$(".leg-row", leg)].forEach(el => {
      el.addEventListener("mouseenter", () => focus(Number(el.dataset.i)));
      el.addEventListener("mouseleave", () => focus(null));
    });
  })();

  // 5b. Stacked split bars
  (function splitBars() {
    const svg = $("#split-bars");
    const out = $("#split-readout");
    const splits = D.stats.splits;
    const SINGLE = "#2E7060", DUAL = "#9A5A2A";
    const totS = splits.reduce((s, x) => s + x.single, 0);
    const totD = splits.reduce((s, x) => s + x.dual, 0);
    const W = 460, H = 220, pL = 30, pR = 6, pT = 30, pB = 28, max = 90;
    const cH = H - pT - pB;
    const step = (W - pL - pR) / splits.length;
    const bw = 30;
    const y = v => pT + cH - (v / max) * cH;
    const idle = "Hover a bar for the single-arm / bimanual breakdown.";

    const grid = [0, 30, 60, 90].map(v => `
      <line x1="${pL}" x2="${W - pR}" y1="${y(v)}" y2="${y(v)}" stroke="${v ? "#ECEFF3" : "#CBD3DC"}" ${v ? 'stroke-dasharray="2 4"' : ""}/>
      <text x="${pL - 8}" y="${y(v) + 3.5}" text-anchor="end" font-family="DM Mono, monospace" font-size="9.5" fill="#A3AEB9">${v}</text>`).join("");

    const bars = splits.map((s, i) => {
      const x = pL + i * step + (step - bw) / 2;
      const hS = (s.single / max) * cH, hD = (s.dual / max) * cH;
      const yS = pT + cH - hS, yD = yS - hD;
      const delay = `style="transition-delay:${i * 70}ms"`;
      return `<g class="bar-g" data-i="${i}">
        <rect class="hit" x="${pL + i * step}" y="${pT}" width="${step}" height="${cH}"/>
        <rect class="b" ${delay} x="${x}" y="${yS}" width="${bw}" height="${hS}" rx="2" fill="${SINGLE}"/>
        <rect class="b" ${delay} x="${x}" y="${yD}" width="${bw}" height="${hD - 1.5}" rx="2" fill="${DUAL}"/>
        <text x="${x + bw / 2}" y="${yD - 7}" text-anchor="middle" font-family="DM Mono, monospace" font-size="10" fill="#26323E">${s.single + s.dual}</text>
        <text x="${x + bw / 2}" y="${H - 8}" text-anchor="middle" font-family="DM Mono, monospace" font-size="10" fill="#7A8896">${s.label}</text>
      </g>`;
    }).join("");

    const legend = `<g transform="translate(${pL},4)" font-family="DM Mono, monospace" font-size="10" fill="#4B5B6B">
      <rect width="9" height="9" rx="2" fill="${SINGLE}"/><text x="14" y="8.5">Single-arm · ${totS}</text>
      <rect x="140" width="9" height="9" rx="2" fill="${DUAL}"/><text x="154" y="8.5">Bimanual · ${totD}</text></g>`;

    svg.innerHTML = legend + grid + bars;
    onReveal(svg, () => svg.classList.add("drawn"));
    const groups = $$(".bar-g", svg);
    groups.forEach(g => {
      g.addEventListener("mouseenter", () => {
        const s = splits[Number(g.dataset.i)];
        out.innerHTML = `<b>${s.label}</b> · ${s.single + s.dual} layouts — <span style="color:${SINGLE}">${s.single} single-arm</span> + <span style="color:${DUAL}">${s.dual} bimanual</span>`;
        groups.forEach(o => (o.style.opacity = o === g ? "1" : "0.35"));
      });
    });
    svg.addEventListener("mouseleave", () => { out.textContent = idle; groups.forEach(o => (o.style.opacity = "1")); });
  })();

  // 5c. Robot ledger
  const ledger = $("#robot-ledger");
  ledger.innerHTML = D.embodiments.map(e => `
    <div style="--c:${e.color}">
      <div class="rl-top"><span><span class="rl-name">${e.name}</span><span class="rl-role">${e.role}</span></span><span class="rl-num">${e.layouts}</span></div>
      <div class="rl-track"><div class="rl-fill" data-w="${(e.layouts / maxEmb * 100).toFixed(1)}"></div></div>
    </div>`).join("");
  onReveal(ledger, () => $$(".rl-fill", ledger).forEach((el, i) => setTimeout(() => (el.style.width = el.dataset.w + "%"), i * 110)));

  // 5d. Rooms
  const rooms = $("#rooms");
  rooms.innerHTML = D.stats.rooms.map((r, i) => `
    <button class="room" type="button" data-i="${i}">
      <img src="${r.img}" alt="${r.name}" loading="lazy">
      <span class="room-cap"><small>${r.tag}</small>${r.name}</span>
    </button>`).join("");
  $$(".room", rooms).forEach(b => b.addEventListener("click", () => {
    const r = D.stats.rooms[Number(b.dataset.i)];
    openLightbox({ type: "image", src: r.img, title: `${r.name} · ${r.tag}`, desc: "Photorealistic OpenUSD indoor environment rendered in NVIDIA Isaac Sim." });
  }));

  // ── 6. Tasks in Motion Marquee + 30-Task Catalog ─────────────────────
  function marqueeRow(el, items) {
    el.innerHTML = [...items, ...items].map((m, k) => `
      <button class="motion-card" type="button" data-i="${k % items.length}" ${k >= items.length ? 'aria-hidden="true" tabindex="-1"' : ""}>
        <span class="motion-media" style="display:block">
          <video src="${m.video}" poster="${m.poster}" muted loop playsinline preload="none"></video>
          <span class="code-tag">${m.code}</span>
          <span class="play-fab" aria-hidden="true">&#9654;</span>
        </span>
        <span class="motion-body" style="display:block">
          <span class="motion-meta"><span>${m.domain}</span><span>${m.arm}</span></span>
          <span class="motion-title" style="display:block">${m.title}</span>
        </span>
      </button>`).join("");
    $$(".motion-card", el).forEach(c => c.addEventListener("click", () => {
      const m = items[Number(c.dataset.i)];
      openLightbox({ type: "video", src: m.video, poster: m.poster, title: `${m.code} · ${m.title}`, desc: `${m.domain} · ${m.arm} — ${m.desc}` });
    }));
  }
  marqueeRow($("#marquee-1"), D.marqueeRow1);
  marqueeRow($("#marquee-2"), D.marqueeRow2);
  autoplayInView($$("#marquee video"));

  const marquee = $("#marquee");
  const mqBtn = $("#marquee-pause");
  mqBtn.addEventListener("click", () => {
    const p = !marquee.classList.contains("paused");
    marquee.classList.toggle("paused", p);
    mqBtn.classList.toggle("is-paused", p);
    $(".lbl", mqBtn).textContent = p ? "Resume scrolling" : "Pause scrolling";
  });

  let taskFilter = "all";
  let taskQuery = "";
  const taskGrid = $("#task-grid");

  function renderTasks() {
    const q = taskQuery.trim().toLowerCase();
    const list = D.tasks.filter(t =>
      (taskFilter === "all" || t.arm === taskFilter || t.domain === taskFilter) &&
      (!q || [t.name, t.domain, t.desc, t.code].some(s => s.toLowerCase().includes(q))));
    $("#task-count").textContent = `Showing ${list.length} of ${D.tasks.length} tasks`;

    if (!list.length) {
      taskGrid.innerHTML = `<div class="task-empty">No tasks match “${taskQuery.replace(/[<>&"]/g, "")}”. Try another keyword or filter.</div>`;
      return;
    }
    taskGrid.innerHTML = list.map((t, k) => {
      const single = t.arm === "single";
      return `<article class="task-card" tabindex="0" role="button" data-num="${t.num}" style="animation-delay:${Math.min(k, 12) * 30}ms;--c:${single ? "var(--teal)" : "var(--bronze)"}">
        <div class="task-thumb">
          <img src="${t.img}" alt="${t.name}" loading="lazy">
          <span class="code-tag">${t.code}</span>
          ${t.video ? `<span class="video-badge">Video</span>` : ""}
        </div>
        <div class="task-body">
          <div class="task-meta"><span class="arm">${single ? "Single-Arm" : "Bimanual"}</span><span>${t.layouts} layouts</span></div>
          <div class="task-name">${t.name}</div>
          <p class="task-desc">${t.desc}</p>
          <div class="task-foot">${t.domain}</div>
        </div>
      </article>`;
    }).join("");

    $$(".task-card", taskGrid).forEach(card => {
      const t = D.tasks.find(x => x.num === Number(card.dataset.num));
      const open = () => openLightbox({
        type: t.video ? "video" : "image", src: t.video || t.img, poster: t.img,
        title: `${t.code} · ${t.name}`, desc: `${t.domain} · ${t.arm === "single" ? "Single-arm" : "Bimanual"} — ${t.desc}`
      });
      card.addEventListener("click", open);
      card.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });

      if (t.video && canHover && !reduceMotion) {
        const thumb = $(".task-thumb", card);
        let v = null;
        card.addEventListener("mouseenter", () => {
          v = document.createElement("video");
          Object.assign(v, { src: t.video, muted: true, loop: true, playsInline: true, autoplay: true });
          v.addEventListener("playing", () => v && v.classList.add("on"));
          thumb.insertBefore(v, thumb.children[1]);
          v.play().catch(() => {});
        });
        card.addEventListener("mouseleave", () => { if (v) { v.pause(); v.remove(); v = null; } });
      }
    });
  }
  $$("#task-filters button").forEach(b => b.addEventListener("click", () => {
    taskFilter = b.dataset.filter;
    $$("#task-filters button").forEach(x => x.classList.toggle("active", x === b));
    renderTasks();
  }));
  $("#task-search").addEventListener("input", e => { taskQuery = e.target.value; renderTasks(); });
  renderTasks();

  // ── 7. Landscape Comparison (Table 1) ────────────────────────────────
  $("#cmp-body").innerHTML = D.comparisonRows.map(r => `
    <tr class="${r.ours ? "ours" : ""}">
      <td class="td-left">${r.ours ? `<strong>${r.name}</strong>` : `<a class="bench-link" href="${r.url}" target="_blank" rel="noopener">${r.name}</a>`}<span class="venue">${r.venue}</span></td>
      ${r.checks.map(v => v
        ? `<td><span class="cmark" aria-label="Yes">&#10003;</span></td>`
        : `<td><span class="xmark" aria-label="No">&#10007;</span></td>`).join("")}
    </tr>`).join("");

  // ── 8. Official Leaderboard (strictly blank — every null renders as —) ─
  const hMap = Object.fromEntries(D.harnesses.map(h => [h.id, h]));
  let model = Object.keys(D.leaderboard)[0];
  let view = "main";
  let sortCol = "ood";
  let sortDesc = true;

  function fmt(v, suffix = "", signed = false) {
    if (v === null || v === undefined) return `<span class="dash" aria-label="Not yet reported">&mdash;</span>`;
    return `${signed && v > 0 ? "+" : ""}${Number(v).toFixed(1)}${suffix}`;
  }
  const harnessCell = h => `<td class="td-left"><span class="h-name">${h.name}</span><span class="h-ref">${h.ref}</span></td>`;

  const modelTabs = $("#model-tabs");
  modelTabs.innerHTML = Object.entries(D.leaderboard).map(([k, b]) =>
    `<button type="button" role="tab" data-model="${k}">${b.label}</button>`).join("");

  function renderLeaderboard() {
    const block = D.leaderboard[model];
    $$("button", modelTabs).forEach(b => b.classList.toggle("active", b.dataset.model === model));
    $$("#lb-views button").forEach(b => b.classList.toggle("active", b.dataset.view === view));
    modelTabs.style.opacity = view === "main" ? "1" : "0.4";
    modelTabs.style.pointerEvents = view === "main" ? "" : "none";

    $("#lb-main").hidden = view !== "main";
    $("#lb-arms").hidden = view !== "arms";
    $("#lb-abl").hidden = view !== "ablations";

    $("#lb-notice").innerHTML = `<span class="pulse"></span><span><strong>${view === "main" ? block.label : "All pinned base models"}</strong> — ${view === "main" ? block.status : "full sweeps pending"}. Every result cell stays blank (—) until verified aggregates are released.</span>`;

    $$("#lb-main th.sortable").forEach(th => {
      th.classList.toggle("asc", th.dataset.col === sortCol && !sortDesc);
      th.classList.toggle("desc", th.dataset.col === sortCol && sortDesc);
    });

    const rows = [...block.rows].sort((a, b) => {
      const va = a[sortCol], vb = b[sortCol];
      if (va === null && vb === null) return 0;
      if (va === null) return 1;
      if (vb === null) return -1;
      return sortDesc ? vb - va : va - vb;
    });
    $("#lb-body").innerHTML = rows.map(r => {
      const h = hMap[r.id];
      return `<tr>${harnessCell(h)}<td class="mech">${h.mech}</td>
        <td>${fmt(r.dev)}</td><td>${fmt(r.scene)}</td><td>${fmt(r.object)}</td><td>${fmt(r.task)}</td>
        <td>${fmt(r.instr)}</td><td>${fmt(r.emb)}</td><td>${fmt(r.comp)}</td>
        <td class="td-key">${fmt(r.ood)}</td><td>${fmt(r.gap, "", true)}</td><td>${fmt(r.drsi, "", true)}</td></tr>`;
    }).join("");
  }

  $("#lb-arms-body").innerHTML = D.armSplitRows.map(r => `<tr>${harnessCell(hMap[r.id])}
    <td>${fmt(r.neonS)}</td><td>${fmt(r.neonD)}</td><td>${fmt(r.gpt62S)}</td><td>${fmt(r.gpt62D)}</td><td>${fmt(r.lunaS)}</td><td>${fmt(r.lunaD)}</td></tr>`).join("");
  $("#lb-abl-body").innerHTML = D.ablationRows.map(r => `<tr><td class="td-left"><span class="h-name">${r.setting}</span></td>
    <td>${fmt(r.dev)}</td><td>${fmt(r.ood)}</td><td>${fmt(r.gap, "", true)}</td><td>${fmt(r.drsi, "", true)}</td></tr>`).join("");

  $$("button", modelTabs).forEach(b => b.addEventListener("click", () => { model = b.dataset.model; renderLeaderboard(); }));
  $$("#lb-views button").forEach(b => b.addEventListener("click", () => { view = b.dataset.view; renderLeaderboard(); }));
  $$("#lb-main th.sortable").forEach(th => th.addEventListener("click", () => {
    if (sortCol === th.dataset.col) sortDesc = !sortDesc;
    else { sortCol = th.dataset.col; sortDesc = true; }
    renderLeaderboard();
  }));
  renderLeaderboard();

  // ── 9. Copy Buttons ──────────────────────────────────────────────────
  function copyText(txt) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(txt);
    return new Promise(res => {
      const ta = document.createElement("textarea");
      ta.value = txt;
      ta.style.cssText = "position:fixed;opacity:0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (_) { /* ignore */ }
      ta.remove();
      res();
    });
  }
  function wireCopy(btn, getText) {
    const idle = btn.textContent;
    btn.addEventListener("click", () => copyText(getText()).then(() => {
      btn.textContent = "Copied ✓";
      btn.classList.add("ok");
      setTimeout(() => { btn.textContent = idle; btn.classList.remove("ok"); }, 1800);
    }));
  }
  wireCopy($("#copy-cli"), () => $$("#cli-steps code").map(c => c.textContent).join("\n"));
  wireCopy($("#copy-bib"), () => $("#bib-code").textContent);
})();
