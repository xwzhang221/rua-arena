(() => {
  'use strict';

  const data = window.RUA_DATA;
  const $ = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const number = n => String(n).padStart(2, '0');
  const paths = {
    arm: '<circle cx="6" cy="15" r="3"/><circle cx="11" cy="5" r="3"/><path d="m4 12.8 4.2-9M9 16l4.8-9.8M14 4l5 4-2 3-5-3M18 10l2 2m-3 3 1-3 3-1M3 21h11l-3-4H8"/>',
    paper: '<path d="M14 2H5v20h14V7zM14 2v6h5M9 12h6m-6 4h6"/>',
    github: '<path d="M9 22v-3c-3.2 1-4.2-.6-5-2.2-.3-.6-.8-1-1.4-1.2M15 22v-3.7c0-1.4-.5-2.2-1-2.6 3.7-.4 7-1.7 7-7 0-1.4-.5-2.5-1.4-3.4.3-1 .3-2.4-.2-3.5-1.4 0-2.8.7-4 1.5a14 14 0 0 0-6.8 0C7.4 2.5 6 1.8 4.6 1.8c-.5 1.1-.5 2.5-.2 3.5C3.5 6.2 3 7.3 3 8.7c0 5.3 3.3 6.6 7 7-.6.5-1 1.4-1 2.6v1"/>',
    out: '<path d="M5 19 19 5M6 5h13v13"/>',
    menu: '<path d="M3 8h18M3 16h18"/>',
    close: '<path d="m5 5 14 14M5 19 19 5"/>',
    check: '<path d="m4 12 5 5L20 6"/>',
    up: '<path d="M12 21V3m-8 8 8-8 8 8"/>',
    down: '<path d="m5 9 7 7 7-7"/>',
    grid: '<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>',
    bars: '<path d="M3 21h18M5 17v-6h3v6m3 0V3h3v14m3 0V8h3v9"/>',
    quote: '<path d="M10 5C5 6 3 10 3 15v3h7v-7H6q0-2 4-3zM21 5c-5 1-7 5-7 10v3h7v-7h-4q0-2 4-3z"/>',
    expand: '<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',
    zoom: '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6m-3-3v6"/>',
    play: '<path d="M6 4v16l13-8z"/>',
    pause: '<path d="M8 5v14m8-14v14"/>',
    copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V3H3v12h2"/>'
  };
  function icon(name) {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"
      stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
  }
  all('[data-icon]').forEach(el => { el.innerHTML = icon(el.dataset.icon); });

  // Keep focus on the selected control when its associated panel changes.
  function choices(selector, labels, onSelect) {
    const container = $(selector);
    container.innerHTML = labels.map(label => `<button>${label}</button>`).join('');
    const buttons = [...container.children];
    buttons.forEach((button, i) => button.onclick = () => onSelect(i));
    return index => buttons.forEach((button, i) => button.setAttribute('aria-pressed', i === index));
  }

  const menu = $('#menu');
  const navigation = $('#navigation');
  function setMenu(open) {
    navigation.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', open);
    menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.innerHTML = icon(open ? 'close' : 'menu');
    if (open) navigation.querySelector('a').focus({ preventScroll: true });
  }
  menu.onclick = () => setMenu(!navigation.classList.contains('open'));
  document.addEventListener('click', event => {
    if (navigation.classList.contains('open') && !event.composedPath().includes(menu)) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navigation.classList.contains('open')) {
      setMenu(false);
      menu.focus();
    }
  });
  const links = all('#navigation a');
  let currentLink;
  function trackSection() {
    const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    const current = bottom ? links.at(-1) : links.findLast(a => $(a.hash).getBoundingClientRect().top <= 155);
    if (currentLink === current) return;
    currentLink?.removeAttribute('aria-current');
    current?.setAttribute('aria-current', 'location');
    currentLink = current;
  }
  window.addEventListener('scroll', trackSection, { passive: true });
  window.addEventListener('resize', trackSection);
  trackSection();

  // Visibility and the visitor's pause choice are independent.
  const dialog = $('#lightbox');
  const players = new Map();
  function playback(video) {
    const state = players.get(video);
    if (!state) return;
    const enabled = state.visible && !document.hidden && !state.paused && dialog.open === dialog.contains(video);
    if (!enabled) {
      video.pause();
      return;
    }
    video.play().catch(error => {
      if (!players.has(video) || error.name === 'AbortError') return;
      state.paused = true;
      updateControl(state);
    });
  }
  function updateControl({ button, paused }) {
    if (button) button.innerHTML = paused ? icon('play') + 'Play' : icon('pause') + 'Pause';
  }
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const state = players.get(entry.target);
      if (!state) continue;
      state.visible = entry.isIntersecting;
      playback(entry.target);
    }
  });
  const syncPlayers = () => players.forEach((_, video) => playback(video));
  document.addEventListener('visibilitychange', syncPlayers);

  function clearMedia(container) {
    const video = container.querySelector('video');
    if (video) {
      observer.unobserve(video);
      players.delete(video);
      video.pause();
    }
    container.replaceChildren();
  }

  function media(id, { video: src, poster, title }, start = 0) {
    const container = $('#' + id);
    const button = $(`[data-play="${id}"]`);
    clearMedia(container);
    if (button) button.hidden = !src;
    if (!src) {
      const img = new Image();
      img.alt = title;
      img.src = poster;
      container.append(img);
      return img;
    }
    const video = document.createElement('video');
    video.setAttribute('aria-label', title);
    video.defaultMuted = video.muted = video.loop = video.playsInline = true;
    video.autoplay = id === 'hero-media' || id === 'preview';
    video.preload = video.autoplay ? 'auto' : 'none';
    video.controls = id === 'preview';
    video.poster = poster;
    video.src = src;
    if (start) video.currentTime = start;
    const state = { button, paused: false, visible: false };
    players.set(video, state);
    if (button) {
      updateControl(state);
      button.onclick = () => {
        state.paused = !state.paused;
        updateControl(state);
        playback(video);
      };
    }
    video.onerror = () => {
      if (players.has(video)) media(id, { poster, title });
    };
    container.append(video);
    observer.observe(video);
    return video;
  }

  const preview = $('#preview');
  const zoom = $('#preview-zoom');
  function setZoom(enlarge) {
    preview.classList.toggle('magnified', enlarge);
    zoom.innerHTML = enlarge ? 'Fit image' : icon('zoom') + 'Zoom';
    preview.scrollTop = preview.scrollLeft = 0;
  }
  zoom.onclick = () => setZoom(!preview.classList.contains('magnified'));
  preview.onclick = event => {
    if (event.target.tagName === 'IMG') zoom.click();
  };
  function openPreview(item, start) {
    $('#preview-title').textContent = item.title;
    $('#preview-desc').textContent = item.desc;
    zoom.hidden = !!item.video;
    setZoom(false);
    media('preview', item, start);
    dialog.showModal();
    syncPlayers();
  }
  dialog.onclose = () => {
    clearMedia(preview);
    syncPlayers();
  };
  $('#close').onclick = () => dialog.close();
  dialog.onclick = event => {
    if (event.target === dialog) dialog.close();
  };

  function description(demo) {
    return `<h3><span class="code">${demo.code.split(' · ')[0]}</span>${demo.title}</h3>
      <div class="metadata">${demo.arm} · ${demo.room} · ${demo.domain}</div>
      <p>${demo.caption || demo.desc}</p>`;
  }

  // Advance at the actual loop boundary, so buffering and pausing never skip a demo.
  const reel = data.heroReel;
  const shortTitles = ['Toolbox Hold (5-in-1)', 'Unstack & Uncover', 'Bimanual Tray Carry',
    'Breadbox Storage', 'Dish & Mug Stack', 'Pitcher Pour'];
  const selectHero = choices('#thumbnails', reel.map((item, i) =>
    `<img src="${item.poster}" alt=""><span>${shortTitles[i]}</span>`), showHero);
  function showHero(i) {
    selectHero(i);
    const item = reel[i];
    const strip = $('#thumbnails');
    const thumb = strip.children[i];
    strip.scrollLeft = thumb.offsetLeft - (strip.clientWidth - thumb.offsetWidth) / 2;
    $('#hero-info').innerHTML = description(item);
    const video = media('hero-media', item);
    let last = 0;
    thumb.style.setProperty('--progress', 0);
    video.ontimeupdate = () => {
      if (!video.isConnected || !video.duration) return;
      if (last > video.currentTime + video.duration / 2) {
        showHero((i + 1) % reel.length);
        return;
      }
      last = video.currentTime;
      thumb.style.setProperty('--progress', last / video.duration);
    };
  }
  showHero(0);

  const figures = [...data.paperFigures].sort((a, b) => a.id.localeCompare(b.id));
  const selectFigure = choices('#fig-tabs', figures.map(f => f.label.split(' · ')[0]), showFigure);
  function showFigure(i) {
    selectFigure(i);
    const figure = figures[i];
    const image = $('#figure-image');
    image.src = figure.src;
    image.alt = figure.label;
    $('#figure-caption').innerHTML = `<h3>${figure.label}</h3><p>${figure.caption}</p>`;
    $('#figure-open').onclick = $('#figure-zoom').onclick = () =>
      openPreview({ title: figure.label, poster: figure.src, desc: figure.caption });
  }
  showFigure(0);

  const arms = ['', 'single', 'dual'];
  const demos = data.showcaseDemos;
  let arm = 0;
  let room = null;
  let scene;
  const selectArm = choices('#arm-filter', [`All Demos (${demos.length})`, 'Single-Arm', 'Bimanual'], i => {
    arm = i;
    filterScenes();
  });
  const selectRoom = choices('#rooms', data.rooms.map(r =>
    `<img loading="lazy" src="${r.img}" alt=""><span>${r.name}</span>`), i => {
    room = room === data.rooms[i] ? null : data.rooms[i];
    if (room && !demos.some(d => d.roomId === room.id && d.armGroup === arms[arm])) arm = 0;
    filterScenes();
    $('#filters').scrollIntoView({ block: 'start' });
  });
  const reset = $('#room-filter');
  reset.onclick = () => {
    room = null;
    filterScenes();
  };
  function showScene(item) {
    scene = item;
    media('scene-media', item);
    $('#scene-info').innerHTML = item.video ? description(item) :
      `<h3>${item.title}</h3><div class="metadata">${room.role}</div><p>${item.desc}</p>`;
    $('#scene-expand').onclick = () => openPreview(item, $('#scene-media video')?.currentTime);
  }
  function filterScenes() {
    selectArm(arm);
    selectRoom(data.rooms.indexOf(room));
    reset.disabled = !room;
    reset.classList.toggle('active', !!room);
    reset.innerHTML = room ? room.name + icon('close') : 'All Rooms';
    reset.setAttribute('aria-label', room ? `Clear room filter, ${room.name}` : 'All Rooms');
    const matches = demos.filter(d => (!arm || d.armGroup === arms[arm]) && (!room || room.id === d.roomId));
    const list = $('#playlist');
    list.scrollTop = 0;
    if (!matches.length) {
      showScene({ title: room.name, desc: room.desc, poster: room.img });
      list.innerHTML = `<div class="empty"><h3>${room.table}</h3>
        <p>No ${arm ? ['','single-arm ', 'bimanual '][arm] : ''}video is available for this room.</p>
        <button class="control">Show all demos</button></div>`;
      list.querySelector('button').onclick = () => { arm = 0; reset.click(); };
      return;
    }
    const select = choices('#playlist', matches.map((item, i) =>
      `<span class="code">${number(i + 1)}</span><span>${item.title}<small>${item.arm} · ${item.room}</small></span>`),
    i => {
      select(i);
      showScene(matches[i]);
      if ($('#scene-media').getBoundingClientRect().top < 0) {
        $('#scene-media').scrollIntoView({ block: 'start' });
      }
    });
    const index = Math.max(0, matches.indexOf(scene));
    select(index);
    showScene(matches[index]);
    list.scrollTop = list.children[index].offsetTop;
  }
  filterScenes();

  const selectTasks = choices('#task-filter', ['All 30', 'Single-Arm (15)', 'Bimanual (15)'], showTasks);
  function showTasks(i) {
    selectTasks(i);
    const tasks = data.tasks.filter(t => !i || t.arm === arms[i]);
    $('#tasks').innerHTML = tasks.map(t => `<button class="task">
      <img loading="lazy" src="${t.img}" alt=""><span><span class="code">${t.code}</span>${t.name}</span>
      <small>${t.layouts} layouts ${t.video ? '<span class="live">Video</span>' : ''}</small>
    </button>`).join('');
    all('.task').forEach((button, index) => {
      const task = tasks[index];
      button.onclick = () => openPreview({
        title: `${task.code} · ${task.name}`, video: task.video, poster: task.img,
        desc: `${task.domain} · ${task.layouts} layouts. ${task.desc}`
      });
    });
  }
  showTasks(0);

  let taskIndex = 0;
  let axisIndex = 0;
  const factorLabels = { scene: 'Scene', object: 'Object', task: 'Task Rule', instr: 'Instruction', emb: 'Embodiment' };
  const selectShift = choices('#shift-tasks', data.shiftDemos.map(d => d.label), i => {
    taskIndex = i;
    showShift();
  });
  const selectAxis = choices('#axes', data.shiftAxes.map(a =>
    `<i style="background:${a.color}"></i><span class="code">${a.index}</span>${a.badge}`), i => {
    axisIndex = i;
    showShift();
  });
  const selectFormat = choices('#formats', ['Live Video', '1280p Still'], showFormat);
  function showFormat(i) {
    const demo = data.shiftDemos[taskIndex];
    const axis = data.shiftAxes[axisIndex].id;
    selectFormat(i);
    media('shift-media', { title: `${demo.label} · ${axis}`, poster: demo.images[axis], video: !i && demo.videos[axis] });
  }
  function showShift() {
    const demo = data.shiftDemos[taskIndex];
    const axis = data.shiftAxes[axisIndex];
    selectShift(taskIndex);
    selectAxis(axisIndex);
    const hasVideo = !!demo.videos[axis.id];
    $('#formats button').disabled = !hasVideo;
    showFormat(hasVideo ? 0 : 1);
    $('#matrix').style.setProperty('--axis', axis.color);
    const factors = Object.entries(factorLabels).map(([key, label]) => {
      const shifted = axis.changed.includes(key);
      return `<div><dt>${label}</dt><dd class="${shifted ? 'shifted' : ''}">${shifted ? 'Shifted' : 'Locked'}</dd></div>`;
    });
    $('#matrix').innerHTML = `<h3>Controlled Factor Matrix</h3>
      <p class="metadata">${axis.layouts} verified layouts · ${demo.armPair}</p>
      <dl>${factors.join('')}</dl><strong>${axis.title}</strong><p>${demo.notes[axis.id]}</p>`;
  }
  showShift();

  // Use the published aggregate series for charts and each task's own count for its card.
  const { domains, splits } = data.stats;
  const platforms = data.embodiments;
  const taskCount = domains.reduce((sum, d) => sum + d.count, 0);
  const layouts = splits.reduce((sum, d) => sum + d.single + d.dual, 0);
  const episodes = taskCount * splits.length * data.harnesses.length;
  function chart(id, label, body) {
    $(id).innerHTML = `<svg viewBox="0 0 490 262" role="img" aria-label="${label}">${body}</svg>`;
  }
  const text = (x, y, label, anchor = 'start', type = '') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" class="${type}">${label}</text>`;
  const rect = (x, y, width, height, color = 'var(--surface-alt)') =>
    `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${color}"/>`;
  const maxCount = Math.max(...domains.map(d => d.count));
  chart('#domains', domains.map(d => d.name + ' ' + d.count).join(', '),
    domains.map((d, i) => {
      const y = i * 38 + 11;
      return text(0, y + 13, d.name) + rect(185, y, 260, 15) +
        rect(185, y, 260 * d.count / maxCount, 15, d.color) + text(485, y + 13, d.count, 'end', 'num');
    }).join('') + rect(0, 229, 490, 1, 'var(--line)') + text(0, 254, 'Total tasks') + text(485, 254, taskCount, 'end', 'num'));

  const blue = '#2B6395';
  const teal = '#3E917A';
  chart('#splits', splits.map(s => `${s.label} ${s.single} single-arm, ${s.dual} bimanual`).join('. '),
    [0, 20, 40, 60, 80].map(tick => rect(32, 202 - 2 * tick, 458, 1, 'var(--line)') +
      text(24, 206 - 2 * tick, tick, 'end', 'tick')).join('') +
    splits.map((s, i) => {
      const x = 65 + 65 * i;
      const total = s.single + s.dual;
      const y = 202 - total * 2;
      return `<g><title>${s.label} · ${s.single} single-arm, ${s.dual} bimanual</title>` +
        rect(x - 19, y, 38, 2 * s.dual, teal) + rect(x - 19, 202 - 2 * s.single, 38, 2 * s.single, blue) +
        text(x, y - 9, total, 'middle', 'num') + text(x, 222, s.label, 'middle') + '</g>';
    }).join('') + rect(151, 243, 11, 11, blue) + text(170, 254, 'Single-Arm') +
    rect(273, 243, 11, 11, teal) + text(292, 254, 'Bimanual'));

  let offset = 0;
  chart('#robots', platforms.map(p => p.name + ' ' + p.layouts).join(', '),
    [0, 2, 1, 3].map((index, i) => {
      const p = platforms[index];
      const y = 45 + i * 58;
      const arc = `<circle cx="108" cy="131" r="89" pathLength="${layouts}" transform="rotate(-90 108 131)"
        fill="none" stroke="${p.color}" stroke-width="25" stroke-dasharray="${p.layouts - 2} ${layouts}" stroke-dashoffset="-${offset}"/>`;
      offset += p.layouts;
      return arc + rect(231, y - 11, 10, 10, p.color) + text(251, y, p.name) +
        text(251, y + 19, p.role, 'start', 'muted') + text(489, y, p.layouts, 'end', 'num');
    }).join('') + text(108, 135, layouts, 'middle', 'total') + text(108, 159, 'layouts', 'middle', 'muted'));

  const metrics = [[taskCount, 'Manipulation tasks'], [layouts, 'OpenUSD layouts'], [data.rooms.length, 'Indoor rooms'],
    ['2–3', 'RGB views'], [episodes.toLocaleString('en-US'), 'Isolated episodes per backbone']];
  chart('#metrics', metrics.map(m => m.join(' ')).join(', '),
    rect(245, 0, 1, 172, 'var(--line)') + rect(0, 86, 490, 1, 'var(--line)') + rect(0, 172, 490, 1, 'var(--line)') +
    metrics.map(([value, label], i) => {
      const x = i === 4 ? 245 : 122 + i % 2 * 245;
      const y = 44 + Math.floor(i / 2) * 86;
      return text(x, y, value, 'middle', 'total') + text(x, y + 24, label, 'middle', 'muted');
    }).join(''));

  media('stream', { ...data.multiviewVideo, video: data.multiviewVideo.src });
  let stage = 0;
  // Start with a memory-based harness so practice and transfer are both visible.
  let harness = 1;
  const selectStage = choices('#stages', ['A · Stage 1: Development Practice', 'B · Stage 2: Frozen OOD Transfer'], i => {
    stage = i;
    protocol();
  });
  const selectHarness = choices('#harnesses', data.harnesses.map(h => h.name), i => {
    harness = i;
    protocol();
  });
  function protocol() {
    selectStage(stage);
    selectHarness(harness);
    const h = data.harnesses[harness];
    const stateless = harness === 0;
    const mode = stateless ? 'No artifact' : stage ? 'Read-only locked' : 'Unfrozen';
    $('#mechanism').innerHTML = `<h3>${h.name}</h3>
      <dl><div><dt>Mechanism</dt><dd>${h.mech}</dd></div><div><dt>Artifact</dt><dd>${h.artifact}</dd></div></dl>
      <p>${stage ? h.transferBehavior : h.practiceBehavior}</p>`;
    const nodes = [
      [250, 53, 'Multi-View RGB', 'Camera observations'],
      [392, 189, 'Harness Artifact', mode],
      [360, 372, 'Pinned Foundation', 'Model'],
      [140, 372, '6-DoF End-Effector', 'Actions'],
      [108, 189, 'Isolated Isaac Sim', 'Robot workspace']
    ];
    const edges = ['M250 92V111Q250 121 260 121H382Q392 121 392 131V143',
      'M392 228V326', 'M270 372H237', 'M108 333V235', 'M108 150V62Q108 53 117 53H151'];
    $('#loop').innerHTML = `<svg viewBox="0 0 500 461" role="img" aria-label="Control cycle for ${h.name}. ${mode}. RGB observations pass through the harness and fixed model to produce actions in Isaac Sim.">
      <defs><marker id="arrow" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M0 0 8 4 0 8z" fill="var(--accent)"/></marker></defs>
      ${edges.map(d => `<path class="edge" d="${d}" marker-end="url(#arrow)"/><path class="flow" d="${d}"/>`).join('')}
      <path class="feedback ${stage || stateless ? 'inactive' : ''}" d="M151 228V270Q151 278 159 278H341Q349 278 349 270V235"
        ${stage || stateless ? '' : 'marker-end="url(#arrow)"'}/>
      ${text(250, 262, stage ? 'Feedback locked' : stateless ? 'No updates' : 'Practice feedback', 'middle', 'note')}
      ${nodes.map(([x, y, line1, line2], i) => `<g class="${i === 1 ? 'artifact' : ''}">
        <rect x="${x - 90}" y="${y - 38}" width="180" height="76" rx="12"/>
        ${text(x, y - 3, line1, 'middle')}${text(x, y + 18, line2, 'middle', i < 2 || i === 4 ? 'note' : '')}</g>`).join('')}
      ${text(250, 447, stage ? 'B  /  Frozen OOD transfer' : 'A  /  Development practice', 'middle', 'note')}
    </svg>`;
  }
  protocol();
  $('#embodiments').innerHTML = platforms.map(p => `<article>
    <img decoding="async" src="${p.img}" alt="${p.name}"><h4>${p.name}</h4>
    <div>${p.role}</div><p>${p.dof}</p><span class="code">${p.layouts} layouts</span></article>`).join('');

  $('#comparisons').innerHTML = data.comparisonRows.map(row => `<tr class="${row.ours ? 'ours' : ''}">
    <th scope="row"><a href="${row.url}">${row.name}${row.ours ? '' : icon('out')}</a><small>${row.venue}</small></th>
    ${row.checks.map(value => `<td class="${value ? 'yes' : 'no'}"><span class="sr-only">${value ? 'Yes' : 'No'}</span>
      ${icon(value ? 'check' : 'close')}</td>`).join('')}</tr>`).join('');

  const models = Object.entries(data.leaderboard);
  const selectBoard = choices('#boards', [...models.map(([, model]) => model.label),
    'Single vs. Bimanual', 'Protocol Ablations'], showBoard);
  const summary = { ood: 'OOD Macro', gap: 'Overfit Gap', drsi: 'Δ<sub>RSI</sub>' };
  const fields = { dev: 'Dev', scene: 'Scene', object: 'Object', task: 'Task', instr: 'Instr.', emb: 'Emb.', comp: 'Comp.', ...summary };
  const headers = labels => labels.map(label => `<th scope="col">${label}</th>`).join('');
  const cells = (row, keys) => keys.map(key => `<td>${row[key] ?? '—'}</td>`).join('');
  const byId = id => data.harnesses.find(h => h.id === id);
  function showBoard(index) {
    selectBoard(index);
    const model = models[index]?.[1];
    let head, body, status, type;
    if (model) {
      type = 'main-board';
      status = model.status;
      head = `<tr>${headers(['Harness', 'Mechanism', ...Object.values(fields)])}</tr>`;
      body = model.rows.map(row => {
        const h = byId(row.id);
        return `<tr><th scope="row">${h.name}</th><td>${h.mech}</td>${cells(row, Object.keys(fields))}</tr>`;
      });
    } else if (index === models.length) {
      type = 'arm-board';
      status = 'Single-arm and bimanual performance across all three backbones';
      head = `<tr><th rowspan="2" scope="col">Harness</th>${models.map(([, m]) =>
        `<th colspan="2" scope="colgroup">${m.label}</th>`).join('')}</tr>
        <tr>${headers(models.flatMap(() => ['Single-Arm', 'Bimanual']))}</tr>`;
      const keys = models.flatMap(([key]) => [key + 'S', key + 'D']);
      body = data.armSplitRows.map(row => `<tr><th scope="row">${byId(row.id).name}</th>${cells(row, keys)}</tr>`);
    } else {
      type = 'ablations';
      status = 'Evaluation settings compared with the standard RGB-only protocol';
      head = `<tr>${headers(['Evaluation Setting', 'Dev', ...Object.values(summary)])}</tr>`;
      body = data.ablationRows.map(row =>
        `<tr><th scope="row">${row.setting}</th>${cells(row, ['dev', ...Object.keys(summary)])}</tr>`);
    }
    $('#status').textContent = status;
    $('#scores').innerHTML = `<table class="${type}"><thead>${head}</thead><tbody>${body.join('')}</tbody></table>`;
    $('#scores').scrollLeft = 0;
    $('#legend').hidden = type === 'arm-board';
  }
  showBoard(0);

  let revertCopy;
  $('#copy').onclick = async () => {
    const bib = $('#bibtex');
    let copied = false;
    try {
      await navigator.clipboard.writeText(bib.textContent);
      copied = true;
    } catch {
      const selection = window.getSelection();
      selection.selectAllChildren(bib);
      copied = document.execCommand('copy');
      if (copied) selection.removeAllRanges();
    }
    $('#copy').innerHTML = copied ? icon('check') + 'Copied' : 'Select and copy';
    clearTimeout(revertCopy);
    revertCopy = setTimeout(() => { $('#copy').innerHTML = icon('copy') + 'Copy BibTeX'; }, 2200);
  };
})();
