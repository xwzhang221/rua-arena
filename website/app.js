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

// Keep focus on the selected button when the adjacent panel changes.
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
    if ($(link.hash).getBoundingClientRect().top <= 115) current = link;
  }
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 3) current = links.at(-1);
  if (!current.hasAttribute('aria-current')) {
    links.forEach(link => link.removeAttribute('aria-current'));
    current.setAttribute('aria-current', 'location');
  }
}
window.addEventListener('scroll', trackSection, {passive: true});
window.addEventListener('load', trackSection);

const modal = $('#lightbox');
const preview = $('#preview');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const players = new Map();

function syncVideo(video) {
  const player = players.get(video);
  if (!player) return;
  if (!player.visible || !player.enabled || document.hidden || modal.open) video.pause();
  else video.play().catch(() => player.update());
}
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    const player = players.get(entry.target);
    if (player) {
      player.visible = entry.isIntersecting;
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
modal.onclick = e => {
  if (e.target === modal) modal.close();
};
modal.onclose = () => {
  release(preview);
  preview.replaceChildren();
  syncAll();
};

const reel = data.heroReel;
choices('#reel', ['Toolbox', 'Unstack', 'Tray', 'Breadbox', 'Stack', 'Pour'].map((label, i) =>
  `<span>${String(i + 1).padStart(2,'0')}</span>${label}`), showReel);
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

const figures = [...data.paperFigures].sort((a, b) => a.id.localeCompare(b.id));
function showFigure(i) {
  const fig = figures[i];
  const caption = fig.id === 'fig5'
    ? 'Verified layouts across seven evaluation splits and four robot platforms, alongside a selection of indoor environments.'
    : fig.caption;
  $('#figure').innerHTML = `<button aria-label="Enlarge ${fig.label}"><img src="${fig.src}" alt="${fig.label}" loading="lazy"></button>
    <figcaption><b>Fig ${i + 1}</b><span>${caption}</span></figcaption>`;
  const open = () => showMedia(fig.label, caption, fig.src);
  $('#figure button').onclick = open;
  $('#figure figcaption').append(control('zoom', 'Enlarge figure', open));
}
choices('#fig-tabs', ['Teaser', 'Shifts', '30-Task Wheel', 'Protocol', 'Stats & Rooms'].map((name, i) =>
  `<span>Fig ${i + 1}</span> ${name}`), showFigure);
showFigure(0);

const hues = ['#1E56A0', '#0E5A4C', '#B45309', '#5B4B8A', '#2B7A78', '#A83B40'];
const axes = data.shiftAxes.slice(1);
const factors = ['scene', 'object', 'task', 'instr', 'emb'];
const symbols = ['scene', 'object', 'task', 'instr', 'robot', 'layers'];
let taskIndex = 0;
let axisIndex = 0;

function renderStage(isDev) {
  const demo = data.shiftDemos[taskIndex];
  const axis = isDev ? data.shiftAxes[0] : axes[axisIndex];
  const name = axis.id;
  const title = isDev ? 'Dev Baseline' : name === 'Compositional' ? 'Compositional 5-in-1' : name + ' Shift';
  const src = demo.videos[name];
  const img = demo.images[name];
  const frame = $(isDev ? '#baseline' : '#shift');
  release(frame);
  frame.style.setProperty('--tone', isDev ? 'var(--accent)' : hues[axisIndex]);
  frame.innerHTML = `<div class="stage-bar"><strong>${icon(isDev ? 'lock' : symbols[axisIndex])}${title}</strong> · ${axis.layouts} layouts</div>
    <div class="stage-media"></div><figcaption><span>${isDev ? 'Fixed Reference' : 'Active OOD Shift'}</span>
    <div class="tools"></div></figcaption>`;
  const host = frame.querySelector('.stage-media');
  const tools = frame.querySelector('.tools');
  const label = demo.label + ' · ' + title;
  function showStill(still) {
    if (!still) {
      player(host, tools, src, img, label, time => showMedia(label, demo.notes[name], img, src, time));
    } else {
      release(host);
      const open = () => showMedia(label, demo.notes[name], img);
      host.innerHTML = `<button aria-label="Enlarge ${label}"><img alt="${label}" src="${img}"></button>`;
      host.firstChild.onclick = open;
      tools.replaceChildren(control('zoom', 'Enlarge still', open));
    }
    if (src) {
      const toggle = document.createElement('button');
      toggle.className = 'btn';
      toggle.textContent = still ? 'Video' : '1280p Still';
      toggle.onclick = () => showStill(!still);
      tools.prepend(toggle);
    } else tools.insertAdjacentHTML('afterbegin', '<span>1280p Still</span>');
  }
  showStill(!src);
}
function updateShift() {
  renderStage(false);
  const axis = axes[axisIndex];
  $('.diff').style.setProperty('--tone', hues[axisIndex]);
  $('#factors').innerHTML = factors.map((key,i) => {
    const shifted = axis.changed.includes(key);
    return `<div class="${shifted ? 'shifted' : ''}"><strong>${icon(symbols[i])}${i === 2 ? 'Task Rule' : axes[i].id}</strong>
      <span>${icon(shifted ? 'sliders' : 'lock')}${shifted ? 'SHIFTED' : 'LOCKED'}</span></div>`;
  }).join('');
  $('#change').textContent = data.shiftDemos[taskIndex].notes[axis.id];
}
choices('#bench-tasks', data.shiftDemos.map(task => task.label), i => {
  taskIndex = i;
  renderStage(true);
  updateShift();
});
choices('#axes', axes.map((axis,i) => `<i style="--tone:${hues[i]}">${icon(symbols[i])}</i>${axis.id}`), i => {
  axisIndex = i;
  updateShift();
});
renderStage(true);
updateShift();


// Gallery views retain their filters when switching between modes.
const demos = data.showcaseDemos;
const roomNames = [...new Set(demos.map(d => d.room))];
const groups = [null, 'single', 'dual'];
let arm = 0;
let room = 0;
let filtered = demos;
let active = 0;
let page = 0;
const pageSize = 6;

function tag(dev) {
  return `<span class="tag ${dev ? '' : 'ood'}">${dev ? 'Dev' : 'OOD'}</span>`;
}
function thumbnails(selector, list, body, open) {
  const container = $(selector);
  container.innerHTML = list.map(item => `<button class="card">
    <img loading="lazy" src="${item.img || item.poster}" alt="">
    <span class="details">${body(item)}</span></button>`).join('');
  [...container.children].forEach((button,i) => button.onclick = () => open(list[i]));
}
function showPages() {
  const count = filtered.length;
  $('#demo-count').textContent = `${count} ${count === 1 ? 'rollout' : 'rollouts'}`;
  const start = page * pageSize;
  const items = filtered.slice(start, start + pageSize);
  const pages = $('#pages');
  pages.hidden = count <= pageSize;
  const turn = step => {
    page += step;
    showPages();
  };
  const prev = control('prev', 'Previous page', () => turn(-1));
  const next = control('next', 'Next page', () => turn(1));
  prev.disabled = !page;
  next.disabled = start + pageSize >= count;
  pages.replaceChildren(prev, `${start+1}–${start+items.length} / ${count}`, next);
  thumbnails('#demos', items, d =>
    `<strong><b>${d.code}</b>${d.title}</strong><span>${d.arm} · ${d.room}</span>`, d => {
      spotlight(filtered.indexOf(d));
      if ($('#spotlight').getBoundingClientRect().top < 65) $('#spotlight').scrollIntoView({block:'start'});
    });
  [...$('#demos').children].forEach((button,i) => button.setAttribute('aria-pressed', start+i === active));
}
function spotlight(index) {
  const panel = $('#spotlight');
  release(panel);
  active = (index + filtered.length) % filtered.length;
  page = Math.floor(active / pageSize);
  const d = filtered[active];
  panel.innerHTML = `<div id="spot-player"></div><div class="spot-info">
    <b>${d.code} · ${d.armGroup === 'dual' ? 'Bimanual' : 'Single-Arm'}</b><h3>${d.title}</h3>
    <dl><dt>Arm</dt><dd>${d.arm}</dd><dt>Room</dt><dd>${d.room}</dd><dt>Domain</dt><dd>${d.domain}</dd></dl>
    <p>${d.desc}</p><div class="tools"></div></div>`;
  const tools = panel.querySelector('.tools');
  player($('#spot-player'), tools, d.video, d.poster, d.title, time => showMedia(d.title, d.desc, d.poster, d.video, time));
  if (filtered.length > 1) {
    tools.prepend(control('prev', 'Previous rollout', () => spotlight(active-1)),
      `${active+1} / ${filtered.length}`, control('next', 'Next rollout', () => spotlight(active+1)));
  }
  showPages();
}
function matchArm(d) {
  return !arm || d.armGroup === groups[arm];
}
function filterDemos() {
  const allowed = name => demos.some(d => matchArm(d) && d.room === name);
  if (room && !allowed(roomNames[room-1])) {
    room = 0;
    markRoom(0);
  }
  [...$('#demo-rooms').children].forEach((button,i) => button.disabled = !!i && !allowed(roomNames[i-1]));
  filtered = demos.filter(d => matchArm(d) && (!room || d.room === roomNames[room-1]));
  spotlight(0);
}
choices('#demo-arms', ['All 18','Single-Arm','Bimanual'], i => { arm = i; filterDemos(); });
const markRoom = choices('#demo-rooms', ['All Rooms', ...roomNames], i => { room = i; filterDemos(); });
filterDemos();

function showRooms() {
  thumbnails('#rooms', data.rooms, r =>
    `<strong>${r.name}${tag(r.role.startsWith('Development'))}</strong><span>${r.table}</span><span>${r.desc}</span>`,
    r => showMedia(r.name, r.desc, r.img));
}
function showTasks(i) {
  const items = data.tasks.filter(t => !i || t.arm === groups[i]);
  thumbnails('#tasks', items, t => `<strong><b>${t.code}</b>${t.name}</strong>
    <span>${t.layouts} layouts ${t.video ? `<span class="tag">${icon('play')}Video</span>` : ''}</span>`,
    t => showMedia(`${t.code} · ${t.name}`, `${t.domain} · ${t.layouts} layouts. ${t.desc}`, t.img, t.video));
}
choices('#task-arms', ['All 30','Single-Arm 15','Bimanual 15'], showTasks);
choices('#modes', [`${icon('camera')}Curated Rollouts (18)`, `${icon('scene')}Indoor Rooms (8)`, `${icon('grid')}All 30 Tasks (539 Layouts)`], i => {
  ['#rollouts','#rooms','#catalog'].forEach((id,j) => $(id).hidden = i !== j);
  if (i === 1 && !$('#rooms').children.length) showRooms();
  if (i === 2 && !$('#tasks').children.length) showTasks(0);
});

let harnessIndex = 0;
let transfer = false;
function inspect() {
  const h = data.harnesses[harnessIndex];
  $('#practice').setAttribute('aria-pressed', !transfer);
  $('#transfer').setAttribute('aria-pressed', transfer);
  const stage = $('#active-stage');
  stage.classList.toggle('ood', transfer);
  stage.textContent = transfer ? 'Stage 2 · Transfer' : 'Stage 1 · Practice';
  $('#behavior').innerHTML = `<div><dt>Mechanism</dt><dd>${h.mech}</dd></div>
    <div><dt>Artifact</dt><dd>${h.artifact}</dd></div>
    <div><dt>${transfer ? 'Transfer' : 'Practice'} behavior</dt><dd>${transfer ? h.transferBehavior : h.practiceBehavior}</dd></div>`;
}
$('#practice').onclick = () => { transfer = false; inspect(); };
$('#transfer').onclick = () => { transfer = true; inspect(); };
choices('#harnesses', data.harnesses.map(h => h.name), i => { harnessIndex = i; inspect(); });
inspect();

const multi = data.multiviewVideo;
player($('#multi'), $('#multi-tools'), multi.src, multi.poster, multi.title,
  time => showMedia(multi.title, multi.caption, multi.poster, multi.src, time));
$('#multi-desc').textContent = multi.caption;
$('#arms').innerHTML = data.embodiments.map(robot => `<article class="card">
  <img loading="lazy" src="${robot.img}" alt="${robot.name}">
  <div><strong>${robot.name}</strong><span>${robot.dof}</span>
  <div>${tag(robot.role.startsWith('Dev'))} ${robot.layouts} layouts</div></div></article>`).join('');

function chart(w, h, title, body) {
  return `<svg class="plot" viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}">${body}</svg>`;
}
const {splits,domains} = data.stats;
const splitLabel = splits.map(s => `${s.label} ${s.single} single-arm and ${s.dual} bimanual`).join(', ');
$('#splits').innerHTML = `<div class="key"><span>Single-Arm</span><span>Bimanual</span></div>` +
  chart(420,245,splitLabel, [0,20,40,60,80].map(n =>
    `<path d="M0 ${215-2.2*n}h420" stroke="var(--line)" stroke-dasharray="${n ? '4 4' : 'none'}"/>`).join('') +
    splits.map((s,i) => {
      const total = s.single + s.dual;
      const top = 215 - 2.2 * total;
      return `<g transform="translate(${i*60+30},0)" text-anchor="middle">
        <title>${s.label} · ${s.single} single-arm, ${s.dual} bimanual</title>
        <rect x="-17" width="34" y="${top}" height="${total*2.2}" fill="var(--accent)" rx="3"/>
        <rect x="-17" width="34" y="${top}" height="${s.dual*2.2}" fill="var(--cobalt)" rx="2"/>
        <text y="${top-10}">${total}</text><text y="238">${s.label}</text></g>`;
    }).join(''));
$('#domains').innerHTML = chart(300,260,domains.map(d => `${d.name} ${d.count}`).join(', '),
  domains.map((d,i) => `<g transform="translate(0,${i*44})">
    <text y="15" class="domain">${d.name}</text><text x="299" y="15" text-anchor="end">${d.count}</text>
    <rect y="24" width="300" height="8" rx="3" fill="var(--surface-alt)"/>
    <rect y="24" width="${d.count*50}" height="8" rx="3" fill="${hues[(i+1)%6]}"/></g>`).join(''));
const hardware = [0,2,1,3].map(i => data.embodiments[i]);
const totalLayouts = hardware.reduce((n,r) => n+r.layouts,0);
const episodes = data.tasks.length * splits.length * data.harnesses.length;
let offset = 0;
$('#contract').innerHTML = chart(totalLayouts,22,'Layouts by robot platform',hardware.map((r,i) => {
  const bar = `<rect x="${offset}" width="${r.layouts}" height="22" fill="${hues[i]}"><title>${r.name} · ${r.layouts}</title></rect>`;
  offset += r.layouts;
  return bar;
}).join('')) + `<dl>${hardware.map((r,i) =>
  `<div><dt><i style="background:${hues[i]}"></i>${r.name}</dt><dd>${r.layouts}</dd></div>`).join('')}
  <div><dt>Indoor rooms</dt><dd>${data.rooms.length}</dd></div><div><dt>RGB views</dt><dd>2–3</dd></div>
  <div><dt>Episodes / backbone</dt><dd>${episodes.toLocaleString('en-US')}</dd></div></dl>`;

$('#comparisons').innerHTML = data.comparisonRows.map(r => `<tr class="${r.ours ? 'ours' : ''}">
  <th scope="row"><a href="${r.url}">${r.name}${r.ours ? '' : icon('out')}</a><small>${r.venue}</small></th>
  ${r.checks.map(c => `<td class="${c ? 'yes' : 'no'}" aria-label="${c ? 'Yes' : 'No'}">${c ? '✓' : '✗'}</td>`).join('')}</tr>`).join('');

const models = Object.entries(data.leaderboard);
const summary = {ood:'OOD Macro', gap:'Overfit Gap', drsi:'Δ<sub>RSI</sub>'};
const fields = {dev:'Dev', scene:'Scene', object:'Object', task:'Task', instr:'Instr.', emb:'Emb.', comp:'Comp.', ...summary};
const headers = labels => labels.map(label => `<th scope="col">${label}</th>`).join('');
const cells = (row, keys) => keys.map(key => `<td class="score">${row[key] ?? '—'}</td>`).join('');
const harness = id => data.harnesses.find(h => h.id === id);
function showBoard(index) {
  const model = models[index]?.[1];
  let head, body, status, type;
  if (model) {
    type = 'main-board';
    status = model.status;
    head = `<tr>${headers(['Harness','Mechanism',...Object.values(fields)])}</tr>`;
    body = model.rows.map(row => {
      const h = harness(row.id);
      return `<tr><th scope="row">${h.name}</th><td>${h.mech}</td>${cells(row,Object.keys(fields))}</tr>`;
    });
  } else if (index === models.length) {
    type = 'arm-board';
    status = 'Single-arm and bimanual results are pending for all three backbones.';
    head = `<tr><th rowspan="2" scope="col">Harness</th>${models.map(([,m]) =>
      `<th colspan="2" scope="colgroup">${m.label}</th>`).join('')}</tr>
      <tr>${headers(models.flatMap(() => ['Single-Arm','Bimanual']))}</tr>`;
    const keys = models.flatMap(([key]) => [key+'S',key+'D']);
    body = data.armSplitRows.map(row => `<tr><th scope="row">${harness(row.id).name}</th>${cells(row,keys)}</tr>`);
  } else {
    type = 'ablations';
    status = 'Results for the standard protocol and three ablations are pending.';
    head = `<tr>${headers(['Evaluation setting','Dev',...Object.values(summary)])}</tr>`;
    body = data.ablationRows.map(row =>
      `<tr><th scope="row">${row.setting}</th>${cells(row,['dev',...Object.keys(summary)])}</tr>`);
  }
  $('#status').textContent = status;
  $('#scores').innerHTML = `<table class="${type}"><thead>${head}</thead><tbody>${body.join('')}</tbody></table>`;
  $('#scores').scrollLeft = 0;
  $('#legend').hidden = type === 'arm-board';
}
choices('#boards', [...models.map(([,m]) => m.label),'Single vs. Bimanual','Protocol Ablations'], showBoard);
showBoard(0);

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
