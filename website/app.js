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
  left: 'm15 18-6-6 6-6',
  right: 'm9 18 6-6-6-6',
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

// A single viewport-clamped tooltip for keyboard, touch and pointer exploration.
const tooltip = $('#tooltip');
let tipOwner;
function hideTip() {
  tooltip.hidden = true;
  tipOwner = null;
}
function showTip(event) {
  const node = event.target.closest('[data-tip]');
  if (!node || node === tipOwner) return;
  tipOwner = node;
  tooltip.textContent = node.dataset.tip;
  tooltip.hidden = false;
  const anchor = node.querySelector('.hit') || node;
  const box = anchor.getBoundingClientRect();
  const {offsetWidth: w, offsetHeight: h} = tooltip;
  const center = box.left + box.width / 2;
  tooltip.style.left = Math.max(12, Math.min(innerWidth - w - 12, center - w / 2)) + 'px';
  const top = box.top - h - 9;
  tooltip.style.top = (top > $('.mast').offsetHeight ? top : Math.min(innerHeight - h - 8, box.bottom + 9)) + 'px';
}
document.addEventListener('pointerover', showTip);
document.addEventListener('focusin', showTip);
for (const name of ['focusout', 'pointerout']) {
  document.addEventListener(name, event => {
    if (tipOwner && !tipOwner.contains(event.relatedTarget)) hideTip();
  });
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') hideTip(); });
document.addEventListener('pointerdown', e => {
  if (tipOwner && !tipOwner.contains(e.target)) hideTip();
});
window.addEventListener('scroll', hideTip, {passive: true});
window.addEventListener('resize', hideTip);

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
  const range = document.documentElement.scrollHeight - innerHeight;
  $('#reading-progress').style.transform = `scaleX(${Math.max(0, Math.min(1, scrollY / (range || 1)))})`;
  let current = null;
  for (const link of links) {
    const target = $(link.hash);
    if (target && target.getBoundingClientRect().top <= 115) current = link;
  }
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 3) current = links.at(-1);
  if (current !== nav.querySelector('[aria-current]')) {
    links.forEach(link => link.removeAttribute('aria-current'));
    current?.setAttribute('aria-current', 'location');
  }
}
window.addEventListener('scroll', trackSection, {passive: true});
new ResizeObserver(trackSection).observe(document.body);
window.addEventListener('resize', trackSection);

// Lightbox & RoboWild-style Full-Width Segmented Showreel lifecycle
const modal = $('#lightbox');
const preview = $('#preview');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const video = $('#hero-player video');
const showreel = data.heroShowreel;
const chapters = showreel.chapters;
video.muted = true;
video.autoplay = !reducedMotion.matches;
video.src = showreel.video;
video.poster = showreel.poster;
let visible = false;
let enabled = !reducedMotion.matches;
let activeChapter = -1;
let pendingSeek = null;

const toggle = control('play', 'Play showreel', () => {
  enabled = video.paused;
  syncVideo();
});
function playbackLabel() {
  const label = video.paused ? 'Play' : 'Pause';
  toggle.innerHTML = icon(label.toLowerCase());
  toggle.title = label + ' showreel';
  toggle.setAttribute('aria-label', label + ' RUA-Arena showreel');
}
video.onplay = playbackLabel;

// Build RoboWild-style segmented progress bar & chapter jump pills
const timecode = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
$('#runtime').textContent = timecode(showreel.duration);
$('#seg-bar').style.gridTemplateColumns = chapters.map(ch => (ch.end - ch.start).toFixed(1) + 'fr').join(' ');
$('#seg-bar').innerHTML = chapters.map(ch =>
  `<button aria-label="Jump to ${ch.short}" data-tip="${ch.num} · ${ch.short}  /  ${ch.start.toFixed(1)}–${ch.end.toFixed(1)}s"><span class="seg-track"><span class="seg-fill"></span></span></button>`
).join('');
const segButtons = $$('#seg-bar button');
const segFills = $$('#seg-bar .seg-fill');

$('#reel-chapters').innerHTML = chapters.map(ch =>
  `<button>${cicon(ch.icon, 20)}<div class="ch-copy"><b>${ch.num}</b><span>${ch.short}</span></div></button>`
).join('');
const chButtons = $$('#reel-chapters button');

function setChapterUI(idx) {
  if (idx === activeChapter) return;
  activeChapter = idx;
  const ch = chapters[idx];
  if (preview.contains(video)) {
    $('#preview-title').textContent = ch.title;
    $('#description').textContent = ch.caption;
  }
  chButtons.forEach((b, i) => b.setAttribute('aria-pressed', i === idx));
  segButtons.forEach((b, i) => b.setAttribute('aria-pressed', i === idx));
  $('#hero-info').innerHTML = `<div><strong><b>${ch.num}</b>${ch.title}</strong>
    <span>${ch.meta}</span></div><p>${ch.caption}</p>`;
}
function paintChapterBars(idx, frac = 0) {
  chapters.forEach((_, i) => {
    const val = i < idx ? 1 : (i === idx ? frac : 0);
    segFills[i].style.transform = `scaleX(${val})`;
  });
}
// Static servers that ignore Range requests can report a seekable interval of [0, 0].
// Only fetch a local blob when a chapter jump actually requires that fallback.
let loadingFilm = false;
async function cacheFilmForSeeking() {
  if (loadingFilm) return;
  loadingFilm = true;
  try {
    const response = await fetch(showreel.video);
    if (!response.ok) throw new Error(response.statusText);
    const file = await response.blob();
    if (pendingSeek == null) return;
    video.src = URL.createObjectURL(file);
    syncVideo();
  } catch {
    pendingSeek = null;
    updateProgress();
  } finally {
    loadingFilm = false;
  }
}
function tryApplySeek() {
  if (pendingSeek == null || !video.readyState) return;
  const ranges = video.seekable;
  if (ranges.length && ranges.end(ranges.length - 1) >= pendingSeek) {
    video.currentTime = pendingSeek;
    pendingSeek = null;
  } else if (video.readyState >= 2 && video.src.startsWith('http')) {
    cacheFilmForSeeking();
  }
}
function jumpChapter(idx) {
  const ch = chapters[idx];
  setChapterUI(idx);
  paintChapterBars(idx, 0);
  pendingSeek = ch.start;
  $('#elapsed').textContent = timecode(ch.start);
  tryApplySeek();
  enabled = true;
  if (video.paused) video.play().catch(playbackLabel);
}
segButtons.forEach((b, i) => b.onclick = () => jumpChapter(i));
chButtons.forEach((b, i) => b.onclick = () => jumpChapter(i));
setChapterUI(0);

let animation;
function updateProgress() {
  if (pendingSeek != null) return;
  cancelAnimationFrame(animation);
  const t = video.currentTime || 0;
  if ($('#elapsed').textContent !== timecode(t)) $('#elapsed').textContent = timecode(t);
  let idx = chapters.findIndex(ch => t >= ch.start && t < ch.end);
  if (idx < 0) idx = chapters.length - 1;
  setChapterUI(idx);
  const ch = chapters[idx];
  const frac = Math.max(0, Math.min(1, (t - ch.start) / (ch.end - ch.start)));
  paintChapterBars(idx, frac);
  if (!video.paused) animation = requestAnimationFrame(updateProgress);
}
video.onloadedmetadata = video.oncanplay = video.onprogress = tryApplySeek;
video.onseeked = updateProgress;
video.onplaying = updateProgress;
video.onpause = () => {
  cancelAnimationFrame(animation);
  playbackLabel();
};
video.ontimeupdate = () => { if (video.paused) updateProgress(); };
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
    $('#hero-player').prepend(video);
  }
  preview.replaceChildren();
  syncVideo();
};

$('#hero-tools').append(toggle, control('expand', 'Expand showreel', () => {
  const ch = chapters[Math.max(0, activeChapter)];
  showMedia(ch.title, ch.caption);
}));
playbackLabel();

// The selected stage and harness jointly determine the inspector readout.
// Stretch only the shaft so each arrowhead stays the same size at every breakpoint.
const connector = `<svg class="connector" aria-hidden="true">
  <line class="stream" x2="100%" y1="6" y2="6"/><path d="M-7 1.5 -1 6 -7 10.5"/></svg>`;
$$('.route div + div, .seal').forEach(node => node.insertAdjacentHTML('afterbegin', connector));
$('.seal').insertAdjacentHTML('beforeend', connector);
const stages = $$('.pipeline button');
let activeStage = stages[0];
let harness = data.harnesses[1];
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
choices('#harnesses', data.harnesses.map(h => `${cicon(harnessIcons[h.id] || 'bot', 16)}${h.name}`), i => { harness = data.harnesses[i]; inspect(); }, data.harnesses.indexOf(harness));
inspect();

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
choices('#bench-tasks', data.shiftDemos.map(task => `<b>${task.code}</b>${task.label}`), i => {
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

// Horizontal gliding scene showcase (RoboWild-style rich horizontal filmstrip)
const roomGroups = [
  { id: 'all', label: 'All 16 Views' },
  { id: 'parlor', label: 'Modern Kitchen' },
  { id: 'dining', label: 'Walnut Dining' },
  { id: 'rw_office', label: 'Executive Office' },
  { id: 'dev_living', label: 'Sunlit Living' },
  { id: 'dev_wood', label: 'Parquet Study' },
  { id: 'other', label: 'Marble & Oval Study' }
];
const marqueeStage = $('#marquee-stage');
const marqueeTrack = $('#marquee-track');
const marqueeToggle = $('#marquee-toggle');
let marqueePaused = reducedMotion.matches;
let marqueeHover = false;
let marqueeLoopable = true;

function renderMarquee(filterId) {
  const items = data.sceneShowcase.filter(item => {
    if (filterId === 'all') return true;
    if (filterId === 'other') return item.roomId === 'kitchen' || item.roomId === 'rw_study';
    return item.roomId === filterId;
  });
  marqueeLoopable = items.length >= 4;
  const rendered = marqueeLoopable ? [...items, ...items] : items;
  marqueeTrack.innerHTML = rendered.map((sc, idx) => `<button class="scene-card" data-idx="${idx % items.length}" ${idx >= items.length ? 'tabindex="-1" aria-hidden="true"' : ''}>
    <img loading="lazy" src="${sc.img}" alt="${sc.title} in ${sc.room}">
    <div class="sc-scrim"></div>
    <div class="sc-meta">
      <span class="sc-pill ${sc.role === 'Practice' ? 'practice' : ''}">${sc.room} · ${sc.role}</span>
      <strong>${sc.title}</strong>
      <small>${sc.arm} · ${sc.surface}</small>
    </div>
  </button>`).join('');
  [...marqueeTrack.children].forEach(btn => {
    const sc = items[+btn.dataset.idx];
    btn.onclick = () => showMedia(`${sc.room} · ${sc.title}`,
      `${sc.role} workspace (${sc.surface}) — ${sc.arm}.`, sc.img);
  });
  marqueeStage.scrollLeft = 0;
  requestAnimationFrame(measureScenes);
}

choices('#room-filters', roomGroups.map(g => g.label), i => renderMarquee(roomGroups[i].id));
renderMarquee('all');

let marqueeVisible = false;
let drag = null;
let distance = 0;
let holdUntil = 0;
let lastFrame = 0;
let loopWidth = 0;

function measureScenes() {
  const cards = marqueeTrack.children;
  const nextCopy = cards[cards.length / 2];
  loopWidth = marqueeLoopable ? nextCopy.offsetLeft - cards[0].offsetLeft : 0;
  const fits = marqueeStage.scrollWidth <= marqueeStage.clientWidth;
  $('#marquee-prev').disabled = $('#marquee-next').disabled = fits;
  marqueeToggle.disabled = !loopWidth;
}
const sceneObserver = new ResizeObserver(measureScenes);
sceneObserver.observe(marqueeTrack);
sceneObserver.observe(marqueeStage);
new IntersectionObserver(([entry]) => {
  marqueeVisible = entry.isIntersecting;
  if (marqueeVisible) {
    lastFrame = performance.now();
    requestAnimationFrame(tickMarquee);
  }
}).observe(marqueeStage);
marqueeStage.onpointerenter = e => { marqueeHover = e.pointerType === 'mouse'; };
marqueeStage.onpointerleave = () => { marqueeHover = false; };
marqueeStage.onpointerdown = e => {
  if (e.pointerType === 'touch') {
    holdUntil = Infinity;
    return;
  }
  if (e.button !== 0) return;
  drag = {id: e.pointerId, x: e.clientX, left: marqueeStage.scrollLeft};
};
marqueeStage.onpointermove = e => {
  if (drag?.id !== e.pointerId) return;
  const dx = e.clientX - drag.x;
  if (Math.abs(dx) < 5 && !marqueeStage.hasPointerCapture(e.pointerId)) return;
  marqueeStage.setPointerCapture(e.pointerId);
  marqueeStage.classList.add('dragging');
  if (loopWidth && drag.left - dx < 0) drag.left += loopWidth;
  if (loopWidth && drag.left - dx > loopWidth) drag.left -= loopWidth;
  marqueeStage.scrollLeft = drag.left - dx;
};
window.addEventListener('pointerup', finishDrag);
window.addEventListener('pointercancel', finishDrag);
function finishDrag() {
  if (!drag && holdUntil !== Infinity) return;
  drag = null;
  marqueeStage.classList.remove('dragging');
  holdUntil = performance.now() + 900;
}
function syncMarqueeToggle() {
  marqueeToggle.setAttribute('aria-pressed', marqueePaused);
  marqueeToggle.innerHTML = icon(marqueePaused ? 'play' : 'pause');
  marqueeToggle.title = marqueePaused ? 'Resume auto-scroll' : 'Pause auto-scroll';
  marqueeToggle.setAttribute('aria-label', marqueeToggle.title);
}
marqueeToggle.onclick = () => { marqueePaused = !marqueePaused; syncMarqueeToggle(); };
function stepScene(direction) {
  if (marqueeTrack.childElementCount < 2) return;
  const step = marqueeTrack.children[1].offsetLeft - marqueeTrack.children[0].offsetLeft;
  const max = marqueeStage.scrollWidth - marqueeStage.clientWidth;
  let left = marqueeStage.scrollLeft;
  if (loopWidth) {
    if (direction < 0 && left < step) left += loopWidth;
    if (direction > 0 && left >= loopWidth) left -= loopWidth;
    marqueeStage.scrollLeft = left;
  }
  const edge = direction < 0 ? left <= 1 : left >= max - 1;
  marqueeStage.scrollTo({
    left: edge ? (direction < 0 ? max : 0) : left + direction * step,
    behavior: reducedMotion.matches ? 'instant' : 'smooth'
  });
  holdUntil = performance.now() + 1500;
}
$('#marquee-prev').onclick = () => stepScene(-1);
$('#marquee-next').onclick = () => stepScene(1);
syncMarqueeToggle();

function tickMarquee(now) {
  if (!marqueeVisible) return;
  const dt = Math.max(0, Math.min(50, now - lastFrame));
  lastFrame = now;
  if (loopWidth && !marqueePaused && !marqueeHover && !drag &&
      now > holdUntil && !modal.open && !marqueeStage.matches(':focus-visible, :has(:focus-visible)')) {
    // Accumulate fractions so speed stays constant on integer-scroll and high-refresh displays.
    distance += dt * .032;
    const pixels = Math.floor(distance);
    if (pixels) {
      marqueeStage.scrollLeft = (marqueeStage.scrollLeft + pixels) % loopWidth;
      distance -= pixels;
    }
  }
  requestAnimationFrame(tickMarquee);
}

choices('#modes', [`${cicon('home', 16)}Indoor Environments & Scenes`, `${cicon('grid', 16)}All 30 Task Families · 539 Instances`], i => {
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
    <span class="thumb"><img loading="lazy" src="${t.img}" alt=""></span>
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
    const [x, y] = polar(i === 5 ? 160 : 156, mid);
    const isSpatial = name === 'Spatial Align';
    const label = isSpatial
      ? `<tspan x="${x}" dy="-3">Spatial</tspan><tspan x="${x}" dy="15">Align</tspan>`
      : name;
    const iconY = isSpatial ? y - 32 : y - 26;
    const textY = isSpatial ? y : y + 4;
    const countY = isSpatial ? y + 30 : y + 22;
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
      <image href="assets/icons/robot_arm.svg" x="-9" y="-66" width="18" height="18" style="pointer-events:none"/>
      <text id="wheel-value"></text></g>`;
  function read({name, tasks}) {
    const single = tasks.filter(t => t.arm === 'single').length;
    $('#wheel-value').innerHTML = `<tspan x="0" y="-33">${name}</tspan>
      <tspan x="0" y="9" class="wheel-total">${total(tasks)}</tspan>
      <tspan x="0" y="27">instances</tspan>
      <tspan x="0" y="43">${tasks.length} families</tspan>
      <tspan x="0" y="58" class="composition">${single} single · ${tasks.length - single} dual</tspan>`;
  }
  [...capabilities, ...arms, allTasks].forEach((item, i) => {
    const node = $('#wheel').children[i];
    node.setAttribute('aria-label', `Show ${item.domain || item.name}, ${item.tasks.length} families, ${total(item.tasks)} instances`);
    node.setAttribute('aria-controls', 'catalog');
    node.dataset.tip = `${item.domain || item.name} · ${total(item.tasks)} instances`;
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
    const split = data.shiftAxes[i];
    node.dataset.tip = `${split.id} · ${split.single} single-arm · ${split.layouts - split.single} bimanual`;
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
      item.dataset.tip = `${robots[i].name} · ${robots[i].layouts} instances`;
      item.onfocus = item.onpointerenter = item.onclick = () => highlight(i);
      item.onblur = item.onpointerleave = () => highlight(-1);
    }
  });
}
drawRobots();

// Comparison matrix, Pareto cost-transfer analytics scaffold, and pending leaderboard
$('#comparisons').innerHTML = data.comparisonRows.map(r => `<tr class="${r.ours ? 'ours' : ''}">
  <th scope="row"><a href="${r.url}">${r.name}${r.ours ? '' : icon('out')}</a><small>${r.venue}</small></th>
  ${r.checks.map(c => `<td class="${c ? 'yes' : 'no'}" aria-label="${c ? 'Yes' : 'No'}">${c ? '✓' : '✗'}</td>`).join('')}</tr>`).join('');

// Interactive Pareto Cost vs. Transfer Scatter Scaffold (ZERO fabricated points)
const costAxes = [
  { id: 'usd', label: 'Cost ($)', xTitle: 'Total Practice + Eval Cost (USD / Task Family)', ticks: ['$0', '$10', '$20', '$30', '$40+'] },
  { id: 'trials', label: 'Trials', xTitle: 'Development Practice Trials per Task Family', ticks: ['0', '10', '20', '30', '40+'] },
  { id: 'wall', label: 'Wall-Clock', xTitle: 'End-to-End Practice + Rollout Wall-Clock (min)', ticks: ['0m', '15m', '30m', '45m', '60m+'] }
];
const markerSvg = (shape, color, size = 10) => {
  const shapes = {
    circle: `<circle cx="6" cy="6" r="4.5" fill="${color}"/>`,
    square: `<rect x="2" y="2" width="8" height="8" rx="1.5" fill="${color}"/>`,
    diamond: `<polygon points="6,1 11,6 6,11 1,6" fill="${color}"/>`,
    triangle: `<polygon points="6,1.2 11,10.5 1,10.5" fill="${color}"/>`,
    pentagon: `<polygon points="6,1 11,4.8 9.2,10.6 2.8,10.6 1,4.8" fill="${color}"/>`,
    hex: `<polygon points="6,1 10.6,3.5 10.6,8.5 6,11 1.4,8.5 1.4,3.5" fill="${color}"/>`,
    star: `<polygon points="6,1 7.5,4.3 11,4.7 8.3,7.1 9,10.6 6,8.8 3,10.6 3.7,7.1 1,4.7 4.5,4.3" fill="${color}"/>`
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 12 12" aria-hidden="true">${shapes[shape] || shapes.circle}</svg>`;
};

// Keep the scales and definitions explorable while measurements are pending.
let activeCostAxis = 0;
let activeParetoHarness = 0;

function markAttributes(tip, color = 'var(--accent)') {
  return `class="chart-mark" tabindex="0" role="img" aria-label="${tip}" data-tip="${tip}" style="--mark:${color}"`;
}

function plotGrid() {
  return [0, 25, 50, 75, 100].map(v => {
    const y = 194 - v * 1.52;
    return `<line class="grid-line" x1="52" y1="${y}" x2="524" y2="${y}"/>
      <text class="tick" x="44" y="${y + 4}" text-anchor="end">${v}%</text>`;
  }).join('');
}

function drawPareto() {
  const ax = costAxes[activeCostAxis];
  const h = data.harnesses[activeParetoHarness];
  const plot = $('#pareto-plot');
  plot.setAttribute('aria-label', `OOD Macro SR versus ${ax.label} · pending`);
  plot.innerHTML = `
    ${plotGrid()}
    <text x="52" y="21" class="chart-label">OOD Macro SR</text>
    <text x="524" y="21" text-anchor="end" class="tick">HIGHER IS BETTER ↑</text>
    ${ax.ticks.map((t, i) => {
      const x = 52 + i * 118;
      return `<line class="grid-line" x1="${x}" y1="42" x2="${x}" y2="194"/>
        <text class="tick" x="${x}" y="213" text-anchor="middle">${t}</text>`;
    }).join('')}
    <path class="axis-line" d="M52 42V194H524"/>
    <g ${markAttributes(`${h.name} · ${ax.label} and OOD Macro SR pending. The upper left favors higher transfer with less compute.`)}>
      <rect class="hit" x="52" y="42" width="472" height="152" rx="6"/>
      <g transform="translate(288 118)" text-anchor="middle">
        <rect class="pending-box" x="-128" y="-29" width="256" height="58" rx="12"/>
        <text class="chart-label" y="-4">${h.name}</text>
        <text class="tick" y="15">Frontier pending</text>
      </g>
    </g>
    <text class="chart-label" x="288" y="238" text-anchor="middle">${ax.xTitle}</text>`;
  $('#pareto-note').innerHTML = `<strong>${markerSvg(h.shape, h.color, 13)} ${h.name}</strong> · ${h.mech}<br>${h.costProfile}`;
}

function drawProfileChart(backboneLabel) {
  $('#profile-backbone').textContent = backboneLabel;
  const labels = ['Dev', 'Scene', 'Object', 'Task', 'Instr.', 'Emb.', 'Comp.'];
  $('#profile-plot').innerHTML = `
    ${plotGrid()}
    <text x="86" y="21" text-anchor="middle" class="chart-label">Practice</text>
    <text x="322" y="21" text-anchor="middle" class="chart-label transfer">Held-out transfer</text>
    <path class="split-line" d="M119 32V198"/>
    ${data.shiftAxes.map((split, i) => {
      const x = 86 + i * 67;
      const tip = `${split.id} · ${split.title}. ${split.layouts} instances · ${backboneLabel} results pending.`;
      return `<g ${markAttributes(tip, split.color)} transform="translate(${x} 0)">
        <rect class="lane" x="-24" y="42" width="48" height="152" rx="8"/>
        <rect class="hit" x="-32" y="36" width="64" height="184" rx="8"/>
        <text class="placeholder" y="122">—</text>
        <text class="axis-name" y="213">${labels[i]}</text>
      </g>`;
    }).join('')}
    <text class="tick" x="288" y="238" text-anchor="middle">Success rates pending</text>`;
}

choices('#cost-axis', costAxes.map(a => a.label), i => {
  activeCostAxis = i;
  drawPareto();
});
choices('#pareto-legend', data.harnesses.map(h =>
  `${markerSvg(h.shape, h.color, 13)}<span>${h.name}</span>`
), i => {
  activeParetoHarness = i;
  drawPareto();
});
$$('#pareto-legend button').forEach((button, i) => {
  button.style.setProperty('--chip-c', data.harnesses[i].color);
  button.onpointerenter = event => {
    if (event.pointerType === 'mouse' && i !== activeParetoHarness) button.click();
  };
});
drawPareto();

// Official Provider Brand Marks (Google Gemini & OpenAI emblems, matching RoboWild style)
let gradientId = 0;
function providerLogo(provider, size = 18) {
  if (provider === 'google') {
    const gid = 'gem-' + ++gradientId;
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true">
      <defs><linearGradient id="${gid}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#EA4335"/><stop offset="25%" stop-color="#FBBC05"/>
        <stop offset="47%" stop-color="#34A853"/><stop offset="68%" stop-color="#4285F4"/>
      </linearGradient></defs>
      <path fill="url(#${gid})" d="M12 2C12.7 7.6 16.4 11.3 22 12C16.4 12.7 12.7 16.4 12 22C11.3 16.4 7.6 12.7 2 12C7.6 11.3 11.3 7.6 12 2Z"/>
    </svg>`;
  }
  // OpenAI emblem path from Simple Icons v13 (CC0), embedded for offline use.
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"/>
  </svg>`;
}
function providerBadge(provider, small = false) {
  return `<span class="provider-badge${small ? ' sm' : ''}">${providerLogo(provider, small ? 15 : 24)}</span>`;
}

const models = Object.entries(data.leaderboard);
const summary = {ood: 'OOD Macro', gap: 'Overfit Gap', drsi: 'Δ<sub>RSI</sub>'};
const fields = {dev: 'Dev', scene: 'Scene', object: 'Object', task: 'Task', instr: 'Instr.', emb: 'Emb.', comp: 'Multi-Axis', ...summary};
const headers = labels => labels.map(label => `<th scope="col">${label}</th>`).join('');
const cells = (row, keys) => keys.map(key => `<td class="score">${row[key] ?? '—'}</td>`).join('');
const harnessById = id => data.harnesses.find(h => h.id === id);
const hLabel = h => `<span class="h-cell">${cicon(harnessIcons[h.id], 15)}${h.name}</span>`;

// Render clickable pinned foundation model cards with brand icons
$('#backbone-cards').innerHTML = models.map(([, m], i) => `
  <button class="model-card" aria-pressed="${i === 0}">
    ${providerBadge(m.provider)}
    <div class="mc-meta"><strong>${m.label}</strong><small>${m.org}</small></div>
    <span class="mc-pill">Pending</span>
  </button>`).join('');
const modelCards = $$('#backbone-cards .model-card');

function showBoard(index) {
  const model = models[index]?.[1];
  let head, body, status, type;
  if (model) {
    modelCards.forEach((c, i) => c.setAttribute('aria-pressed', i === index));
    type = 'main-board';
    status = model.status;
    drawProfileChart(model.label);
    head = `<tr>${headers(['Harness', 'Mechanism', ...Object.values(fields)])}</tr>`;
    body = model.rows.map(row => {
      const h = harnessById(row.id);
      return `<tr><th scope="row">${hLabel(h)}<small class="mobile-mechanism">${h.mech}</small></th><td>${h.mech}</td>${cells(row, Object.keys(fields))}</tr>`;
    });
  } else if (index === models.length) {
    type = 'cost-board';
    status = 'Practice compute, token consumption, API spend (USD), and cost-normalized transfer (SR / $) are pending.';
    head = `<tr>${headers(['Harness', 'Practice Trials', 'Avg. Tool Calls', 'Tokens (K)', 'API Cost ($)', 'Wall-Clock (m)', 'OOD Macro', 'SR / $'])}</tr>`;
    body = data.costRows.map(row => {
      const h = harnessById(row.id);
      return `<tr><th scope="row">${hLabel(h)}</th>${cells(row, ['trials', 'calls', 'tokens', 'costUsd', 'wallMin', 'ood', 'eff'])}</tr>`;
    });
  } else if (index === models.length + 1) {
    type = 'arm-board';
    status = 'Single-arm and bimanual results are pending for all three backbones.';
    head = `<tr><th rowspan="2" scope="col">Harness</th>${models.map(([, m]) =>
      `<th colspan="2" scope="colgroup"><span class="board-tab">${providerBadge(m.provider, true)}${m.label}</span></th>`).join('')}</tr>
      <tr>${headers(models.flatMap(() => ['Single-Arm', 'Bimanual']))}</tr>`;
    const keys = models.flatMap(([key]) => [key + 'S', key + 'D']);
    body = data.armSplitRows.map(row => `<tr><th scope="row">${hLabel(harnessById(row.id))}</th>${cells(row, keys)}</tr>`);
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
  hideTip();
  $('#legend').hidden = false;
}
const markBoard = choices('#boards', [
  ...models.map(([, m]) => `<span class="board-tab">${providerBadge(m.provider, true)}${m.label}</span>`),
  'Cost & Compute Budget', 'Single vs. Bimanual', 'Protocol Ablations'
], showBoard);
modelCards.forEach((c, i) => c.onclick = () => { markBoard(i); showBoard(i); });
showBoard(0);

// Category keys identify diagnostics. No observed shares, curves or bar lengths yet.
function drawResultsAnalysis() {
  const modes = [
    ['Grasp & Contact Failure', 'clay', 'Did the gripper establish and maintain contact?'],
    ['Skill Overfitting', 'plum', 'Did a skill learned in practice fail in a new setting?'],
    ['Perception & Grounding', 'cobalt', 'Did the agent locate the intended object or target?'],
    ['Kinematics & Collision', 'accent', 'Did an unreachable pose or collision stop the rollout?'],
    ['Rule or Instruction Mismatch', 'ink-3', 'Did the agent follow the active rule and instruction?']
  ];
  $('#fail-donut').innerHTML = modes.map(([label, color, desc], i) => {
    const y = 34 + i * 40;
    const step = 2 * Math.PI / modes.length;
    return `<g ${markAttributes(`${desc} · Pending`, `var(--${color})`)}>
      <path class="mode-key" transform="translate(98 114)" d="${sector(68, 82, step*i + .035, step*(i+1) - .035)}"/>
      <rect class="hit" x="198" y="${y - 18}" width="300" height="36" rx="8"/>
      <circle cx="214" cy="${y}" r="5" fill="var(--mark)"/>
      <text x="229" y="${y + 5}">${label}</text>
      <text class="placeholder" x="480" y="${y + 5}">—</text>
    </g>`;
  }).join('') + `<text class="pending-title" x="98" y="112">Pending</text>
    <text class="tick" x="98" y="133" text-anchor="middle">Failure modes</text>`;

  const series = [
    ['Dev Practice', 'accent', 'Practice allows repeated attempts and feedback.'],
    ['OOD Transfer', 'clay', 'Each held-out rollout uses a read-only artifact and receives no test reward.']
  ];
  $('#curve-svg').innerHTML = `
    ${plotGrid()}
    <path class="axis-line" d="M52 42V194H524"/>
    <text class="chart-label" x="52" y="22">Success rate</text>
    <text class="tick" x="288" y="222" text-anchor="middle">Agent tool calls per episode →</text>
    <text class="pending-title" x="288" y="124">Curves pending</text>
    ${series.map(([label, color, desc], i) => `<g ${markAttributes(`${desc} · Results pending`, `var(--${color})`)}>
      <rect class="hit" x="${236+i*144}" y="1" width="144" height="32" rx="7"/>
      <path stroke="var(--mark)" stroke-width="3" d="M${246+i*144} 17h16"/>
      <text x="${269+i*144}" y="22">${label}</text>
    </g>`).join('')}`;

  function drawBarScaffold(selector, rows) {
    $(selector).innerHTML = `
      <text x="12" y="18" class="tick">DIAGNOSTIC</text>
      <text x="486" y="18" class="tick" text-anchor="end">PENDING</text>
      ${rows.map(([label, color, desc], i) => {
        const y = 50 + i * 50;
        return `<g ${markAttributes(`${desc} · Pending`, `var(--${color})`)}>
          <rect class="hit" x="1" y="${y - 22}" width="498" height="44" rx="8"/>
          <circle cx="17" cy="${y}" r="5" fill="var(--mark)"/>
          <text x="32" y="${y + 5}">${label}</text>
          <rect class="empty-track" x="242" y="${y - 6}" width="204" height="12" rx="6"/>
          <text class="placeholder" x="478" y="${y + 5}">—</text>
        </g>`;
      }).join('')}`;
  }
  drawBarScaffold('#recovery-bars', [
    ['Frozen Skill Reuse', 'accent', 'Can the agent reuse a skill without editing it?'],
    ['Cross-Arm Transfer', 'cobalt', 'Does the learned behavior work on a different arm?'],
    ['Rule-Shift Recovery', 'clay', 'Can the agent adapt its behavior to a changed task rule?']
  ]);
  drawBarScaffold('#safety-bars', [
    ['Unrelated Objects Moved', 'clay', 'Did the robot disturb objects outside the task?'],
    ['Contact or Collision Stops', 'cobalt', 'Did unintended contact interrupt the rollout?'],
    ['Dropped or Spilled Items', 'plum', 'Did the robot lose an item or spill the payload?']
  ]);
}
drawResultsAnalysis();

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
