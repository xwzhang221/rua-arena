// RUA-Arena Interactive Frontend Logic
(function () {
  const data = window.RUA_DATA;

  // 1. Interactive 6-Axis OOD Explorer (Multi-Demo Switcher + Controlled Split Inspector)
  let currentDemoId = data.shiftDemos[0].id;
  let currentAxisId = "Dev";

  const demoTabsEl = document.getElementById("demo-tabs");
  const axisTabsEl = document.getElementById("axis-tabs");
  const axisImg = document.getElementById("axis-img");
  const axisImgWrap = document.getElementById("axis-img-wrap");
  const axisPill = document.getElementById("axis-pill");
  const axisTitle = document.getElementById("axis-title");
  const axisSummary = document.getElementById("axis-summary");
  const axisVars = document.getElementById("axis-vars");

  function renderAxis() {
    const demo = data.shiftDemos.find(d => d.id === currentDemoId) || data.shiftDemos[0];
    const ax = data.shiftAxes.find(a => a.id === currentAxisId) || data.shiftAxes[0];

    document.querySelectorAll("#demo-tabs .model-tab").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.demo === demo.id);
    });
    document.querySelectorAll(".axis-tab").forEach(btn => {
      const active = btn.dataset.axis === ax.id;
      btn.classList.toggle("active", active);
      btn.style.background = active ? ax.color : "#fff";
      btn.style.borderColor = active ? ax.color : "#e5e7eb";
      btn.style.color = active ? "#fff" : "#4b5563";
    });

    axisImg.src = demo.images[ax.id];
    axisImg.alt = `${demo.label} — ${ax.badge}: ${ax.title}`;
    axisImgWrap.style.borderColor = ax.color;
    axisPill.textContent = `${ax.badge} · ${demo.armPair}`;
    axisPill.style.background = ax.color;
    axisTitle.textContent = `${ax.badge} — ${ax.title}`;
    axisSummary.textContent = demo.notes[ax.id];

    const labels = [
      ["scene", "Scene / Room"],
      ["object", "3D Objects"],
      ["task", "Task Rule / Goal"],
      ["instr", "Instruction"],
      ["emb", "Robot Embodiment"]
    ];
    axisVars.innerHTML = labels.map(([k, label]) => {
      const shifted = ax.changed.includes(k);
      return `<div class="var-row ${shifted ? "shifted" : ""}">
        <span class="vk">${label}</span>
        <span class="vv">${ax.vars[k]}</span>
      </div>`;
    }).join("");
  }

  data.shiftDemos.forEach(demo => {
    const b = document.createElement("button");
    b.className = "model-tab" + (demo.id === currentDemoId ? " active" : "");
    b.dataset.demo = demo.id;
    b.textContent = demo.label;
    b.addEventListener("click", () => {
      currentDemoId = demo.id;
      renderAxis();
    });
    demoTabsEl.appendChild(b);
  });

  data.shiftAxes.forEach(ax => {
    const b = document.createElement("button");
    b.className = "axis-tab";
    b.dataset.axis = ax.id;
    b.textContent = ax.badge;
    b.addEventListener("click", () => {
      currentAxisId = ax.id;
      renderAxis();
    });
    axisTabsEl.appendChild(b);
  });
  renderAxis();

  // 2. Benchmark Comparison Table (Table 1)
  const cmpBody = document.getElementById("cmp-tbody");
  cmpBody.innerHTML = data.comparisonRows.map(r => {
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

  // 3. Interactive Multi-Model Leaderboard (Pending Full Sweeps, Live Sort Ready)
  let currentModel = "neon";
  let sortCol = "ood";
  let sortDesc = true;
  const hMap = Object.fromEntries(data.harnesses.map(h => [h.id, h]));
  const lbTabs = document.getElementById("model-tabs");
  const lbStatus = document.getElementById("lb-status");
  const lbBody = document.getElementById("lb-tbody");

  function fmtVal(v, suffix = "%", signed = false) {
    if (v === null || v === undefined) return `<span class="tbd-cell">&mdash;</span>`;
    const sign = signed && v > 0 ? "+" : "";
    return `${sign}${Number(v).toFixed(1)}${suffix}`;
  }

  function renderLeaderboard() {
    const block = data.leaderboard[currentModel];
    lbStatus.innerHTML = `<span class="pending-dot"></span><span><strong>${block.label}</strong> &mdash; ${block.status}. Final metrics will populate live rankings automatically once sweeps complete.</span>`;

    const rows = [...block.rows].sort((a, b) => {
      const va = a[sortCol], vb = b[sortCol];
      if (va === null && vb === null) return 0;
      if (va === null) return 1;
      if (vb === null) return -1;
      return sortDesc ? vb - va : va - vb;
    });

    lbBody.innerHTML = rows.map(r => {
      const h = hMap[r.id];
      return `<tr>
        <td><strong>${h.name}</strong><span class="venue-tag">${h.ref}</span></td>
        <td style="text-align:left;color:#4b5563;">${h.mech}</td>
        <td>${fmtVal(r.dev)}</td>
        <td>${fmtVal(r.scene)}</td>
        <td>${fmtVal(r.object)}</td>
        <td>${fmtVal(r.task)}</td>
        <td>${fmtVal(r.instr)}</td>
        <td>${fmtVal(r.emb)}</td>
        <td>${fmtVal(r.comp)}</td>
        <td><strong>${fmtVal(r.ood)}</strong></td>
        <td>${fmtVal(r.gap, " pp", true)}</td>
        <td>${fmtVal(r.drsi, " pp", true)}</td>
      </tr>`;
    }).join("");
  }

  Object.entries(data.leaderboard).forEach(([key, block]) => {
    const btn = document.createElement("button");
    btn.className = "model-tab" + (key === currentModel ? " active" : "");
    btn.textContent = block.label;
    btn.addEventListener("click", () => {
      currentModel = key;
      document.querySelectorAll("#model-tabs .model-tab").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderLeaderboard();
    });
    lbTabs.appendChild(btn);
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

  // 4. Interactive 30-Task Catalog Gallery
  let armFilter = "all";
  let searchQuery = "";
  const taskGrid = document.getElementById("task-grid");
  const taskCount = document.getElementById("task-count");

  function renderTasks() {
    const filtered = data.tasks.filter(t => {
      const matchArm = armFilter === "all" || t.arm === armFilter || t.domain === armFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchQ = !q || t.name.toLowerCase().includes(q) || t.desc.toLowerCase().includes(q) || t.domain.toLowerCase().includes(q);
      return matchArm && matchQ;
    });
    taskCount.textContent = `Showing ${filtered.length} / ${data.tasks.length} tasks`;
    taskGrid.innerHTML = filtered.map(t => {
      const armLabel = t.arm === "single" ? "Single · Franka → UR5e" : "Bimanual · X5 → YAM";
      return `<article class="task-card">
        <div class="task-thumb">
          <img src="${t.img}" alt="${t.name}" loading="lazy">
          <span class="arm-badge ${t.arm}">${armLabel}</span>
        </div>
        <div class="task-body">
          <div class="task-id">${String(t.num).padStart(2, "0")}. ${t.name}</div>
          <div class="task-meta">${t.domain} &middot; ${t.layouts} verified layouts</div>
          <p class="task-desc">${t.desc}</p>
        </div>
      </article>`;
    }).join("");
  }

  document.querySelectorAll(".filter-pills .pill").forEach(btn => {
    btn.addEventListener("click", () => {
      armFilter = btn.dataset.filter;
      document.querySelectorAll(".filter-pills .pill").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderTasks();
    });
  });
  document.getElementById("task-search").addEventListener("input", e => {
    searchQuery = e.target.value;
    renderTasks();
  });
  renderTasks();

  // 5. Lightbox for Paper Figures & Shift Renders
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img");
  document.querySelectorAll(".fig-card img, #axis-img").forEach(img => {
    img.style.cursor = "zoom-in";
    img.addEventListener("click", () => {
      lbImg.src = img.src;
      lb.classList.add("open");
    });
  });
  lb.addEventListener("click", () => lb.classList.remove("open"));
  document.addEventListener("keydown", e => { if (e.key === "Escape") lb.classList.remove("open"); });

  // 6. One-Click BibTeX Copy
  const copyBtn = document.getElementById("copy-bib");
  copyBtn.addEventListener("click", () => {
    const text = document.getElementById("bib-code").textContent;
    navigator.clipboard.writeText(text).then(() => {
      copyBtn.textContent = "Copied!";
      setTimeout(() => (copyBtn.textContent = "Copy BibTeX"), 1800);
    });
  });
})();
