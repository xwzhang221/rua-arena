'use strict';

const data = window.RUA_DATA;
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

const paths = {
  paper: 'M6 2h8l5 5v15H5V2h1Zm7 0v6h6M8 12h8m-8 4h6',
  out: 'M6 18 18 6M7 6h11v11',
  down: 'M12 4v16m-6-6 6 6 6-6',
  up: 'M12 20V4m-6 6 6-6 6 6',
  prev: 'm14 6-6 6 6 6',
  next: 'm10 6 6 6-6 6',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'm5 5 14 14M5 19 19 5',
  github: 'M9 22v-3c-4 1-4-2-6-3m12 6v-4q0-1.5-1-2c3.4-.4 6.5-1.6 6.5-7 0-1.4-.5-2.7-1.5-3.6.2-.8.4-2-.2-3.4-1.1 0-2.6.5-4.1 1.5a13 13 0 0 0-5.5 0C7.7 2.5 6.2 2 5 2q-.7 2-.1 3.4A5 5 0 0 0 3.4 9c0 5.4 3.2 6.6 6.6 7q-1 .7-1 2.8',
  blocks: 'm12 1 5 2.8v5.6l-5 2.8-5-2.8V3.8Zm-5 3 5 2.7L17 4m-5 2.7V12m-5-2.6-5 2.8v5.6l5 2.8 5-2.8v-5.6l5-2.8 5 2.8v5.6l-5 2.8-5-2.8M2 12.2 7 15l5-2.8 5 2.8 5-2.8M7 15v5.6M17 15v5.6',
  layers: 'm12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5',
  robot: 'M3 22h12l-1-3H4zm3-3v-2l-3-7Q2 7 5 6l9-3q3-1 4 2l2 5-4 2-2-5-6 2 3 5v5m5-7-1 2 2 3m3-7 2 2v3M7 8a1 1 0 1 1-2 0 1 1 0 0 1 2 0Zm9-3h.1M8 15h.1',
  axis: 'm12 2 9 5v10l-9 5-9-5V7zM12 2v10m0 0 9 5m-9-5-9 5m9-5v10m0-10 9-5m-9 5L3 7',
  sliders: 'M2 6h4m4 0h12M2 12h12m4 0h4M2 18h6m4 0h10M6 4h4v4H6zM14 10h4v4h-4zM8 16h4v4H8z',
  chart: 'M3 20h18M5 16v-5h3v5m3 0V4h3v12m3 0V8h3v8',
  chip: 'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
  shield: 'M12 2 3 6c0 7 2 13 9 16 7-3 9-9 9-16zM8 12l3 3 5-6',
  lock: 'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3m-4 5v2',
  unlock: 'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0m-4 8v2',
  camera: 'M3 6h12v12H3zM15 10l6-4v12l-6-4',
  scene: 'M3 21V7l9-5 9 5v14H3Zm9-19v13l9 6m-9-6-9 6',
  object: 'm12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10',
  task: 'M4 5h3v3H4zm0 11h3v3H4zm7-10h9m-9 12h9M4 12h16',
  instr: 'M3 4h18v13H10l-6 4v-4H3zM7 9h10m-10 4h6',
  play: 'M6 3.5 20 12 6 20.5z',
  pause: 'M7.5 5v14m9-14v14',
  expand: 'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
  zoom: 'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6M7 10h6m-3-3v6',
  reduce: 'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6M7 10h6',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 6v6l4 2',
  copy: 'M8 8h13v13H8zM4 16H3V3h13v1',
  check: 'm4 12 5 5L20 6',
  grid: 'M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z'
};

function icon(name) {
  if (name === 'mark') return `<svg class="mark" viewBox="0 0 42 36" fill="none" stroke="currentColor" stroke-width="4.5" aria-hidden="true">
    <rect x="7" y="2" width="15" height="32" rx="7.5" transform="rotate(34 14.5 18)"/>
    <rect x="20" y="2" width="15" height="32" rx="7.5" transform="rotate(34 27.5 18)"/></svg>`;
  return `<svg class="icon i-${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
}
$$('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));

function control(name, label, action) {
  const button = document.createElement('button');
  button.className = 'btn square';
  button.title = label;
  button.setAttribute('aria-label', label);
  button.innerHTML = icon(name);
  button.onclick = action;
  return button;
}

function choices(selector, labels, onSelect, initial = 0) {
  const group = $(selector);
  if (!group) return () => {};
  group.innerHTML = labels.map(label => `<button>${label}</button>`).join('');
  const buttons = [...group.children];
  function mark(index) {
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', i === index));
  }
  buttons.forEach((button, i) => button.onclick = () => {
    mark(i);
    onSelect(i);
  });
  mark(initial);
  return mark;
}

// Navigation drawer & active section spy
const nav = $('#navigation');
const menu = $('#menu');
function drawer(open) {
  nav.classList.toggle('opened', open);
  menu.setAttribute('aria-expanded', open);
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  menu.innerHTML = icon(open ? 'close' : 'menu');
}
menu.onclick = () => drawer(!nav.classList.contains('opened'));
document.addEventListener('click', e => {
  if (nav.classList.contains('opened') && !e.composedPath().includes(menu)) drawer(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('opened')) {
    drawer(false);
    menu.focus();
  }
});
const links = [...nav.children];
function trackSection() {
  let current = links[0];
  for (const link of links) {
    const target = $(link.hash);
    if (target && target.getBoundingClientRect().top <= 115) current = link;
  }
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 3) current = links.at(-1);
  if (current && !current.hasAttribute('aria-current')) {
    links.forEach(link => link.removeAttribute('aria-current'));
    current.setAttribute('aria-current', 'location');
  }
}
window.addEventListener('scroll', trackSection, {passive: true});
window.addEventListener('load', trackSection);

// Lightbox & video player lifecycle
const modal = $('#lightbox');
const preview = $('#preview');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const players = new Map();

function syncVideo(video) {
  const playerState = players.get(video);
  if (!playerState) return;
  if (!playerState.visible || !playerState.enabled || document.hidden || modal.open) video.pause();
  else video.play().catch(() => playerState.update());
}
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    const playerState = players.get(entry.target);
    if (playerState) {
      playerState.visible = entry.isIntersecting;
      syncVideo(entry.target);
    }
  }
});
function syncAll() {
  players.forEach((_, video) => syncVideo(video));
}
document.addEventListener('visibilitychange', syncAll);
function release(container) {
  container.querySelectorAll('video').forEach(video => {
    observer.unobserve(video);
    players.delete(video);
    video.pause();
    video.removeAttribute('src');
    video.load();
  });
}

function player(host, tools, src, poster, title, expand) {
  release(host);
  const video = document.createElement('video');
  video.muted = video.defaultMuted = video.loop = video.playsInline = true;
  video.setAttribute('aria-label', title);
  video.poster = poster;
  video.preload = 'none';
  video.src = src;
  const button = control('play', 'Play', () => {
    state.enabled = video.paused;
    syncVideo(video);
  });
  function update() {
    const label = video.paused ? 'Play' : 'Pause';
    button.innerHTML = icon(label.toLowerCase());
    button.title = label;
    button.setAttribute('aria-label', label + ' ' + title);
  }
  const state = {visible: false, enabled: !reducedMotion.matches, update};
  video.onplay = video.onpause = update;
  players.set(video, state);
  host.replaceChildren(video);
  tools.replaceChildren(button);
  if (expand) tools.append(control('expand', 'Expand video', () => expand(video.currentTime)));
  observer.observe(video);
  return video;
}

function zoomImage(on) {
  preview.classList.toggle('zoomed', on);
  $('#zoom').innerHTML = icon(on ? 'reduce' : 'zoom');
  $('#zoom').setAttribute('aria-label', on ? 'Zoom out' : 'Zoom in');
  preview.scrollTo(0, 0);
}
$('#zoom').onclick = () => zoomImage(!preview.classList.contains('zoomed'));
function showMedia(title, desc, img, src, time = 0) {
  $('#preview-title').textContent = title;
  $('#description').textContent = desc;
  $('#zoom').hidden = !!src;
  zoomImage(false);
  if (src) {
    const video = document.createElement('video');
    video.controls = video.muted = video.playsInline = video.loop = true;
    video.poster = img;
    video.src = src;
    video.currentTime = time;
    preview.replaceChildren(video);
    video.play().catch(() => {});
  } else {
    const image = new Image();
    image.alt = title;
    image.src = img;
    image.onclick = $('#zoom').onclick;
    preview.replaceChildren(image);
  }
  modal.showModal();
  syncAll();
}
$('#close').onclick = () => modal.close();
modal.onclick = e => { if (e.target === modal) modal.close(); };
modal.onclose = () => {
  release(preview);
  preview.replaceChildren();
  syncAll();
};

// Render an integrated paper figure into its natural section
function mountFigure(selector, fig) {
  const host = $(selector);
  if (!host || !fig) return;
  host.innerHTML = `<button aria-label="Enlarge ${fig.label}"><img src="${fig.src}" alt="${fig.label}" loading="lazy"></button>
    <figcaption><b>${fig.num}</b><span>${fig.caption}</span></figcaption>`;
  const open = () => showMedia(fig.label, fig.caption, fig.src);
  host.querySelector('button').onclick = open;
  host.querySelector('figcaption').append(control('zoom', 'Enlarge figure', open));
}

// 1. HERO AUDITED 6-CLIP REEL
const reel = data.heroReel;
choices('#reel', reel.map((c, i) => `<span>${String(i + 1).padStart(2, '0')}</span>${c.short}`), showReel);
function showReel(i) {
  const clip = reel[i];
  const video = player($('#hero-player'), $('#hero-tools'), clip.video, clip.poster, clip.title,
    time => showMedia(clip.title, clip.caption, clip.poster, clip.video, time));
  $('#hero-info').innerHTML = `<strong><b>${clip.code.split(' ')[0]}</b>${clip.title}</strong><p>${clip.arm} · ${clip.room}</p>`;
  const pill = $('#reel').children[i];
  pill.style.setProperty('--progress', 0);
  video.ontimeupdate = () => {
    if (video.duration) pill.style.setProperty('--progress', video.currentTime / video.duration);
  };
}
showReel(0);

// 2. INTEGRATED PAPER FIGURES IN EXACT NEW PAPER ORDER
mountFigure('#fig-slot-1', data.paperFigures.fig1);
mountFigure('#fig-slot-2', data.paperFigures.fig2);
mountFigure('#fig-slot-3', data.paperFigures.fig3);

// Section 04 toggles between Fig 4 (30-Family × 539-Instance Wheel) & Fig 5 (Splits & 8 Rooms)
const scaleFigKeys = ['fig4', 'fig5'];
choices('#scale-figs', ['<span>Fig 4</span> 30-Family × 539 Wheel', '<span>Fig 5</span> Splits &amp; 8 Indoor Rooms'], i => {
  mountFigure('#fig-slot-scale', data.paperFigures[scaleFigKeys[i]]);
});
mountFigure('#fig-slot-scale', data.paperFigures.fig4);

// 3. PROTOCOL INSPECTOR & MULTI-VIEW RGB LIGHTBOX
let harnessIndex = 0;
let transfer = false;
function inspect() {
  const h = data.harnesses[harnessIndex];
  $('#practice').setAttribute('aria-pressed', !transfer);
  $('#transfer').setAttribute('aria-pressed', transfer);
  const stage = $('#active-stage');
  stage.classList.toggle('ood', transfer);
  stage.textContent = transfer ? 'Stage 2 · Frozen OOD Transfer' : 'Stage 1 · Development Practice';
  $('#behavior').innerHTML = `<div><dt>RSI mechanism</dt><dd>${h.mech}</dd></div>
    <div><dt>Frozen artifact</dt><dd>${h.artifact} <small>(${h.perc})</small></dd></div>
    <div><dt>${transfer ? 'Transfer' : 'Practice'} behavior</dt><dd>${transfer ? h.transferBehavior : h.practiceBehavior}</dd></div>`;
}
$('#practice').onclick = () => { transfer = false; inspect(); };
$('#transfer').onclick = () => { transfer = true; inspect(); };
choices('#harnesses', data.harnesses.map(h => h.name), i => { harnessIndex = i; inspect(); });
inspect();

// Real 3-camera RGB lightbox clicks (D25 walnut dining room frames — zero rusty drawer!)
$('#mv-btn-front').onclick = () => showMedia('Front Overview RGB · 640×480', 'Third-person calibrated RGB camera frame seen by every evaluated harness during D05 Bimanual Tray Carry.', 'assets/studio/mv_front.jpg');
$('#mv-btn-lw').onclick = () => showMedia('Left Wrist RGB · 640×480', 'Left dorsal wrist RGB camera frame aligned directly with the left gripper jaws.', 'assets/studio/mv_left_wrist.jpg');
$('#mv-btn-rw').onclick = () => showMedia('Right Wrist RGB · 640×480', 'Right dorsal wrist RGB camera frame providing close-range grasp feedback.', 'assets/studio/mv_right_wrist.jpg');

function tag(dev, label) {
  return `<span class="tag ${dev ? '' : 'ood'}">${label || (dev ? 'Dev' : 'OOD')}</span>`;
}
$('#arms').innerHTML = data.embodiments.map(robot => `<article class="arm-item">
  <img loading="lazy" src="${robot.img}" alt="${robot.name}">
  <div><strong>${robot.name}</strong><span>${robot.dof}</span>
  <div class="arm-meta">${tag(robot.role.startsWith('Dev'), robot.role)} <b>${robot.layouts} layouts</b></div></div></article>`).join('');

// 4. SIDE-BY-SIDE CONTROLLED GENERALIZATION BENCH (100% CAMERA-LOCKED 1280p STILLS + REAL INSTRUCTION TIERS!)
const hues = ['#2B5C82', '#2A6F6B', '#A85122', '#6D4F85', '#8C4A1C', '#A63838'];
const axes = data.shiftAxes.slice(1);
const factors = ['scene', 'object', 'task', 'instr', 'emb'];
const symbols = ['scene', 'object', 'task', 'instr', 'robot', 'layers'];
let taskIndex = 0;
let axisIndex = 0;
let tierIndex = 1; // Default to Tier 2 (Intent / Goal-Oriented) so paraphrase diff is immediately vivid!

function renderStage(isDev) {
  const demo = data.shiftDemos[taskIndex];
  const axis = isDev ? data.shiftAxes[0] : axes[axisIndex];
  const name = axis.id;
  const title = isDev ? 'Dev Baseline' : name === 'Compositional' ? 'Compositional 5-in-1' : name + ' Shift';
  const img = demo.images[name];
  const frame = $(isDev ? '#baseline' : '#shift');
  frame.style.setProperty('--tone', isDev ? 'var(--accent)' : hues[axisIndex]);
  const label = `${demo.code} · ${demo.label} — ${title}`;
  frame.innerHTML = `<div class="stage-bar"><strong>${icon(isDev ? 'lock' : symbols[axisIndex])}${title}</strong> · ${axis.layouts} instances</div>
    <div class="stage-media"><button aria-label="Enlarge ${label}"><img alt="${label}" src="${img}"></button></div>
    <figcaption><span>${isDev ? 'Fixed Camera-Locked Reference' : 'Camera-Locked OOD Counterpart'}</span>
    <div class="tools"><span>1280p Still</span></div></figcaption>`;
  const open = () => showMedia(label, demo.notes[name], img);
  frame.querySelector('.stage-media button').onclick = open;
  frame.querySelector('.tools').append(control('zoom', 'Enlarge still', open));
}

function renderPrompts() {
  const demo = data.shiftDemos[taskIndex];
  const axis = axes[axisIndex];
  const host = $('#prompt-compare');
  const devPrompt = demo.prompts.Dev;
  let rightPrompt = devPrompt;
  let rightBadge = 'Prompt Locked · Identical to Dev';
  let shifted = false;

  if (axis.id === 'Instruction') {
    const tier = demo.prompts.tiers[tierIndex] || demo.prompts.tiers[0];
    rightPrompt = tier.text;
    rightBadge = `${tier.label}`;
    shifted = true;
  } else if (axis.id === 'Task') {
    rightPrompt = demo.prompts.Task;
    rightBadge = 'Task Rule Shifted';
    shifted = true;
  } else if (axis.id === 'Compositional') {
    rightPrompt = demo.prompts.Compositional;
    rightBadge = '5-in-1 Shifted Rule + Tier 3 Indirect Prompt';
    shifted = true;
  }

  const tierBar = axis.id === 'Instruction'
    ? `<div class="tier-pills" id="tier-pills" role="group" aria-label="Instruction paraphrase tier"></div>`
    : '';

  host.innerHTML = `
    <div class="prompt-col">
      <div class="prompt-head"><span>${icon('instr')}Dev Reference Prompt</span><small>Canonical</small></div>
      <blockquote>“${devPrompt}”</blockquote>
    </div>
    <div class="prompt-col ${shifted ? 'prompt-shifted' : ''}">
      <div class="prompt-head"><span>${icon('instr')}${axis.id} Prompt</span><small>${rightBadge}</small></div>
      ${tierBar}
      <blockquote>“${rightPrompt}”</blockquote>
    </div>`;

  if (axis.id === 'Instruction') {
    choices('#tier-pills', ['I1 · Direct', 'I2 · Intent / Goal', 'I3 · Indirect'], i => {
      tierIndex = i;
      renderPrompts();
    }, tierIndex);
  }
}

function updateShift() {
  renderStage(false);
  const axis = axes[axisIndex];
  $('.diff').style.setProperty('--tone', hues[axisIndex]);
  $('#factors').innerHTML = factors.map((key, i) => {
    const shifted = axis.changed.includes(key);
    return `<div class="${shifted ? 'shifted' : ''}"><strong>${icon(symbols[i])}${i === 2 ? 'Task Rule' : axes[i].id}</strong>
      <span>${icon(shifted ? 'sliders' : 'lock')}${shifted ? 'SHIFTED' : 'LOCKED'}</span></div>`;
  }).join('');
  renderPrompts();
  $('#change').textContent = data.shiftDemos[taskIndex].notes[axis.id];
}

choices('#bench-tasks', data.shiftDemos.map(task => `<b>${task.code}</b> ${task.label}`), i => {
  taskIndex = i;
  renderStage(true);
  updateShift();
});
choices('#axes', axes.map((axis, i) => `<i style="--tone:${hues[i]}">${icon(symbols[i])}</i>${axis.id}`), i => {
  axisIndex = i;
  updateShift();
});
renderStage(true);
updateShift();

// 5. TASKS & SCENES EXPLORER (PURE 1280p STILLS — ZERO BUGGY VIDEOS!)
const domainNames = [...new Set(data.tasks.map(t => t.domain))];
const groups = [null, 'single', 'dual'];
let taskArm = 0;
let taskDomain = 0;

function thumbnails(selector, list, body, open) {
  const container = $(selector);
  container.innerHTML = list.map(item => `<button class="card">
    <img loading="lazy" src="${item.img}" alt="">
    <span class="details">${body(item)}</span></button>`).join('');
  [...container.children].forEach((button, i) => button.onclick = () => open(list[i]));
}

function renderTasks() {
  const items = data.tasks.filter(t =>
    (!taskArm || t.arm === groups[taskArm]) &&
    (!taskDomain || t.domain === domainNames[taskDomain - 1])
  );
  thumbnails('#tasks', items, t => `<strong><b>${t.code}</b>${t.name}</strong>
    <span class="task-meta"><span>${t.domain}</span><span class="tag ${t.arm === 'dual' ? 'ood' : ''}">${t.layouts} inst.</span></span>`,
    t => showMedia(`${t.code} · ${t.name}`, `${t.domain} · ${t.arm === 'dual' ? 'Bimanual (ARX X5 → I2RT YAM)' : 'Single-Arm (Franka → UR5e)'} · ${t.layouts} verified physical instances across 7 splits. ${t.desc}`, t.img));
}

function showRooms() {
  thumbnails('#rooms', data.rooms, r =>
    `<strong>${r.name}${tag(r.role.startsWith('Practice'), r.role.startsWith('Practice') ? 'Practice' : 'OOD')}</strong>
    <span class="room-table">${r.table}</span><span>${r.desc}</span>`,
    r => showMedia(r.name, `${r.role} · ${r.table}. ${r.desc}`, r.img));
}

choices('#task-arms', ['All 30 Families', 'Single-Arm (15)', 'Bimanual (15)'], i => { taskArm = i; renderTasks(); });
choices('#task-domains', ['All 6 Domains', ...domainNames], i => { taskDomain = i; renderTasks(); });
renderTasks();

choices('#modes', [`${icon('grid')}All 30 Task Families (539 Instances)`, `${icon('scene')}8 Indoor Environments`], i => {
  $('#catalog').hidden = i !== 0;
  $('#rooms').hidden = i !== 1;
  if (i === 1 && !$('#rooms').children.length) showRooms();
});

// 6. COMPARISON TABLE & BLANK OFFICIAL LEADERBOARD
$('#comparisons').innerHTML = data.comparisonRows.map(r => `<tr class="${r.ours ? 'ours' : ''}">
  <th scope="row"><a href="${r.url}">${r.name}${r.ours ? '' : icon('out')}</a><small>${r.venue}</small></th>
  ${r.checks.map(c => `<td class="${c ? 'yes' : 'no'}" aria-label="${c ? 'Yes' : 'No'}">${c ? '✓' : '✗'}</td>`).join('')}</tr>`).join('');

const models = Object.entries(data.leaderboard);
const summary = {ood: 'OOD Macro', gap: 'Overfit Gap', drsi: 'Δ<sub>RSI</sub>'};
const fields = {dev: 'Dev', scene: 'Scene', object: 'Object', task: 'Task', instr: 'Instr.', emb: 'Emb.', comp: 'Comp.', ...summary};
const headers = labels => labels.map(label => `<th scope="col">${label}</th>`).join('');
const cells = (row, keys) => keys.map(key => `<td class="score">${row[key] ?? '—'}</td>`).join('');
const harnessById = id => data.harnesses.find(h => h.id === id);

function showBoard(index) {
  const model = models[index]?.[1];
  let head, body, status, type;
  if (model) {
    type = 'main-board';
    status = model.status;
    head = `<tr>${headers(['Harness', 'Mechanism', ...Object.values(fields)])}</tr>`;
    body = model.rows.map(row => {
      const h = harnessById(row.id);
      return `<tr><th scope="row">${h.name}</th><td>${h.mech}</td>${cells(row, Object.keys(fields))}</tr>`;
    });
  } else if (index === models.length) {
    type = 'arm-board';
    status = 'Single-arm and bimanual results are pending for all three backbones.';
    head = `<tr><th rowspan="2" scope="col">Harness</th>${models.map(([, m]) =>
      `<th colspan="2" scope="colgroup">${m.label}</th>`).join('')}</tr>
      <tr>${headers(models.flatMap(() => ['Single-Arm', 'Bimanual']))}</tr>`;
    const keys = models.flatMap(([key]) => [key + 'S', key + 'D']);
    body = data.armSplitRows.map(row => `<tr><th scope="row">${harnessById(row.id).name}</th>${cells(row, keys)}</tr>`);
  } else {
    type = 'ablations';
    status = 'Results for the standard protocol and three ablations are pending.';
    head = `<tr>${headers(['Evaluation setting', 'Dev', ...Object.values(summary)])}</tr>`;
    body = data.ablationRows.map(row =>
      `<tr><th scope="row">${row.setting}</th>${cells(row, ['dev', ...Object.keys(summary)])}</tr>`);
  }
  $('#status').textContent = status;
  $('#scores').innerHTML = `<table class="${type}"><thead>${head}</thead><tbody>${body.join('')}</tbody></table>`;
  $('#scores').scrollLeft = 0;
  $('#legend').hidden = type === 'arm-board';
}
choices('#boards', [...models.map(([, m]) => m.label), 'Single vs. Bimanual', 'Protocol Ablations'], showBoard);
showBoard(0);

// 7. COPY BIBTEX
let revertCopy;
$('#copy').onclick = async () => {
  const button = $('#copy');
  let copied = false;
  try {
    await navigator.clipboard.writeText($('#bibtex').textContent);
    copied = true;
  } catch {
    const selection = window.getSelection();
    selection.selectAllChildren($('#bibtex'));
    copied = document.execCommand('copy');
    if (copied) selection.removeAllRanges();
  }
  button.innerHTML = copied ? icon('check') + 'Copied' : 'Select & copy';
  clearTimeout(revertCopy);
  revertCopy = setTimeout(() => button.innerHTML = icon('copy') + 'Copy BibTeX', 2000);
};
