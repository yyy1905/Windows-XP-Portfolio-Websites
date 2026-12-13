(() => {
  'use strict';

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const boot = $('#boot');
  const monitor = $('#monitor');
  const desktop = $('#desktop');
  const fill = $('#progress-fill');
  const audio = $('#local-audio');
  let zIndex = 20;
  let bootProgress = 0;
  const openWindows = new Map();

  // Enter the desktop after the XP-style startup sequence.
  const bootTimer = setInterval(() => {
    bootProgress = Math.min(100, bootProgress + 5 + Math.random() * 9);
    fill.style.width = `${bootProgress}%`;
    if (bootProgress >= 100) {
      clearInterval(bootTimer);
      setTimeout(() => {
        boot.classList.add('hidden');
        monitor.classList.remove('hidden');
        openWindow('about');
      }, 250);
    }
  }, 95);

  // Add the real public addresses here when the GoGirls / FANSIVA sites are ready.
  const PROJECT_URLS = {
    gogirls: '',
    fansiva: ''
  };

  const appData = {
    about: {
      title: 'yyy - About Me',
      body: `<div class="content-card"><h2>About yyy</h2><p>Hello! Welcome to my portfolio. This is my little corner of the internet. Here you can explore my projects, skills and the things I work on.</p><p>I enjoy technology, creative problem-solving and building projects that turn ideas into real projects.</p><p><em>Thanks for stopping by!</em></p></div>`
    },
    projects: {
      title: 'My Projects',
      body: `<div class="content-card"><h2>Projects</h2><p>A selection of things I've worked on.</p><ul class="item-list"><li><b>GoGirls</b> — creator-focused digital project.</li><li><b>FANSIVA</b> — independent project.</li><li><b>Artanis Roleplay</b> — medium MTA Roleplay server.</li></ul></div>`
    },
    skills: {
      title: 'Skills',
      body: `<div class="content-card"><h2>Skills &amp; Technologies</h2><ul class="item-list"><li>Web development</li><li>HTML, CSS &amp; JavaScript</li><li>Python</li><li>Creative and technical problem-solving</li></ul><p>This section can be updated with your current skills and tools.</p></div>`
    },
    experience: {
      title: 'Experience',
      body: `<div class="content-card"><h2>Experience</h2><p>This space is for your work history, roles, achievements and milestones.</p><ul class="item-list"><li><b>2026 — Present</b> · Personal projects</li><li><b>Earlier</b> · Add your experience here</li></ul></div>`
    },
    contact: {
      title: 'Contact yyy',
      body: `<div class="content-card"><h2>Get in touch</h2><p>Have a project or idea? You can reach me here:</p><div class="contact-line">Email: <a href="mailto:hello@example.com">hello@example.com</a></div><p>Replace the example email address with your own.</p></div>`
    },
    github: {
      title: 'GitHub',
      body: `<div class="content-card"><h2>GitHub</h2><p>Explore my repositories and code projects.</p><a class="retro-link" href="https://github.com/" target="_blank" rel="noopener">Go to site ↗</a></div>`
    },
    discord: {
      title: 'Discord',
      body: `<div class="content-card"><h2>Discord</h2><p>Connect with me on Discord.</p><a class="retro-link" href="https://discord.com/" target="_blank" rel="noopener">Go to site ↗</a></div>`
    },
    youtube: {
      title: 'YouTube',
      body: `<div class="content-card"><h2>YouTube</h2><p>Videos, content and other uploads.</p><a class="retro-link" href="https://youtube.com/" target="_blank" rel="noopener">Go to site ↗</a></div>`
    },
    paint: {
      title: 'Paint',
      width: 760,
      body: `<div class="paint-app" aria-label="Paint drawing application">
        <div class="paint-menu-bar"><button type="button" data-paint-action="open">File · Open</button><button type="button" data-paint-action="save">Save As</button><button type="button" data-paint-action="undo">Undo</button><button type="button" data-paint-action="redo">Redo</button><button type="button" data-paint-action="clear">Clear Image</button></div>
        <div class="paint-toolbar-row">
          <div class="paint-tools" role="toolbar" aria-label="Drawing tools">
            <button type="button" class="paint-tool active" data-paint-tool="pencil" title="Pencil (P)">✎</button>
            <button type="button" class="paint-tool" data-paint-tool="brush" title="Brush (B)">▰</button>
            <button type="button" class="paint-tool" data-paint-tool="eraser" title="Eraser (E)">▱</button>
            <button type="button" class="paint-tool" data-paint-tool="fill" title="Fill with color (F)">▧</button>
            <button type="button" class="paint-tool" data-paint-tool="picker" title="Pick color (I)">⌖</button>
            <button type="button" class="paint-tool" data-paint-tool="text" title="Text (T)">A</button>
            <span class="paint-tool-separator"></span>
            <button type="button" class="paint-tool" data-paint-tool="line" title="Line (L)">／</button>
            <button type="button" class="paint-tool" data-paint-tool="rect" title="Rectangle (R)">□</button>
            <button type="button" class="paint-tool" data-paint-tool="ellipse" title="Ellipse (O)">○</button>
          </div>
          <div class="paint-options">
            <label>Size <input id="paint-size" type="range" min="1" max="30" value="3"><output id="paint-size-value">3 px</output></label>
            <label class="paint-color-label">Color <input id="paint-color" type="color" value="#000000"></label>
          </div>
        </div>
        <div class="paint-palette" aria-label="Color palette">
          ${['#000000','#ffffff','#7f7f7f','#c3c3c3','#880015','#ed1c24','#ff7f27','#fff200','#22b14c','#00a2e8','#3f48cc','#a349a4','#7b3f00','#ffaec9','#b5e61d','#99d9ea'].map(color => `<button type="button" class="paint-swatch" data-color="${color}" style="--swatch:${color}" title="${color}"></button>`).join('')}
        </div>
        <div class="paint-actions">
          <button type="button" data-paint-action="undo">Undo</button><button type="button" data-paint-action="redo">Redo</button>
          <span class="paint-action-spacer"></span>
          <button type="button" data-paint-action="open">Open image</button><input id="paint-open-file" type="file" accept="image/*" hidden>
          <button type="button" data-paint-action="clear">Clear</button><button type="button" class="paint-save" data-paint-action="save">Save PNG</button>
        </div>
        <div class="paint-canvas-wrap"><canvas id="paint-canvas" width="720" height="420" aria-label="Drawing canvas"></canvas></div>
        <div class="paint-status"><span id="paint-status-text">Ready</span><span>720 × 420 px</span><span>100%</span></div>
      </div>`
    },
    gogirls: {
      title: 'GoGirls',
      body: `<div class="content-card project-window"><div class="project-logo-preview image-slot"><img class="replaceable-image" src="image1.png" alt="GoGirls logo"><span class="image-fallback">G</span></div><h2>GoGirls</h2><p>A project by yyy.</p><p>Explore the GoGirls website and project information.</p><button type="button" class="retro-link project-website-button" data-project-site="gogirls">Go to Website ↗</button></div>`
    },
    fansiva: {
      title: 'FANSIVA',
      body: `<div class="content-card project-window"><div class="project-logo-preview image-slot"><img class="replaceable-image" src="image2.png" alt="FANSIVA logo"><span class="image-fallback">F</span></div><h2>FANSIVA</h2><p>A project by yyy.</p><p>Explore the FANSIVA website and project information.</p><button type="button" class="retro-link project-website-button" data-project-site="fansiva">Go to Website ↗</button></div>`
    }
  };

  function wireImageSlots(scope) {
    $$('.replaceable-image', scope).forEach(img => {
      if (img.dataset.imageWired === 'true') return;
      img.dataset.imageWired = 'true';
      const loaded = () => img.parentElement?.classList.add('has-image');
      const missing = () => { img.hidden = true; img.parentElement?.classList.remove('has-image'); };
      img.addEventListener('load', loaded);
      img.addEventListener('error', missing);
      if (img.complete && img.naturalWidth > 0) loaded();
      else if (img.complete && img.naturalWidth === 0) missing();
    });
  }

  function taskIconFor(id) {
    const desktopIcon = $(`.desktop-icon[data-app="${id}"]`);
    const original = desktopIcon && $('.icon-art, .client-logo-slot', desktopIcon);
    if (original) return original.cloneNode(true);
    const fallback = document.createElement('span');
    fallback.className = 'task-icon-fallback';
    fallback.textContent = id === 'winamp' ? '♫' : '▣';
    return fallback;
  }

  function addTaskButton(id, title) {
    let button = $(`#task-${id}`);
    if (button) return button;
    button = document.createElement('button');
    button.type = 'button';
    button.className = 'task-button active';
    button.id = `task-${id}`;
    button.dataset.task = id;
    const icon = taskIconFor(id);
    icon.classList.add('taskbar-app-icon');
    const label = document.createElement('span');
    label.className = 'task-button-label';
    label.textContent = title;
    button.append(icon, label);
    button.addEventListener('click', () => {
      const win = $(`[data-window="${id}"]`);
      if (!win) return;
      if (win.classList.contains('minimized') || win.classList.contains('hidden')) openWindow(id);
      else if (button.classList.contains('active')) minimize(id);
      else openWindow(id);
    });
    $('#task-buttons').appendChild(button);
    wireImageSlots(button);
    return button;
  }

  function removeTaskButton(id) { $(`#task-${id}`)?.remove(); }

  function activate(id) {
    $$('.task-button').forEach(button => button.classList.toggle('active', button.dataset.task === id));
    const win = $(`[data-window="${id}"]`);
    if (win) win.style.zIndex = String(++zIndex);
  }

  function makeDraggable(win) {
    const bar = $('.titlebar, .winamp-title', win);
    if (!bar) return;
    let startX = 0, startY = 0, originalX = 0, originalY = 0, moving = false;
    bar.addEventListener('pointerdown', event => {
      if (event.target.closest('button') || win.classList.contains('maximized')) return;
      moving = true;
      activate(win.dataset.window);
      startX = event.clientX;
      startY = event.clientY;
      const rect = win.getBoundingClientRect();
      const parent = desktop.getBoundingClientRect();
      originalX = rect.left - parent.left;
      originalY = rect.top - parent.top;
      bar.setPointerCapture(event.pointerId);
    });
    bar.addEventListener('pointermove', event => {
      if (!moving) return;
      const maxX = Math.max(0, desktop.clientWidth - win.offsetWidth);
      const maxY = Math.max(0, desktop.clientHeight - 46);
      win.style.left = `${Math.max(0, Math.min(maxX, originalX + event.clientX - startX))}px`;
      win.style.top = `${Math.max(0, Math.min(maxY, originalY + event.clientY - startY))}px`;
      win.style.right = 'auto';
    });
    const stop = () => { moving = false; };
    bar.addEventListener('pointerup', stop);
    bar.addEventListener('pointercancel', stop);
  }

  function createWindow(id) {
    const data = appData[id];
    if (!data) return null;
    const win = document.createElement('section');
    win.className = `window app-window${id === 'paint' ? ' paint-window' : ''}`;
    win.dataset.window = id;
    const width = data.width || 360;
    win.style.cssText = `left:${Math.max(12, Math.min(desktop.clientWidth - width - 12, 210 + openWindows.size * 25))}px;top:${Math.max(12, Math.min(desktop.clientHeight - 310, 75 + openWindows.size * 20))}px;width:${width}px;z-index:${++zIndex}`;
    win.innerHTML = `<div class="titlebar"><span class="window-title">${data.title}</span><div class="window-actions"><button type="button" data-minimize="${id}" aria-label="Minimize">_</button><button type="button" data-maximize="${id}" aria-label="Maximize">□</button><button type="button" data-close="${id}" aria-label="Close">×</button></div></div><div class="window-body">${data.body}</div>`;
    desktop.appendChild(win);
    wireImageSlots(win);
    makeDraggable(win);
    openWindows.set(id, win);
    addTaskButton(id, data.title);
    activate(id);
    if (id === 'paint') initPaint(win);
    return win;
  }

  function openWindow(id) {
    let win = $(`[data-window="${id}"]`);
    if (!win && appData[id]) win = createWindow(id);
    if (!win) return;
    win.classList.remove('minimized', 'hidden');
    const title = $('.window-title', win)?.textContent || (id === 'winamp' ? 'Winamp' : id);
    addTaskButton(id, title);
    activate(id);
  }

  function minimize(id) {
    const win = $(`[data-window="${id}"]`);
    if (win) win.classList.add('minimized');
    $(`#task-${id}`)?.classList.remove('active');
  }

  function closeWindow(id) {
    const win = $(`[data-window="${id}"]`);
    if (!win) return;
    if (id === 'winamp') {
      win.classList.add('hidden');
      audio.pause();
      updateWinampPlaybackState(false);
    } else {
      win.remove();
      openWindows.delete(id);
    }
    removeTaskButton(id);
  }

  function maximize(id) {
    const win = $(`[data-window="${id}"]`);
    if (win) win.classList.toggle('maximized');
  }

  // Window controls and app shortcuts.
  addTaskButton('about', 'yyy - About Me');
  addTaskButton('winamp', 'Winamp');
  $$('.window').forEach(makeDraggable);
  $$('.desktop-icon').forEach(icon => {
    icon.addEventListener('click', () => {
      $$('.desktop-icon').forEach(item => item.classList.remove('selected'));
      icon.classList.add('selected');
    });
    icon.addEventListener('dblclick', () => openWindow(icon.dataset.app));
    icon.addEventListener('keydown', event => { if (event.key === 'Enter') openWindow(icon.dataset.app); });
  });
  document.addEventListener('pointerdown', event => {
    const win = event.target.closest('.window');
    if (win && win.dataset.window) activate(win.dataset.window);
  });
  desktop.addEventListener('click', event => {
    const close = event.target.closest('[data-close]');
    const min = event.target.closest('[data-minimize]');
    const max = event.target.closest('[data-maximize]');
    const app = event.target.closest('[data-open]');
    const projectLink = event.target.closest('[data-project-site]');
    if (close) closeWindow(close.dataset.close);
    if (min) minimize(min.dataset.minimize);
    if (max) maximize(max.dataset.maximize);
    if (app) {
      openWindow(app.dataset.open);
      $('#start-menu').classList.add('hidden');
      $('#start-button').setAttribute('aria-expanded', 'false');
    }
    if (projectLink) openProjectWebsite(projectLink.dataset.projectSite);
  });

  function openProjectWebsite(project) {
    let url = PROJECT_URLS[project] || '';
    try { url = url || localStorage.getItem(`yyy.${project}.url`) || ''; } catch (_) { /* storage may be disabled */ }
    if (!url) {
      url = window.prompt(`Enter the ${project === 'gogirls' ? 'GoGirls' : 'FANSIVA'} website address:` , 'https://');
      if (!url) return;
    }
    try {
      const parsed = new URL(url);
      if (!['http:', 'https:'].includes(parsed.protocol)) throw new Error('Invalid protocol');
      try { localStorage.setItem(`yyy.${project}.url`, parsed.href); } catch (_) { /* optional */ }
      window.open(parsed.href, '_blank', 'noopener,noreferrer');
    } catch (_) {
      window.alert('Please enter a valid website address starting with https://');
    }
  }

  $('#start-button').addEventListener('click', () => {
    const menu = $('#start-menu');
    menu.classList.toggle('hidden');
    $('#start-button').setAttribute('aria-expanded', String(!menu.classList.contains('hidden')));
  });
  document.addEventListener('pointerdown', event => {
    if (!event.target.closest('#start-menu') && !event.target.closest('#start-button')) {
      $('#start-menu').classList.add('hidden');
      $('#start-button').setAttribute('aria-expanded', 'false');
    }
  });
  $('#shutdown').addEventListener('click', () => {
    monitor.classList.add('hidden');
    boot.classList.remove('hidden');
    fill.style.width = '0';
    bootProgress = 0;
    setTimeout(() => { boot.classList.add('hidden'); monitor.classList.remove('hidden'); }, 900);
  });

  // System clock.
  const clock = $('#clock');
  function updateClock() { clock.textContent = new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }); }
  updateClock();
  setInterval(updateClock, 1000);

  // Shared system volume controls: tray popup and the physical-looking monitor buttons.
  let systemVolume = 1;
  function syncVolumeControls() {
    const muted = audio.muted || systemVolume <= 0;
    const trayButton = $('#tray-volume');
    trayButton.classList.toggle('muted', muted);
    trayButton.title = muted ? 'Sound is muted — open volume controls' : 'Open volume controls';
    $('#volume-slider').value = String(Math.round(systemVolume * 100));
    $('#volume-value').textContent = `${Math.round(systemVolume * 100)}%`;
    $('#volume-mute-button').textContent = muted ? 'Unmute' : 'Mute';
    const monitorMute = $('[data-volume-toggle]');
    monitorMute.textContent = muted ? '×' : 'M';
    monitorMute.classList.toggle('is-muted', muted);
  }
  function setSystemVolume(value) {
    systemVolume = Math.max(0, Math.min(1, Number(value)));
    audio.volume = systemVolume;
    if (systemVolume > 0) audio.muted = false;
    syncVolumeControls();
  }
  function toggleMute() {
    if (systemVolume <= 0 && audio.muted) {
      systemVolume = 0.5;
      audio.volume = systemVolume;
      audio.muted = false;
    } else {
      audio.muted = !audio.muted;
    }
    syncVolumeControls();
  }
  $('#tray-volume').addEventListener('click', () => $('#volume-popup').classList.toggle('hidden'));
  $('#volume-slider').addEventListener('input', event => setSystemVolume(Number(event.target.value) / 100));
  $('#volume-mute-button').addEventListener('click', toggleMute);
  $('#volume-close-button').addEventListener('click', () => $('#volume-popup').classList.add('hidden'));
  $('[data-volume-down]').addEventListener('click', () => setSystemVolume(systemVolume - 0.1));
  $('[data-volume-up]').addEventListener('click', () => setSystemVolume(systemVolume + 0.1));
  $('[data-volume-toggle]').addEventListener('click', toggleMute);
  document.addEventListener('pointerdown', event => {
    if (!event.target.closest('#volume-popup') && !event.target.closest('#tray-volume')) $('#volume-popup').classList.add('hidden');
  });
  audio.volume = systemVolume;
  syncVolumeControls();

  // Three-track local Winamp playlist. Add legally obtained MP3 files under /audio/.
  const tracks = [
    { title: 'Fuck Love', artist: 'XXXTENTACION feat. Trippie Redd', file: 'audio/track1.mp3' },
    { title: 'Moonlight', artist: 'XXXTENTACION', file: 'audio/track2.mp3' },
    { title: 'Kaş II', artist: 'Yüzyüzeyken Konuşuruz', file: 'audio/track3.mp3' }
  ];
  const trackRows = $$('.track-row');
  const playPause = $('#play-pause');
  let currentTrack = 0;
  let sourceLoaded = false;
  const winamp = $('[data-window="winamp"]');
  const formatTime = value => {
    if (!Number.isFinite(value) || value < 0) return '--:--';
    const seconds = Math.floor(value);
    return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
  };
  function showAudioMessage(message, kind = '') {
    const node = $('#audio-message');
    node.textContent = message;
    node.className = `audio-message ${kind}`.trim();
  }
  function updateWinampPlaybackState(playing) {
    winamp.classList.toggle('is-playing', playing);
    playPause.textContent = playing ? 'Ⅱ' : '▶';
    $('#audio-state').textContent = playing ? 'PLAYING' : (audio.currentTime > 0 ? 'PAUSED' : 'STOPPED');
  }
  function renderTrack() {
    const track = tracks[currentTrack];
    $('#track-name').textContent = track.title;
    $('#track-artist').textContent = track.artist;
    trackRows.forEach((row, index) => {
      row.classList.toggle('active', index === currentTrack);
      row.setAttribute('aria-pressed', String(index === currentTrack));
    });
  }
  async function playSelectedTrack() {
    const track = tracks[currentTrack];
    if (!sourceLoaded || audio.dataset.track !== String(currentTrack)) {
      audio.pause();
      audio.src = track.file;
      audio.dataset.track = String(currentTrack);
      audio.load();
      sourceLoaded = true;
    }
    try {
      await audio.play();
      updateWinampPlaybackState(true);
      showAudioMessage(`Playing ${track.title}`, 'ready');
    } catch (error) {
      updateWinampPlaybackState(false);
      $('#audio-state').textContent = 'FILE UNAVAILABLE';
      showAudioMessage(`Could not play ${track.file}. Add the MP3 file to the audio folder.`, 'error');
    }
  }
  function selectTrack(index, autoplay = true) {
    currentTrack = (index + tracks.length) % tracks.length;
    sourceLoaded = false;
    renderTrack();
    $('#seek-fill').style.width = '0%';
    $('#elapsed-time').textContent = '00:00';
    $('#duration-time').textContent = '--:--';
    if (autoplay) playSelectedTrack();
    else {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
      updateWinampPlaybackState(false);
      $('#audio-state').textContent = 'LOCAL AUDIO';
      showAudioMessage(`Selected ${tracks[currentTrack].title}. Press play to start.`);
    }
  }
  trackRows.forEach(row => row.addEventListener('click', () => selectTrack(Number(row.dataset.trackIndex), true)));
  $('#prev-track').addEventListener('click', () => selectTrack(currentTrack - 1, true));
  $('#next-track').addEventListener('click', () => selectTrack(currentTrack + 1, true));
  playPause.addEventListener('click', () => {
    if (audio.paused) playSelectedTrack();
    else { audio.pause(); updateWinampPlaybackState(false); $('#audio-state').textContent = 'PAUSED'; }
  });
  $('#stop-track').addEventListener('click', () => {
    audio.pause();
    audio.currentTime = 0;
    updateWinampPlaybackState(false);
    $('#audio-state').textContent = 'STOPPED';
  });
  audio.addEventListener('play', () => updateWinampPlaybackState(true));
  audio.addEventListener('pause', () => updateWinampPlaybackState(false));
  audio.addEventListener('timeupdate', () => {
    $('#elapsed-time').textContent = formatTime(audio.currentTime);
    $('#duration-time').textContent = formatTime(audio.duration);
    const percentage = Number.isFinite(audio.duration) && audio.duration > 0 ? (audio.currentTime / audio.duration) * 100 : 0;
    $('#seek-fill').style.width = `${percentage}%`;
  });
  audio.addEventListener('ended', () => selectTrack(currentTrack + 1, true));
  audio.addEventListener('error', () => {
    if (!sourceLoaded) return;
    updateWinampPlaybackState(false);
    $('#audio-state').textContent = 'MISSING FILE';
    showAudioMessage(`Add ${tracks[currentTrack].file} to the audio folder.`, 'error');
  });
  renderTrack();
  showAudioMessage('Add track1.mp3, track2.mp3 and track3.mp3 to the audio folder.');

  // Windows XP Paint-style canvas. No server-side upload is used.
  function initPaint(win) {
    const root = $('.paint-app', win);
    if (!root || root.dataset.initialized === 'true') return;
    root.dataset.initialized = 'true';
    const canvas = $('#paint-canvas', root);
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    const colorInput = $('#paint-color', root);
    const sizeInput = $('#paint-size', root);
    const sizeValue = $('#paint-size-value', root);
    const status = $('#paint-status-text', root);
    const undoStack = [];
    const redoStack = [];
    const maxHistory = 35;
    let activeTool = 'pencil';
    let drawing = false;
    let startPoint = null;
    let lastPoint = null;
    let startSnapshot = null;
    let activeColor = '#000000';

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    function setStatus(text) { status.textContent = text; }
    function snapshot() {
      undoStack.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
      if (undoStack.length > maxHistory) undoStack.shift();
      redoStack.length = 0;
    }
    function updateHistoryButtons() {
      $$('[data-paint-action="undo"]', root).forEach(button => { button.disabled = undoStack.length === 0; });
      $$('[data-paint-action="redo"]', root).forEach(button => { button.disabled = redoStack.length === 0; });
    }
    function setTool(tool) {
      activeTool = tool;
      $$('.paint-tool', root).forEach(button => button.classList.toggle('active', button.dataset.paintTool === tool));
      canvas.style.cursor = tool === 'text' ? 'text' : (tool === 'picker' ? 'copy' : 'crosshair');
      setStatus(`${tool[0].toUpperCase()}${tool.slice(1)} tool`);
    }
    function pointFromEvent(event) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: Math.max(0, Math.min(canvas.width, (event.clientX - rect.left) * canvas.width / rect.width)),
        y: Math.max(0, Math.min(canvas.height, (event.clientY - rect.top) * canvas.height / rect.height))
      };
    }
    function strokeStyle() {
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = Number(sizeInput.value);
      ctx.strokeStyle = activeTool === 'eraser' ? '#ffffff' : activeColor;
      ctx.fillStyle = activeColor;
    }
    function drawShape(tool, from, to) {
      strokeStyle();
      ctx.beginPath();
      if (tool === 'line') {
        ctx.moveTo(from.x, from.y);
        ctx.lineTo(to.x, to.y);
      } else if (tool === 'rect') {
        ctx.rect(from.x, from.y, to.x - from.x, to.y - from.y);
      } else if (tool === 'ellipse') {
        const rx = Math.abs(to.x - from.x) / 2;
        const ry = Math.abs(to.y - from.y) / 2;
        ctx.ellipse((from.x + to.x) / 2, (from.y + to.y) / 2, Math.max(0.5, rx), Math.max(0.5, ry), 0, 0, Math.PI * 2);
      }
      ctx.stroke();
    }
    function fillBucket(x, y) {
      const image = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const pixels = image.data;
      const start = (Math.floor(y) * canvas.width + Math.floor(x)) * 4;
      const target = [pixels[start], pixels[start + 1], pixels[start + 2], pixels[start + 3]];
      const replacement = [
        parseInt(activeColor.slice(1, 3), 16),
        parseInt(activeColor.slice(3, 5), 16),
        parseInt(activeColor.slice(5, 7), 16), 255
      ];
      if (target.every((value, index) => value === replacement[index])) return;
      const matchAt = offset => Math.abs(pixels[offset] - target[0]) < 18 && Math.abs(pixels[offset + 1] - target[1]) < 18 && Math.abs(pixels[offset + 2] - target[2]) < 18 && Math.abs(pixels[offset + 3] - target[3]) < 18;
      const visited = new Uint8Array(canvas.width * canvas.height);
      const stack = [Math.floor(y) * canvas.width + Math.floor(x)];
      while (stack.length) {
        const index = stack.pop();
        if (index < 0 || index >= visited.length || visited[index]) continue;
        visited[index] = 1;
        const offset = index * 4;
        if (!matchAt(offset)) continue;
        pixels[offset] = replacement[0];
        pixels[offset + 1] = replacement[1];
        pixels[offset + 2] = replacement[2];
        pixels[offset + 3] = replacement[3];
        const px = index % canvas.width;
        if (px > 0) stack.push(index - 1);
        if (px < canvas.width - 1) stack.push(index + 1);
        if (index >= canvas.width) stack.push(index - canvas.width);
        if (index < visited.length - canvas.width) stack.push(index + canvas.width);
      }
      ctx.putImageData(image, 0, 0);
    }
    function undo() {
      if (!undoStack.length) return;
      redoStack.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
      ctx.putImageData(undoStack.pop(), 0, 0);
      updateHistoryButtons();
      setStatus('Undo');
    }
    function redo() {
      if (!redoStack.length) return;
      undoStack.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
      ctx.putImageData(redoStack.pop(), 0, 0);
      updateHistoryButtons();
      setStatus('Redo');
    }

    $$('.paint-tool', root).forEach(button => button.addEventListener('click', () => setTool(button.dataset.paintTool)));
    $$('.paint-swatch', root).forEach(button => button.addEventListener('click', () => {
      activeColor = button.dataset.color;
      colorInput.value = activeColor;
      setStatus(`Color ${activeColor.toUpperCase()}`);
    }));
    colorInput.addEventListener('input', () => { activeColor = colorInput.value; });
    sizeInput.addEventListener('input', () => { sizeValue.textContent = `${sizeInput.value} px`; });

    canvas.addEventListener('pointerdown', event => {
      if (event.button !== 0) return;
      root.focus({ preventScroll: true });
      const point = pointFromEvent(event);
      if (activeTool === 'picker') {
        const pixel = ctx.getImageData(Math.floor(point.x), Math.floor(point.y), 1, 1).data;
        activeColor = `#${[pixel[0], pixel[1], pixel[2]].map(value => value.toString(16).padStart(2, '0')).join('')}`;
        colorInput.value = activeColor;
        setStatus(`Picked ${activeColor.toUpperCase()}`);
        return;
      }
      if (activeTool === 'text') {
        const value = window.prompt('Enter text:');
        if (value) {
          snapshot();
          ctx.fillStyle = activeColor;
          ctx.font = `${Math.max(12, Number(sizeInput.value) * 5)}px Tahoma, Arial, sans-serif`;
          ctx.fillText(value, point.x, point.y);
          updateHistoryButtons();
          setStatus('Text added');
        }
        return;
      }
      snapshot();
      updateHistoryButtons();
      startPoint = point;
      lastPoint = point;
      startSnapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);
      if (activeTool === 'fill') {
        fillBucket(point.x, point.y);
        drawing = false;
        updateHistoryButtons();
        setStatus('Area filled');
        return;
      }
      drawing = true;
      canvas.setPointerCapture(event.pointerId);
      if (['pencil', 'brush', 'eraser'].includes(activeTool)) {
        strokeStyle();
        ctx.beginPath();
        ctx.moveTo(point.x, point.y);
        ctx.lineTo(point.x + 0.1, point.y + 0.1);
        ctx.stroke();
      }
    });
    canvas.addEventListener('pointermove', event => {
      if (!drawing) return;
      const point = pointFromEvent(event);
      if (['pencil', 'brush', 'eraser'].includes(activeTool)) {
        strokeStyle();
        ctx.lineWidth = activeTool === 'brush' ? Math.max(4, Number(sizeInput.value) * 2.2) : Number(sizeInput.value);
        ctx.beginPath();
        ctx.moveTo(lastPoint.x, lastPoint.y);
        ctx.lineTo(point.x, point.y);
        ctx.stroke();
      } else if (['line', 'rect', 'ellipse'].includes(activeTool)) {
        ctx.putImageData(startSnapshot, 0, 0);
        drawShape(activeTool, startPoint, point);
      }
      lastPoint = point;
    });
    const endDrawing = () => {
      if (!drawing) return;
      drawing = false;
      startPoint = null;
      lastPoint = null;
      startSnapshot = null;
      setStatus('Ready');
    };
    canvas.addEventListener('pointerup', endDrawing);
    canvas.addEventListener('pointercancel', endDrawing);
    canvas.addEventListener('pointerleave', event => { if (drawing && event.buttons === 0) endDrawing(); });

    $$('[data-paint-action="undo"]', root).forEach(button => button.addEventListener('click', undo));
    $$('[data-paint-action="redo"]', root).forEach(button => button.addEventListener('click', redo));
    $$('[data-paint-action="clear"]', root).forEach(button => button.addEventListener('click', () => {
      snapshot();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      updateHistoryButtons();
      setStatus('Canvas cleared');
    }));
    $$('[data-paint-action="save"]', root).forEach(button => button.addEventListener('click', () => {
      const link = document.createElement('a');
      link.download = 'yyy-paint.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
      setStatus('Saved yyy-paint.png');
    }));
    const openInput = $('#paint-open-file', root);
    $$('[data-paint-action="open"]', root).forEach(button => button.addEventListener('click', () => openInput.click()));
    openInput.addEventListener('change', event => {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const image = new Image();
        image.onload = () => {
          snapshot();
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          const scale = Math.min(canvas.width / image.width, canvas.height / image.height);
          const width = image.width * scale;
          const height = image.height * scale;
          ctx.drawImage(image, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height);
          updateHistoryButtons();
          setStatus(`Opened ${file.name}`);
        };
        image.src = reader.result;
      };
      reader.readAsDataURL(file);
      openInput.value = '';
    });
    root.addEventListener('keydown', event => {
      if (event.ctrlKey && event.key.toLowerCase() === 'z') { event.preventDefault(); undo(); }
      else if (event.ctrlKey && event.key.toLowerCase() === 'y') { event.preventDefault(); redo(); }
      else if (event.key.length === 1 && !event.ctrlKey && !event.altKey) {
        const shortcuts = { p: 'pencil', b: 'brush', e: 'eraser', f: 'fill', i: 'picker', t: 'text', l: 'line', r: 'rect', o: 'ellipse' };
        if (shortcuts[event.key.toLowerCase()]) setTool(shortcuts[event.key.toLowerCase()]);
      }
    });
    root.tabIndex = 0;
    updateHistoryButtons();
    setTool('pencil');
  }

  // Image slots are supplied by the site owner: image1.png, image2.png, image3.png.
  wireImageSlots(document);
})();
