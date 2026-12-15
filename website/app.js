'use strict';

const data = window.RUA_DATA;
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

const paths = {
  edit: 'm8 7-5 5 5 5m8-10 5 5-5 5m-2-14-4 18',
  chart: 'M3 3v18h18M8 16v-4m5 4V5m5 11V9',
  split: 'M3 4h7v16H3zM14 4h7v16h-7z',
  wipe: 'M8 5H3v14h5M16 5h5v14h-5M12 2v20',
  drag: 'm8 8-4 4 4 4m8-8 4 4-4 4',
  paper: 'M6 2h8l5 5v15H5V2h1Zm7 0v6h6M8 12h8m-8 4h6',
  out: 'M6 18 18 6M7 6h11v11',
  down: 'M12 4v16m-6-6 6 6 6-6',
  up: 'M12 20V4m-6 6 6-6 6 6',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'm5 5 14 14M5 19 19 5',
  github: 'M9 22v-3c-4 1-4-2-6-3m12 6v-4q0-1.5-1-2c3.4-.4 6.5-1.6 6.5-7 0-1.4-.5-2.7-1.5-3.6.2-.8.4-2-.2-3.4-1.1 0-2.6.5-4.1 1.5a13 13 0 0 0-5.5 0C7.7 2.5 6.2 2 5 2q-.7 2-.1 3.4A5 5 0 0 0 3.4 9c0 5.4 3.2 6.6 6.6 7q-1 .7-1 2.8',
  layers: 'm12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5',
  robot: 'M3 22h12l-1-3H4zm3-3v-2l-3-7Q2 7 5 6l9-3q3-1 4 2l2 5-4 2-2-5-6 2 3 5v5m5-7-1 2 2 3m3-7 2 2v3M7 8a1 1 0 1 1-2 0 1 1 0 0 1 2 0Zm9-3h.1M8 15h.1',
  sliders: 'M2 6h4m4 0h12M2 12h12m4 0h4M2 18h6m4 0h10M6 4h4v4H6zM14 10h4v4h-4zM8 16h4v4H8z',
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
  return `<svg class="icon i-${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
}
function cicon(name, size = 18) {
  return `<img class="c-icon" src="assets/icons/${name}.svg" width="${size}" height="${size}" alt="" aria-hidden="true">`;
}
$$('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));
$$('[data-cicon]').forEach(el => el.innerHTML = cicon(el.dataset.cicon, 20));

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
  let current = null;
  for (const link of links) {
    const target = $(link.hash === '#leaderboard' ? '#comparison' : link.hash);
    if (target && target.getBoundingClientRect().top <= 115) current = link;
  }
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 3) current = links.at(-1);
  if (current !== nav.querySelector('[aria-current]')) {
    links.forEach(link => link.removeAttribute('aria-current'));
    current?.setAttribute('aria-current', 'location');
  }
}
window.addEventListener('scroll', trackSection, {passive: true});
window.addEventListener('load', trackSection);

// Lightbox & video player lifecycle
const modal = $('#lightbox');
const preview = $('#preview');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const video = $('#hero-player video');
const timeline = $('.timeline span');
video.muted = true;
video.autoplay = !reducedMotion.matches;
let visible = false;
let enabled = !reducedMotion.matches;
let clip;
const toggle = control('play', 'Play', () => {
  enabled = video.paused;
  syncVideo();
});
function playbackLabel() {
  const label = video.paused ? 'Play' : 'Pause';
  toggle.innerHTML = icon(label.toLowerCase());
  toggle.title = label;
  toggle.setAttribute('aria-label', label + ' ' + clip.title);
}
video.onplay = playbackLabel;
let animation;
function updateProgress() {
  const progress = video.duration ? video.currentTime / video.duration : 0;
  timeline.style.transform = `scaleX(${progress})`;
  if (!video.paused) animation = requestAnimationFrame(updateProgress);
}
video.onplaying = () => {
  cancelAnimationFrame(animation);
  updateProgress();
};
video.onpause = () => {
  cancelAnimationFrame(animation);
  playbackLabel();
};
video.onclick = () => { if (!video.controls) toggle.click(); };
function syncVideo() {
  if (modal.open && preview.contains(video)) return;
  if (!visible || !enabled || document.hidden || modal.open) video.pause();
  else video.play().catch(playbackLabel);
}
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  syncVideo();
}).observe($('#hero-player'));
document.addEventListener('visibilitychange', syncVideo);

function zoomImage(on) {
  preview.classList.toggle('zoomed', on);
  $('#zoom').innerHTML = icon(on ? 'reduce' : 'zoom');
  $('#zoom').setAttribute('aria-label', on ? 'Zoom out' : 'Zoom in');
  preview.scrollTo(0, 0);
}
$('#zoom').onclick = () => zoomImage(!preview.classList.contains('zoomed'));
function showMedia(title, desc, src) {
  $('#preview-title').textContent = title;
  $('#description').textContent = desc;
  $('#zoom').hidden = !src;
  zoomImage(false);
  if (src) {
    const image = new Image();
    image.alt = title;
    image.src = src;
    image.onclick = $('#zoom').onclick;
    preview.replaceChildren(image);
  } else {
    const playing = !video.paused;
    video.controls = true;
    preview.replaceChildren(video);
    if (playing) video.play().catch(playbackLabel);
  }
  modal.showModal();
  syncVideo();
}
$('#close').onclick = () => modal.close();
modal.onclick = e => { if (e.target === modal) modal.close(); };
modal.onclose = () => {
  if (preview.contains(video)) {
    enabled = !video.paused;
    video.controls = false;
    $('#hero-player').append(video);
  }
  preview.replaceChildren();
  syncVideo();
};

// Rollout selector
$('#hero-tools').append(toggle, control('expand', 'Expand video', () => showMedia(clip.title, clip.caption)));
function showReel(i) {
  clip = data.heroReel[i];
  video.setAttribute('aria-label', clip.title);
  video.poster = clip.poster;
  timeline.style.transform = 'scaleX(0)';
  video.src = clip.video;
  $('#hero-info').innerHTML = `<div><strong><b>${clip.code}</b>${clip.title}</strong>
    <span>${clip.arm} · ${clip.room}</span></div><p>${clip.caption}</p>`;
  playbackLabel();
  syncVideo();
}
choices('#reel', data.heroReel.map((c, i) =>
  `<img src="${c.poster}" alt=""><span><b>0${i + 1}</b>${c.short}</span>`), i => {
  enabled = true;
  showReel(i);
});
showReel(0);

// The selected stage and harness jointly determine the inspector readout.
const connector = `<svg class="connector" aria-hidden="true" viewBox="0 0 48 12" preserveAspectRatio="none">
  <path class="stream" d="M0 6H47"/><path d="m41 1 6 5-6 5"/></svg>`;
$$('.route div + div, .seal').forEach(node => node.insertAdjacentHTML('afterbegin', connector));
$('.seal').insertAdjacentHTML('beforeend', connector);
const stages = $$('.pipeline button');
let activeStage = stages[0];
let harness = data.harnesses[0];
function inspect() {
  stages.forEach(button => button.setAttribute('aria-pressed', button === activeStage));
  const stage = activeStage.id;
  $('.pipeline').dataset.stage = stage;
  $('#seal-name').textContent = harness.name;
  $('#seal-artifact').textContent = harness.artifact;
  const baseline = harness.id === 'zero_shot';
  $('#transfer-access').textContent = baseline ? harness.artifact : 'Read-only';
  $('#flow-note').innerHTML = {
    practice: baseline ? 'The zero-shot baseline skips practice. Select an RSI harness to inspect its feedback loop.'
      : `${harness.name} can use multiple trials on each development instance to refine its ${harness.artifact.toLowerCase()}.`,
    freeze: baseline ? 'The zero-shot baseline has no artifact to seal or mount.'
      : `The evaluator seals the ${harness.artifact.toLowerCase()} and mounts it read-only in a fresh workspace.`,
    transfer: '<strong>Offline post-rollout grading</strong><span>OOD Macro SR</span><span>Overfit Gap</span><span>Retention</span><span>Δ<sub>RSI</sub></span>'
  }[stage];
  const status = $('#active-stage');
  status.dataset.stage = stage;
  status.textContent = activeStage.querySelector('strong').textContent;
  const freeze = baseline
    ? 'The stateless control carries no artifacts into evaluation.'
    : 'The evaluator hashes this artifact and mounts it read-only for every held-out rollout.';
  const [label, behavior] = {
    practice: ['Practice behavior', harness.practiceBehavior],
    freeze: ['Freeze contract', freeze],
    transfer: ['Transfer behavior', harness.transferBehavior]
  }[stage];
  $('#behavior').innerHTML = `<div><dt>RSI mechanism</dt><dd>${harness.mech}</dd></div>
    <div><dt>Frozen artifact</dt><dd>${harness.artifact}</dd></div>
    <div><dt>${label}</dt><dd>${behavior}</dd></div>`;
}
const harnessIcons = {
  zero_shot: 'bot', rpent: 'notebook', enpire: 'python', aspire: 'puzzle',
  embodiedevo: 'code', roborsi: 'route', seek: 'database'
};
stages.forEach(button => button.onclick = () => { activeStage = button; inspect(); });
choices('#harnesses', data.harnesses.map(h => `${cicon(harnessIcons[h.id] || 'bot', 16)}${h.name}`), i => { harness = data.harnesses[i]; inspect(); });
inspect();

$$('.mv-mosaic button').forEach(button => {
  const image = button.querySelector('img');
  button.onclick = () => showMedia(image.alt, 'Calibrated RGB · 640 × 480', image.src);
});
$('#arms').innerHTML = data.embodiments.map(robot => `<div class="arm-item">
  <img loading="lazy" src="${robot.img}" alt="${robot.name}">
  <div><strong>${robot.name.replace('Robotiq ', '')}</strong><span>${robot.dof}</span>
  <b>${robot.layouts} instances</b></div></div>`).join('');

// Compare the two camera-locked frames and the exact instructions independently.
const axes = data.shiftAxes.slice(1);
const factors = ['scene', 'object', 'task', 'instr', 'emb'];
const shiftIcons = ['home', 'cube', 'sliders', 'chat', 'robot_arm', 'sparkles'];
let demo = data.shiftDemos[0];
let axis = axes[0];
let tier = 1;

const stageView = $('.stage');
const curtain = $('#curtain');
function moveCurtain() {
  stageView.style.setProperty('--reveal', curtain.value + '%');
  const shifted = Number((100 - curtain.valueAsNumber).toFixed(1));
  curtain.setAttribute('aria-valuetext', `${curtain.value}% Dev Baseline, ${shifted}% ${axis.id}`);
}
curtain.oninput = moveCurtain;
// Give the pointer near-pixel precision and the arrow keys a visible 1% step.
curtain.onkeydown = event => {
  if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  curtain.stepUp(event.key === 'ArrowRight' ? 10 : -10);
  moveCurtain();
};
choices('#view-mode', [icon('split') + 'Split View', icon('wipe') + 'Curtain Wipe'], i => {
  stageView.classList.toggle('wiping', i === 1);
  $('.wipe').hidden = i === 0;
  $$('.stage button').forEach(button => button.disabled = i === 1);
});

function renderStage(isDev) {
  const split = isDev ? data.shiftAxes[0] : axis;
  const title = isDev ? 'Dev Baseline' : split.id === 'Compositional' ? 'Compositional · 5-in-1' : split.id + ' Shift';
  const img = demo.images[split.id];
  const frame = $(isDev ? '#baseline' : '#shift');
  const label = `${demo.label} — ${title}`;
  frame.innerHTML = `<figcaption><strong>${title}</strong><span>${split.layouts} instances</span></figcaption>
    <button aria-label="Enlarge ${label}"><img alt="${label}" src="${img}">${icon('expand')}</button>`;
  frame.querySelector('button').disabled = !$('.wipe').hidden;
  frame.querySelector('button').onclick = () => showMedia(label, demo.notes[split.id], img);
}

function renderPrompts() {
  const {prompts} = demo;
  const instruction = axis.id === 'Instruction';
  $('#tier-pills').hidden = !instruction;
  $('#dev-prompt').textContent = prompts.Dev;
  $('#active-prompt').textContent = instruction ? prompts.tiers[tier].text : prompts[axis.id] ?? prompts.Dev;
}

function updateShift() {
  $('.bench').style.setProperty('--tone', axis.color);
  renderStage(false);
  moveCurtain();
  $('#factors').innerHTML = factors.map((key, i) => {
    const changed = axis.changed.includes(key);
    return `<div class="${changed ? 'shifted' : ''}"><strong>${cicon(shiftIcons[i], 15)}${axes[i].id}</strong>
      <span>${changed ? 'SHIFTED' : 'LOCKED'}</span></div>`;
  }).join('');
  renderPrompts();
  $('#change').textContent = demo.notes[axis.id];
}
choices('#tier-pills', ['I1 · Direct', 'I2 · Intent / Goal', 'I3 · Indirect'], i => {
  tier = i;
  renderPrompts();
}, tier);
choices('#bench-tasks', data.shiftDemos.map(task => task.label), i => {
  demo = data.shiftDemos[i];
  renderStage(true);
  updateShift();
});
choices('#axes', axes.map((a, i) => `${cicon(shiftIcons[i], 16)}${a.id}`), i => {
  axis = axes[i];
  updateShift();
});
renderStage(true);
updateShift();

// Keep the room selection independent of the filters in the task gallery.
function showRoom(index) {
  const room = data.rooms[index];
  const practice = room.role.startsWith('Practice');
  $('#room-name').textContent = room.name;
  $('#room-role').textContent = practice ? 'Practice' : 'OOD';
  $('#room-role').classList.toggle('ood', !practice);
  $('#room-table').textContent = room.table;
  $('#room-desc').textContent = room.desc;
  $('#room-photo').src = room.img;
  $('#room-photo').alt = room.name;
  $('.room-preview').setAttribute('aria-label', 'Enlarge ' + room.name);
  $('.room-preview').onclick = () => showMedia(room.name, room.desc, room.img);
}
choices('#room-strip', data.rooms.map(r =>
  `<img loading="lazy" src="${r.img}" alt="${r.name}" title="${r.name}">`), showRoom);
showRoom(0);
choices('#modes', [`${cicon('home', 16)}8 Indoor Environments`, `${cicon('grid', 16)}All 30 Task Families · 539 Instances`], i => {
  $('#catalog').hidden = i !== 1;
  $('#rooms').hidden = i !== 0;
});

const domains = $('#task-domains');
domains.add(new Option('All 6 Domains', ''));
new Set(data.tasks.map(t => t.domain)).forEach(name => domains.add(new Option(name)));
const groups = [null, 'single', 'dual'];
const armNames = ['Single-Arm', 'Bimanual'];
let taskArm = 0;

function renderTasks() {
  const items = data.tasks.filter(t =>
    (!taskArm || t.arm === groups[taskArm]) && (!domains.value || t.domain === domains.value)
  );
  const filters = [domains.value, armNames[taskArm - 1]].filter(Boolean);
  $('#filter-summary').hidden = !filters.length;
  const count = items.length === 1 ? '1 family' : items.length + ' families';
  $('#filter-summary > span').textContent = `${filters.join(' · ')} — ${count} · ${total(items)} instances`;
  $('#no-tasks').hidden = items.length !== 0;
  const gallery = $('#tasks');
  gallery.innerHTML = items.map(t => `<button>
    <img loading="lazy" src="${t.img}" alt="">
    <strong>${t.name}</strong>
    <span><b class="${t.arm}">${t.code}</b>${t.layouts} instances</span>
  </button>`).join('');
  [...gallery.children].forEach((button, i) => {
    const t = items[i];
    button.onclick = () => showMedia(`${t.code} · ${t.name}`,
      `${t.domain} · ${t.layouts} instances. ${t.desc}`, t.img);
  });
}
const markArm = choices('#task-arms', ['All 30', 'Single-Arm 15', 'Bimanual 15'], i => {
  taskArm = i;
  renderTasks();
});
domains.onchange = renderTasks;
function filterGallery(domain = '', arm = 0) {
  domains.value = domain;
  taskArm = arm;
  markArm(arm);
  renderTasks();
  $('#modes button:last-child').click();
  $('#modes button:last-child').focus({preventScroll: true});
  $('#modes').scrollIntoView();
}
$('#filter-summary button').onclick = $('#no-tasks button').onclick = () => filterGallery();
renderTasks();

function total(items) {
  return items.reduce((sum, item) => sum + item.layouts, 0);
}

// The two rings group the same families independently, by arm and by domain.
const domainLabels = [
  ['Articulated Mechanisms', 'Articulated'],
  ['Compliant & Force Control', 'Compliant'],
  ['Bimanual Transport', 'Transport'],
  ['Semantic Sorting', 'Sorting'],
  ['Spatial & Photo Align', 'Spatial Align'],
  ['Detour & Occlusion', 'Detour & Occl.']
];
const arms = armNames.map((name, i) => ({
  name, arm: i + 1, tasks: data.tasks.filter(t => t.arm === groups[i + 1])
}));
const capabilities = domainLabels.map(([domain, name]) => ({
  name, domain, tasks: data.tasks.filter(t => t.domain === domain)
}));
const allTasks = {name: 'All domains', tasks: data.tasks};

function interactiveMark(node, preview, activate, reset) {
  node.onpointerenter = node.onfocus = preview;
  node.onpointerleave = node.onblur = reset;
  node.onclick = activate;
  node.onkeydown = event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      activate();
    }
  };
}

function polar(radius, angle) {
  return [radius * Math.sin(angle), -radius * Math.cos(angle)];
}
function sector(inner, outer, start, end) {
  return `M${polar(outer, start)} A${outer} ${outer} 0 0 1 ${polar(outer, end)}
    L${polar(inner, end)} A${inner} ${inner} 0 0 0 ${polar(inner, start)} Z`;
}

const domainIcons = ['gear', 'wrench', 'box', 'grid', 'ruler', 'route'];
function drawWheel() {
  let angle = 0;
  const outer = capabilities.map(({name, tasks}, i) => {
    const start = angle;
    angle += 2 * Math.PI * tasks.length / data.tasks.length;
    const mid = (start + angle) / 2;
    const [x, y] = polar(156, mid);
    const isSpatial = name === 'Spatial Align';
    const label = isSpatial
      ? `<tspan x="${x}" dy="-3">Spatial</tspan><tspan x="${x}" dy="13">Align</tspan>`
      : name;
    const iconY = isSpatial ? y - 32 : y - 26;
    const textY = isSpatial ? y + 1 : y + 4;
    const countY = isSpatial ? y + 30 : y + 20;
    return `<g class="slice domain" tabindex="0" role="button" style="--color:var(--domain-${i})">
      <path d="${sector(116, 197, start, angle)}"/>
      <image href="assets/icons/${domainIcons[i]}.svg" x="${x - 9}" y="${iconY}" width="18" height="18" style="pointer-events:none"/>
      <text x="${x}" y="${textY}">${label}</text><text class="count" x="${x}" y="${countY}">${tasks.length}</text>
    </g>`;
  });
  const inner = arms.map(({name, tasks}, i) => {
    const start = (i - .5) * Math.PI;
    const r = i ? 91 : 102;
    return `<g class="slice arm" tabindex="0" role="button" style="--color:${i ? 'var(--clay)' : 'var(--accent)'}">
      <path d="${sector(77, 116, start, start + Math.PI)}"/>
      <defs><path id="arc-${i}" d="M-${r} 0 A${r} ${r} 0 0 ${1-i} ${r} 0"/></defs>
      <text><textPath href="#arc-${i}" startOffset="50%">${name} · ${tasks.length} families</textPath></text>
    </g>`;
  });
  $('#wheel').innerHTML = outer.join('') + inner.join('') + `
    <g class="disk" role="button" tabindex="0"><circle r="76"/>
      <image href="assets/icons/robot_arm.svg" x="-11" y="-61" width="22" height="22" style="pointer-events:none"/>
      <text id="wheel-value"></text></g>`;
  function read({name, tasks}) {
    const single = tasks.filter(t => t.arm === 'single').length;
    $('#wheel-value').innerHTML = `<tspan x="0" y="-26">${name}</tspan>
      <tspan x="0" y="9" class="wheel-total">${total(tasks)}</tspan>
      <tspan x="0" y="26">instances</tspan>
      <tspan x="0" y="42">${tasks.length} families</tspan>
      <tspan x="0" y="55" class="composition">${single} single · ${tasks.length - single} dual</tspan>`;
  }
  [...capabilities, ...arms, allTasks].forEach((item, i) => {
    const node = $('#wheel').children[i];
    node.setAttribute('aria-label', `Show ${item.domain || item.name}, ${item.tasks.length} families, ${total(item.tasks)} instances`);
    node.setAttribute('aria-controls', 'catalog');
    interactiveMark(node, () => read(item), () => filterGallery(item.domain, item.arm), () => read(allTasks));
  });
  read(allTasks);
  $('#arm-key').innerHTML = arms.map(({name, tasks}) =>
    `<span>${name} <b>${total(tasks)}</b></span>`).join('');
}
drawWheel();

function showSplit(split) {
  $('#breakdown').innerHTML = `<span>Single-Arm <b>${split.single}</b></span>
    <span>Bimanual <b>${split.layouts - split.single}</b></span>
    <strong>${split.id} · ${split.title}</strong>`;
}
function drawSplits() {
  const labels = ['Dev', 'Scene', 'Object', 'Task', 'Instr.', 'Emb.', 'Comp.'];
  const splitIcons = ['home', 'eye', 'cube', 'sliders', 'chat', 'robot_arm', 'sparkles'];
  $('#splits').innerHTML = data.shiftAxes.map((split, i) => {
    const top = 154 - split.layouts * 1.55;
    const seam = 154 - split.single * 1.55;
    return `<g transform="translate(${34 + i * 68} 0)" tabindex="0" role="button"
        aria-label="${i ? 'Compare' : 'Inspect'} ${split.id}, ${split.single} single-arm, ${split.layouts - split.single} bimanual">
      <rect class="hit" x="-32" width="64" height="206" rx="6"/>
      <rect fill="var(--clay)" x="-19" y="${top}" width="38" height="${seam - top - 1}" rx="3"/>
      <rect fill="var(--accent)" x="-19" y="${seam}" width="38" height="${154 - seam}" rx="2"/>
      <text y="${top - 8}" class="count">${split.layouts}</text>
      <text y="175">${labels[i]}</text>
      <image href="assets/icons/${splitIcons[i]}.svg" x="-8" y="184" width="16" height="16" style="pointer-events:none"/>
    </g>`;
  }).join('');
  $$('#splits g').forEach((node, i) => {
    const preview = () => showSplit(data.shiftAxes[i]);
    interactiveMark(node, preview, () => {
      preview();
      if (!i) return;
      const button = $('#axes').children[i - 1];
      button.click();
      button.focus({preventScroll: true});
      $('#generalization').scrollIntoView();
    }, () => showSplit(data.shiftAxes[0]));
  });
  showSplit(data.shiftAxes[0]);
}
drawSplits();

function drawRobots() {
  const robots = data.embodiments;
  const names = ['Franka', 'UR5e', 'Dual ARX X5', 'Dual I2RT YAM'];
  const colors = ['var(--accent)', 'var(--cobalt)', 'var(--clay)', 'var(--plum)'];
  let x = 0;
  $('#robot-bar').innerHTML = robots.map(({layouts}, i) => {
    const segment = `<rect x="${x}" width="${layouts}" height="24" fill="${colors[i]}"/>`;
    x += layouts;
    return segment;
  }).join('');
  $('#robot-key').innerHTML = robots.map(({layouts}, i) =>
    `<button style="--color:${colors[i]}">${names[i]} <b>${layouts}</b></button>`).join('');
  const bars = $$('#robot-bar rect');
  const keys = $$('#robot-key button');
  function highlight(index) {
    const robot = robots[index];
    $('#robot-share').textContent = robot ? `${names[index]} · ${(100 * robot.layouts / x).toFixed(1)}%` : '';
    bars.forEach((bar, i) => {
      bar.classList.toggle('muted', !!robot && index !== i);
      keys[i].classList.toggle('highlight', index === i);
    });
  }
  keys.forEach((key, i) => {
    for (const item of [key, bars[i]]) {
      item.onfocus = item.onpointerenter = item.onclick = () => highlight(i);
      item.onblur = item.onpointerleave = () => highlight(-1);
    }
  });
}
drawRobots();

// Comparison and pending scores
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

// Citation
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
