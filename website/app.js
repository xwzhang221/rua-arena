// RUA-Arena Interactive Frontend Controller
(function () {
  const D = window.RUA_DATA;

  // ── 0. Sticky Nav Scroll Border + ScrollSpy ────────────────────────────────
  const topNav = document.getElementById("top-nav");
  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  const sections = navLinks.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);

  function updateScrollUI() {
    topNav.classList.toggle("scrolled", window.scrollY > 12);
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
    let activeId = "";
    if (atBottom && sections.length) {
      activeId = "#" + sections[sections.length - 1].id;
    } else {
      const pos = window.scrollY + Math.min(280, window.innerHeight * 0.32);
      sections.forEach(sec => {
        if (sec.offsetTop <= pos) activeId = "#" + sec.id;
      });
    }
    navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === activeId));
  }
  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  // ── Unified Image & Video Lightbox ─────────────────────────────────────────
  const lightbox = document.getElementById("lightbox");
  const lbMedia = document.getElementById("lightbox-media");
  const lbTitle = document.getElementById("lightbox-title");
  const lbDesc = document.getElementById("lightbox-desc");
  const lbClose = document.getElementById("lightbox-close");

  function openLightbox({ type, src, poster, title, desc }) {
    lbMedia.innerHTML = "";
    if (type === "video") {
      const v = document.createElement("video");
      v.src = src;
      if (poster) v.poster = poster;
      v.controls = true;
      v.autoplay = true;
      v.loop = true;
      v.muted = true;
      v.playsInline = true;
      lbMedia.appendChild(v);
    } else {
      const img = document.createElement("img");
      img.src = src;
      img.alt = title || "Preview";
      lbMedia.appendChild(img);
    }
    lbTitle.textContent = title || "";
    lbDesc.textContent = desc || "";
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lbMedia.innerHTML = "";
    document.body.style.overflow = "";
  }

  lbClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeLightbox(); });

  // ── 1. Hero 3×3 Live Video Mosaic ──────────────────────────────────────────
  const mosaicEl = document.getElementById("hero-mosaic");
  const mosaicToggle = document.getElementById("mosaic-toggle");
  let mosaicPaused = false;

  D.heroMosaic.forEach(item => {
    const tile = document.createElement("div");
    tile.className = "mosaic-tile";
    tile.innerHTML = `
      <video src="${item.video}" poster="${item.poster}" autoplay muted loop playsinline preload="metadata"></video>
      <div class="mosaic-overlay">
        <div class="mosaic-title">${item.title}</div>
        <span class="mosaic-tag">${item.arm}</span>
      </div>`;
    tile.addEventListener("click", () => openLightbox({
      type: "video",
      src: item.video,
      poster: item.poster,
      title: `${item.title} (${item.domain})`,
      desc: `${item.arm} — ${item.caption}`
    }));
    mosaicEl.appendChild(tile);
  });

  mosaicToggle.addEventListener("click", () => {
    mosaicPaused = !mosaicPaused;
    mosaicEl.querySelectorAll("video").forEach(v => mosaicPaused ? v.pause() : v.play().catch(() => {}));
    mosaicToggle.textContent = mosaicPaused ? "Play All" : "Pause All";
  });

  // ── 2. Tabbed Paper Figure Viewer ──────────────────────────────────────────
  const figTabsEl = document.getElementById("fig-tabs");
  const figImgEl = document.getElementById("fig-img");
  const figCapEl = document.getElementById("fig-cap");
  let currentFig = D.paperFigures[0];

  function renderFig(fig) {
    currentFig = fig;
    figTabsEl.querySelectorAll(".fig-tab").forEach(b => b.classList.toggle("active", b.dataset.id === fig.id));
    figImgEl.src = fig.src;
    figImgEl.alt = fig.label;
    figCapEl.textContent = fig.caption;
  }

  D.paperFigures.forEach(f => {
    const b = document.createElement("button");
    b.className = "fig-tab";
    b.type = "button";
    b.dataset.id = f.id;
    b.textContent = f.label;
    b.addEventListener("click", () => renderFig(f));
    figTabsEl.appendChild(b);
  });
  figImgEl.addEventListener("click", () => openLightbox({
    type: "image",
    src: currentFig.src,
    title: currentFig.label,
    desc: currentFig.caption
  }));
  renderFig(D.paperFigures[0]);

  // ── 3. Controlled 6-Axis Generalization Studio ─────────────────────────────
  let activeDemoId = D.shiftDemos[0].id;
  let activeAxisId = "Dev";
  let studioMode = "video";

  const demoTabsEl = document.getElementById("demo-tabs");
  const studioMediaWrap = document.getElementById("studio-media-wrap");
  const studioBadge = document.getElementById("studio-axis-badge");
  const modeToggleEl = document.getElementById("media-mode-toggle");
  const studioTitle = document.getElementById("studio-title");
  const studioArmTag = document.getElementById("studio-arm-tag");
  const studioNote = document.getElementById("studio-note");
  const varLockStrip = document.getElementById("var-lock-strip");
  const axisListEl = document.getElementById("axis-list");
  const filmstripEl = document.getElementById("shift-filmstrip");

  function renderStudio() {
    const demo = D.shiftDemos.find(d => d.id === activeDemoId) || D.shiftDemos[0];
    const ax = D.shiftAxes.find(a => a.id === activeAxisId) || D.shiftAxes[0];

    demoTabsEl.querySelectorAll(".seg-pill").forEach(b => b.classList.toggle("active", b.dataset.demo === demo.id));

    const videoSrc = demo.videos && demo.videos[ax.id];
    const imgSrc = demo.images[ax.id];
    const canPlayVideo = Boolean(videoSrc);
    modeToggleEl.style.display = canPlayVideo ? "inline-flex" : "none";
    modeToggleEl.querySelectorAll(".media-mode-btn").forEach(b => b.classList.toggle("active", b.dataset.mode === studioMode));

    // Remove previous media node while keeping overlay badge row intact
    Array.from(studioMediaWrap.children).forEach(ch => {
      if (!ch.classList.contains("studio-badge-row")) ch.remove();
    });

    if (canPlayVideo && studioMode === "video") {
      const v = document.createElement("video");
      v.src = videoSrc;
      v.poster = imgSrc;
      v.autoplay = true;
      v.muted = true;
      v.loop = true;
      v.playsInline = true;
      v.style.cursor = "zoom-in";
      v.addEventListener("click", () => openLightbox({
        type: "video",
        src: videoSrc,
        poster: imgSrc,
        title: `${demo.label} — ${ax.badge} (${ax.title})`,
        desc: demo.notes[ax.id]
      }));
      studioMediaWrap.prepend(v);
    } else {
      const img = document.createElement("img");
      img.src = imgSrc;
      img.alt = `${demo.label} — ${ax.badge}`;
      img.style.cursor = "zoom-in";
      img.addEventListener("click", () => openLightbox({
        type: "image",
        src: imgSrc,
        title: `${demo.label} — ${ax.badge} (${ax.title})`,
        desc: demo.notes[ax.id]
      }));
      studioMediaWrap.prepend(img);
    }

    studioBadge.textContent = `${ax.index} · ${ax.badge}`;
    studioBadge.style.background = ax.color;
    studioTitle.textContent = `${ax.badge} — ${ax.title}`;
    studioArmTag.textContent = `${demo.label} · ${demo.armPair}`;
    studioNote.textContent = demo.notes[ax.id];

    const factorDefs = [
      ["scene", "Scene"],
      ["object", "3D Objects"],
      ["task", "Task Rule"],
      ["instr", "Instruction"],
      ["emb", "Embodiment"]
    ];
    varLockStrip.innerHTML = factorDefs.map(([k, lbl]) => {
      const shifted = ax.changed.includes(k);
      return `<div class="var-chip ${shifted ? "shifted" : ""}">
        <span class="vk">${lbl}</span>
        <span class="vv" title="${ax.vars[k]}">${ax.vars[k]}</span>
      </div>`;
    }).join("");

    axisListEl.querySelectorAll(".axis-item").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.axis === ax.id);
    });

    // Update filmstrip thumbnails for active demo
    filmstripEl.innerHTML = D.shiftAxes.map(a => `
      <button class="film-thumb ${a.id === ax.id ? "active" : ""}" data-axis="${a.id}" style="--axis-color:${a.color}" type="button">
        <img src="${demo.images[a.id]}" alt="${demo.label} ${a.badge}" loading="lazy">
        <div class="film-thumb-cap">
          <span>${a.badge}</span>
          <span class="film-dot" style="background:${a.color}"></span>
        </div>
      </button>`).join("");

    filmstripEl.querySelectorAll(".film-thumb").forEach(btn => {
      btn.addEventListener("click", () => {
        activeAxisId = btn.dataset.axis;
        renderStudio();
      });
    });
  }

  D.shiftDemos.forEach(demo => {
    const b = document.createElement("button");
    b.className = "seg-pill";
    b.type = "button";
    b.dataset.demo = demo.id;
    b.textContent = `${demo.label} (${demo.hasVideo ? "Video + Stills" : "Stills"})`;
    b.addEventListener("click", () => {
      activeDemoId = demo.id;
      renderStudio();
    });
    demoTabsEl.appendChild(b);
  });

  axisListEl.innerHTML = D.shiftAxes.map(a => `
    <button class="axis-item" data-axis="${a.id}" style="--axis-color:${a.color}" type="button">
      <span class="axis-idx">${a.index}</span>
      <span>
        <span class="axis-item-name">${a.badge}</span>
        <span class="axis-item-sub">${a.title}</span>
      </span>
      <span class="axis-count">${a.layouts}</span>
    </button>`).join("");

  axisListEl.querySelectorAll(".axis-item").forEach(btn => {
    btn.addEventListener("click", () => {
      activeAxisId = btn.dataset.axis;
      renderStudio();
    });
  });

  modeToggleEl.querySelectorAll(".media-mode-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      studioMode = btn.dataset.mode;
      renderStudio();
    });
  });
  renderStudio();

  // ── 4. Interactive Two-Stage Protocol & 7-Harness Cyclic Diagram ───────────
  let currentStage = "practice";
  let currentHarnessId = "aspire";

  const harnessPillsEl = document.getElementById("harness-pills");
  const archHarnessTitle = document.getElementById("arch-harness-title");
  const archHarnessMeta = document.getElementById("arch-harness-meta");
  const archHarnessDesc = document.getElementById("arch-harness-desc");
  const archArtifactVal = document.getElementById("arch-artifact-val");
  const archPercPill = document.getElementById("arch-perc-pill");
  const harnessStagePill = document.getElementById("harness-stage-pill");
  const simStagePill = document.getElementById("sim-stage-pill");
  const simStageDesc = document.getElementById("sim-stage-desc");
  const simStageChips = document.getElementById("sim-stage-chips");

  function renderProtocol() {
    const h = D.harnesses.find(x => x.id === currentHarnessId) || D.harnesses[0];
    const isPractice = currentStage === "practice";

    document.querySelectorAll(".stage-btn").forEach(b => b.classList.toggle("active", b.dataset.stage === currentStage));
    harnessPillsEl.querySelectorAll(".harness-pill").forEach(b => b.classList.toggle("active", b.dataset.harness === h.id));

    archHarnessTitle.textContent = `2. Harness: ${h.name}`;
    archHarnessMeta.textContent = `${h.mech} · ${h.ref}`;
    archHarnessDesc.textContent = isPractice ? h.practiceBehavior : h.transferBehavior;
    archArtifactVal.textContent = h.artifact;
    archPercPill.textContent = h.perc;

    harnessStagePill.textContent = isPractice ? "Unfrozen · Evolving" : "Read-Only Frozen";
    harnessStagePill.className = `state-pill ${isPractice ? "practice" : "transfer"}`;

    simStagePill.textContent = isPractice ? "Dev Feedback Enabled" : "Grading Disabled · OOD";
    simStagePill.className = `state-pill ${isPractice ? "practice" : "transfer"}`;

    simStageDesc.textContent = isPractice
      ? "Canonical wood-desk practice layouts expose task-completion feedback so harnesses can debug control scripts, verify skills, and distill failure lessons."
      : "Zero-shot deployment onto unseen seeds and six controlled OOD splits. Grading is disabled and each episode runs as a single autonomous closed-loop rollout inside an OS-isolated workspace.";

    const chips = isPractice
      ? ["Canonical Dev Splits", "Iterative Rollouts", "Skill & Memory Writes", "Real-Arm PhysX"]
      : ["6 Controlled OOD Splits", "Single Closed-Loop Rollout", "OS-Level Sandbox", "Zero Cross-Task Leakage"];
    simStageChips.innerHTML = chips.map(c => `<span class="tool-chip">${c}</span>`).join("");
  }

  D.harnesses.forEach(h => {
    const b = document.createElement("button");
    b.className = "harness-pill";
    b.type = "button";
    b.dataset.harness = h.id;
    b.textContent = h.name === "Pure VLM Zero-Shot" ? "Zero-Shot" : h.name;
    b.addEventListener("click", () => {
      currentHarnessId = h.id;
      renderProtocol();
    });
    harnessPillsEl.appendChild(b);
  });

  document.querySelectorAll(".stage-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      currentStage = btn.dataset.stage;
      renderProtocol();
    });
  });

  document.getElementById("emb-strip").innerHTML = D.embodiments.map(e => `
    <div class="emb-card">
      <img class="emb-avatar" src="${e.img}" alt="${e.name}" style="border-color:${e.color}">
      <div>
        <div class="emb-name">${e.name}</div>
        <div class="emb-meta">${e.role} &middot; ${e.dof}</div>
        <div class="emb-layouts">${e.layouts} verified layouts</div>
      </div>
    </div>`).join("");

  document.getElementById("open-fig4-btn").addEventListener("click", () => openLightbox({
    type: "image",
    src: "assets/figures/fig4_protocol.png",
    title: "Figure 4 — RUA-Arena Evaluation Architecture",
    desc: "Cyclic two-stage Practice → Freeze → Transfer protocol, seven benchmarked RSI harnesses under pinned base models, shared RGB-only perception server, and isolated four-robot Isaac Sim backend."
  }));
  renderProtocol();

  // ── 5. Interactive Publication SVG Charts (Verified Benchmark Stats) ───────
  // 5a. Domain Donut Chart
  (function buildDonut() {
    const svg = document.getElementById("domain-donut");
    const leg = document.getElementById("domain-legend");
    const total = D.stats.domains.reduce((s, d) => s + d.count, 0);
    const R = 74, C = 2 * Math.PI * R;
    let offset = 0;

    const segs = D.stats.domains.map((d, i) => {
      const len = (d.count / total) * C;
      const gap = 2.6;
      const dash = `${Math.max(1, len - gap)} ${C - Math.max(1, len - gap)}`;
      const el = `<circle class="donut-seg" data-idx="${i}" cx="100" cy="100" r="${R}" fill="none" stroke="${d.color}" stroke-width="24" stroke-dasharray="${dash}" stroke-dashoffset="${-offset}" transform="rotate(-90 100 100)" />`;
      offset += len;
      return el;
    }).join("");

    svg.innerHTML = `
      ${segs}
      <text id="donut-num" x="100" y="96" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="34" font-weight="500" fill="#1C1510">${total}</text>
      <text id="donut-lbl" x="100" y="116" text-anchor="middle" font-family="DM Mono, monospace" font-size="10.5" fill="#63584E">TOTAL TASKS</text>`;

    leg.innerHTML = D.stats.domains.map((d, i) => `
      <div class="donut-leg-row" data-idx="${i}">
        <span class="donut-leg-left"><span class="leg-swatch" style="background:${d.color}"></span>${d.name}</span>
        <span class="donut-leg-val">${d.count} tasks</span>
      </div>`).join("");

    const numEl = document.getElementById("donut-num");
    const lblEl = document.getElementById("donut-lbl");

    function focusIdx(idx) {
      svg.querySelectorAll(".donut-seg").forEach((el, i) => {
        el.style.opacity = (idx === null || i === idx) ? "1" : "0.28";
        el.setAttribute("stroke-width", i === idx ? "28" : "24");
      });
      leg.querySelectorAll(".donut-leg-row").forEach((el, i) => el.classList.toggle("active", i === idx));
      if (idx === null) {
        numEl.textContent = total;
        lblEl.textContent = "TOTAL TASKS";
      } else {
        const d = D.stats.domains[idx];
        numEl.textContent = d.count;
        lblEl.textContent = d.name.split(" ")[0].toUpperCase();
      }
    }

    svg.querySelectorAll(".donut-seg").forEach(el => {
      el.addEventListener("mouseenter", () => focusIdx(Number(el.dataset.idx)));
      el.addEventListener("mouseleave", () => focusIdx(null));
    });
    leg.querySelectorAll(".donut-leg-row").forEach(el => {
      el.addEventListener("mouseenter", () => focusIdx(Number(el.dataset.idx)));
      el.addEventListener("mouseleave", () => focusIdx(null));
    });
  })();

  // 5b. Stacked Layout Split Bar Chart
  (function buildSplitBars() {
    const svg = document.getElementById("split-bars");
    const tip = document.getElementById("split-tooltip");
    const splits = D.stats.splits;
    const maxVal = 92;
    const padL = 32, padB = 30, padT = 20, W = 450, H = 205;
    const chartH = H - padB - padT;
    const step = (W - padL - 10) / splits.length;
    const barW = 34;

    const gridLines = [0, 40, 80].map(v => {
      const y = padT + chartH - (v / maxVal) * chartH;
      return `<line x1="${padL}" y1="${y}" x2="${W - 8}" y2="${y}" stroke="#E7E0D8" stroke-dasharray="${v === 0 ? "" : "3 3"}" />
              <text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-family="DM Mono, monospace" font-size="10" fill="#8E8276">${v}</text>`;
    }).join("");

    const bars = splits.map((s, i) => {
      const x = padL + i * step + (step - barW) / 2;
      const tot = s.single + s.dual;
      const hSingle = (s.single / maxVal) * chartH;
      const hDual = (s.dual / maxVal) * chartH;
      const ySingle = padT + chartH - hSingle;
      const yDual = ySingle - hDual;
      return `<g class="split-bar-group" data-idx="${i}" style="cursor:pointer;">
        <rect x="${x}" y="${ySingle}" width="${barW}" height="${hSingle}" rx="3" fill="#1D6E62" />
        <rect x="${x}" y="${yDual}" width="${barW}" height="${hDual}" rx="3" fill="#9C4A1A" />
        <text x="${x + barW / 2}" y="${yDual - 6}" text-anchor="middle" font-family="DM Mono, monospace" font-size="10.5" fill="#1C1510">${tot}</text>
        <text x="${x + barW / 2}" y="${H - 10}" text-anchor="middle" font-family="DM Mono, monospace" font-size="10.5" fill="#63584E">${s.label}</text>
      </g>`;
    }).join("");

    const legend = `
      <g transform="translate(${padL}, 6)">
        <rect x="0" y="0" width="9" height="9" rx="2" fill="#1D6E62" />
        <text x="14" y="8" font-family="DM Mono, monospace" font-size="10" fill="#63584E">Single-Arm (268)</text>
        <rect x="132" y="0" width="9" height="9" rx="2" fill="#9C4A1A" />
        <text x="146" y="8" font-family="DM Mono, monospace" font-size="10" fill="#63584E">Bimanual (271)</text>
      </g>`;

    svg.innerHTML = legend + gridLines + bars;

    svg.querySelectorAll(".split-bar-group").forEach(g => {
      g.addEventListener("mouseenter", () => {
        const s = splits[Number(g.dataset.idx)];
        tip.textContent = `${s.label} Split: ${s.single + s.dual} verified layouts (${s.single} Single-Arm + ${s.dual} Bimanual)`;
        svg.querySelectorAll(".split-bar-group").forEach(o => o.style.opacity = o === g ? "1" : "0.45");
      });
      g.addEventListener("mouseleave", () => {
        tip.textContent = "Hover any split bar to view single-arm vs. bimanual breakdown.";
        svg.querySelectorAll(".split-bar-group").forEach(o => o.style.opacity = "1");
      });
    });
    svg.addEventListener("mouseleave", () => {
      tip.textContent = "Hover any split bar to view single-arm vs. bimanual breakdown.";
      svg.querySelectorAll(".split-bar-group").forEach(o => o.style.opacity = "1");
    });
  })();

  // 5c. Physical Robot Ledger Bars
  const maxRobot = Math.max(...D.embodiments.map(e => e.layouts));
  document.getElementById("robot-ledger").innerHTML = D.embodiments.map(e => `
    <div>
      <div class="ledger-row-top">
        <span><span class="ledger-name">${e.name}</span><span class="ledger-role">${e.role}</span></span>
        <span class="ledger-num">${e.layouts} layouts</span>
      </div>
      <div class="ledger-track">
        <div class="ledger-fill" style="width:${(e.layouts / maxRobot * 100).toFixed(1)}%;background:${e.color};"></div>
      </div>
    </div>`).join("");

  // 5d. Six Indoor Rooms Gallery
  const roomsEl = document.getElementById("rooms-gallery");
  roomsEl.innerHTML = D.stats.rooms.map((r, i) => `
    <div class="room-tile" data-idx="${i}">
      <img src="${r.img}" alt="${r.name}" loading="lazy">
      <div class="room-cap">${r.name}<span class="room-tag">${r.tag}</span></div>
    </div>`).join("");
  roomsEl.querySelectorAll(".room-tile").forEach(tile => {
    tile.addEventListener("click", () => {
      const r = D.stats.rooms[Number(tile.dataset.idx)];
      openLightbox({ type: "image", src: r.img, title: `${r.name} (${r.tag})`, desc: "Photorealistic OpenUSD indoor environment rendered in NVIDIA Isaac Sim." });
    });
  });

  // ── 6. Dual-Row "Tasks in Motion" Video Marquee + 30-Task Catalog ──────────
  function renderMarqueeRow(el, items) {
    // Duplicate items cleanly for seamless infinite CSS scroll
    const all = [...items, ...items];
    el.innerHTML = all.map((m, idx) => `
      <article class="motion-card" data-idx="${idx % items.length}">
        <div class="motion-media">
          <video src="${m.video}" poster="${m.poster}" muted loop playsinline preload="metadata"></video>
          <span class="play-fab" aria-hidden="true">&#9654;</span>
        </div>
        <div class="motion-body">
          <div class="motion-meta"><span>${m.domain}</span><span>${m.arm}</span></div>
          <div class="motion-title">${m.title}</div>
        </div>
      </article>`).join("");

    el.querySelectorAll(".motion-card").forEach(card => {
      const item = items[Number(card.dataset.idx)];
      card.addEventListener("click", () => openLightbox({
        type: "video",
        src: item.video,
        poster: item.poster,
        title: `${item.title} (${item.domain})`,
        desc: `${item.arm} — ${item.desc}`
      }));
    });
  }

  const marqueeShell = document.getElementById("marquee-shell");
  renderMarqueeRow(document.getElementById("marquee-row-1"), D.marqueeRow1);
  renderMarqueeRow(document.getElementById("marquee-row-2"), D.marqueeRow2);

  // Use IntersectionObserver so marquee videos only play when in viewport (60fps smooth!)
  const marqueeVideos = Array.from(marqueeShell.querySelectorAll("video"));
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(ent => {
        if (ent.isIntersecting) ent.target.play().catch(() => {});
        else ent.target.pause();
      });
    }, { rootMargin: "120px" });
    marqueeVideos.forEach(v => io.observe(v));
  }

  const marqueePauseBtn = document.getElementById("marquee-pause");
  let marqueePaused = false;
  marqueePauseBtn.addEventListener("click", () => {
    marqueePaused = !marqueePaused;
    marqueeShell.classList.toggle("paused", marqueePaused);
    marqueePauseBtn.textContent = marqueePaused ? "Resume scrolling" : "Pause scrolling";
  });

  // Searchable & Filterable 30-Task Grid
  let taskFilter = "all";
  let taskQuery = "";
  const taskGridEl = document.getElementById("task-grid");
  const taskCountEl = document.getElementById("task-count");

  function renderTasks() {
    const q = taskQuery.trim().toLowerCase();
    const list = D.tasks.filter(t => {
      const okFilter = taskFilter === "all" || t.arm === taskFilter || t.domain === taskFilter;
      const okQ = !q || t.name.toLowerCase().includes(q) || t.domain.toLowerCase().includes(q) || t.desc.toLowerCase().includes(q);
      return okFilter && okQ;
    });

    taskCountEl.textContent = `Showing ${list.length} / ${D.tasks.length} manipulation tasks`;
    taskGridEl.innerHTML = list.map(t => {
      const armTxt = t.arm === "single" ? "Single · Franka → UR5e" : "Bimanual · X5 → YAM";
      return `<article class="task-card" data-num="${t.num}">
        <div class="task-thumb">
          <img src="${t.img}" alt="${t.name}" loading="lazy">
          <span class="arm-pill">${armTxt}</span>
          ${t.video ? `<span class="video-badge">&#9654; Video</span>` : ""}
        </div>
        <div class="task-body">
          <div class="task-name">${String(t.num).padStart(2, "0")}. ${t.name}</div>
          <div class="task-sub">${t.domain} &middot; ${t.layouts} verified layouts</div>
          <p class="task-desc">${t.desc}</p>
        </div>
      </article>`;
    }).join("");

    taskGridEl.querySelectorAll(".task-card").forEach(card => {
      card.addEventListener("click", () => {
        const t = D.tasks.find(x => x.num === Number(card.dataset.num));
        if (!t) return;
        openLightbox({
          type: t.video ? "video" : "image",
          src: t.video || t.img,
          poster: t.img,
          title: `${String(t.num).padStart(2, "0")}. ${t.name} (${t.domain})`,
          desc: t.desc
        });
      });
    });
  }

  document.querySelectorAll("#task-filters .seg-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      taskFilter = btn.dataset.filter;
      document.querySelectorAll("#task-filters .seg-pill").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderTasks();
    });
  });

  document.getElementById("task-search").addEventListener("input", e => {
    taskQuery = e.target.value;
    renderTasks();
  });
  renderTasks();

  // ── 7. Landscape Comparison Table (Table 1) ────────────────────────────────
  document.getElementById("cmp-tbody").innerHTML = D.comparisonRows.map(r => {
    const cells = r.checks.map(v =>
      v ? `<td><span class="cmark" aria-label="Yes">&#10003;</span></td>`
        : `<td><span class="xmark" aria-label="No">&#10007;</span></td>`
    ).join("");
    const nameHtml = r.ours
      ? `<strong>${r.name}</strong>`
      : `<a class="bench-link" href="${r.url}" target="_blank" rel="noopener">${r.name}</a>`;
    return `<tr class="${r.ours ? "ours-row" : ""}">
      <td>${nameHtml}<span class="venue-tag">${r.venue}</span></td>${cells}
    </tr>`;
  }).join("");

  // ── 8. Official Leaderboard (Strictly Blank Placeholders) ──────────────────
  let activeModel = "neon";
  let activeLbView = "main";
  let sortCol = "ood";
  let sortDesc = true;

  const hMap = Object.fromEntries(D.harnesses.map(h => [h.id, h]));
  const modelTabsEl = document.getElementById("model-tabs");
  const lbNoticeEl = document.getElementById("lb-notice");
  const lbTbody = document.getElementById("lb-tbody");

  function fmt(v, suffix = "%", signed = false) {
    if (v === null || v === undefined) return `<span class="tbd-cell">&mdash;</span>`;
    const sign = signed && v > 0 ? "+" : "";
    return `${sign}${Number(v).toFixed(1)}${suffix}`;
  }

  function renderLeaderboard() {
    const block = D.leaderboard[activeModel];
    modelTabsEl.style.display = activeLbView === "main" ? "flex" : "none";

    lbNoticeEl.innerHTML = `<span class="pulse-dot"></span><span><strong>${activeLbView === "main" ? block.label : "All Pinned Base Models"}</strong> &mdash; ${block.status}. Result cells are intentionally left blank (&mdash;) pending verified full-sweep aggregates.</span>`;

    document.getElementById("lb-view-main").style.display = activeLbView === "main" ? "block" : "none";
    document.getElementById("lb-view-arms").style.display = activeLbView === "arms" ? "block" : "none";
    document.getElementById("lb-view-ablations").style.display = activeLbView === "ablations" ? "block" : "none";

    if (activeLbView === "main") {
      const rows = [...block.rows].sort((a, b) => {
        const va = a[sortCol], vb = b[sortCol];
        if (va === null && vb === null) return 0;
        if (va === null) return 1;
        if (vb === null) return -1;
        return sortDesc ? vb - va : va - vb;
      });
      lbTbody.innerHTML = rows.map(r => {
        const h = hMap[r.id];
        return `<tr>
          <td><strong>${h.name}</strong><span class="harness-ref">${h.ref}</span></td>
          <td class="mech-cell">${h.mech}</td>
          <td>${fmt(r.dev)}</td>
          <td>${fmt(r.scene)}</td>
          <td>${fmt(r.object)}</td>
          <td>${fmt(r.task)}</td>
          <td>${fmt(r.instr)}</td>
          <td>${fmt(r.emb)}</td>
          <td>${fmt(r.comp)}</td>
          <td><strong>${fmt(r.ood)}</strong></td>
          <td>${fmt(r.gap, " pp", true)}</td>
          <td>${fmt(r.drsi, " pp", true)}</td>
        </tr>`;
      }).join("");
    }
  }

  // Populate static blank Tables 5 & 6
  document.getElementById("lb-arms-tbody").innerHTML = D.armSplitRows.map(r => {
    const h = hMap[r.id];
    return `<tr>
      <td><strong>${h.name}</strong><span class="venue-tag">${h.ref}</span></td>
      <td>${fmt(r.neonS)}</td><td>${fmt(r.neonD)}</td>
      <td>${fmt(r.gpt62S)}</td><td>${fmt(r.gpt62D)}</td>
      <td>${fmt(r.lunaS)}</td><td>${fmt(r.lunaD)}</td>
    </tr>`;
  }).join("");

  document.getElementById("lb-abl-tbody").innerHTML = D.ablationRows.map(r => `<tr>
    <td><strong>${r.setting}</strong></td>
    <td>${fmt(r.dev)}</td><td>${fmt(r.ood)}</td>
    <td>${fmt(r.gap, " pp", true)}</td><td>${fmt(r.drsi, " pp", true)}</td>
  </tr>`).join("");

  Object.entries(D.leaderboard).forEach(([k, blk]) => {
    const b = document.createElement("button");
    b.className = "seg-pill" + (k === activeModel ? " active" : "");
    b.type = "button";
    b.textContent = blk.label;
    b.addEventListener("click", () => {
      activeModel = k;
      modelTabsEl.querySelectorAll(".seg-pill").forEach(x => x.classList.remove("active"));
      b.classList.add("active");
      renderLeaderboard();
    });
    modelTabsEl.appendChild(b);
  });

  document.querySelectorAll("#lb-view-tabs .seg-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      activeLbView = btn.dataset.view;
      document.querySelectorAll("#lb-view-tabs .seg-pill").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderLeaderboard();
    });
  });

  document.querySelectorAll("th.sortable").forEach(th => {
    th.addEventListener("click", () => {
      const col = th.dataset.col;
      if (sortCol === col) sortDesc = !sortDesc;
      else { sortCol = col; sortDesc = true; }
      renderLeaderboard();
    });
  });
  renderLeaderboard();

  // ── 9. One-Click Copy Buttons ──────────────────────────────────────────────
  function wireCopy(btnId, preId, idleText) {
    const btn = document.getElementById(btnId);
    btn.addEventListener("click", () => {
      const txt = document.getElementById(preId).textContent;
      navigator.clipboard.writeText(txt).then(() => {
        btn.textContent = "Copied!";
        setTimeout(() => (btn.textContent = idleText), 1800);
      });
    });
  }
  wireCopy("copy-cli", "cli-code", "Copy CLI");
  wireCopy("copy-bib", "bib-code", "Copy BibTeX");
})();
