// Bind the trail simulation to its paper controls and the browser's frame clock.
class GameCabinet {
  constructor() {
    this.stage = document.getElementById('cabinet');
    this.canvas = document.getElementById('landscape');
    this.run = new ThanksgivingChase();
    this.art = new TrailRenderer(this.canvas);
    this.band = new BarnBand(this.saved('quiet') === 'yes');
    this.best = Number(this.saved('best')) || 0;
    this.ducks = new Set();
    this.lastMode = '';
    this.lastLeg = -1;
    this.lastLives = '';
    this.guideOpen = false;
    this.resumeAfterGuide = false;
    this.lastTime = null;
    this.illustrationTime = .44;

    this.resize();
    TrailInk.paperGrain();
    Letterpress.title(document.getElementById('title-letters'));
    document.querySelectorAll('[data-icon]').forEach(canvas => TrailInk.icon(canvas, canvas.dataset.icon));
    document.querySelectorAll('[data-specimen]').forEach(canvas => TrailInk.specimen(canvas, canvas.dataset.specimen));
    TrailInk.cornStand(document.getElementById('cover-vignette'));
    this.bindControls();
    this.refreshSound();
    this.refresh();
    this.art.paint(this.run, this.illustrationTime);
    this.tick = this.tick.bind(this);
    requestAnimationFrame(this.tick);
  }

  saved(key, value) {
    try {
      const name = 'brassbell.getaway.' + key;
      if (value === undefined) return localStorage.getItem(name);
      localStorage.setItem(name, value);
    } catch { /* An offline file can still play when storage is disabled. */ }
    return null;
  }
  text(id, value) {
    const element = document.getElementById(id);
    const next = String(value);
    if (element.textContent !== next) element.textContent = next;
  }
  visible(id, show) { document.getElementById(id).hidden = !show; }
  resize() {
    const scale = Math.min(innerWidth / 1280, innerHeight / 720);
    this.stage.style.setProperty('--scale', String(scale));
    this.art.resize(this.canvas);
  }
  focusStage() { this.stage.focus({ preventScroll: true }); }
  announce(message) { this.text('announcer', message); }

  start() {
    const route = new URLSearchParams(location.search).get('seed');
    const seed = route !== null && Number.isFinite(Number(route)) ? Number(route) : crypto.getRandomValues(new Uint32Array(1))[0];
    this.ducks.clear();
    this.run.start(seed);
    this.lastLeg = -1;
    this.art.reset();
    this.band.unlock();
    this.band.play('start');
    this.guideOpen = false;
    this.lastTime = null;
    this.refresh();
    this.focusStage();
    this.announce('Off you go! Jump the hay and ovens. Duck the carving knives.');
  }

  title() {
    this.run = new ThanksgivingChase();
    this.illustrationTime = .44;
    this.art.reset();
    this.refresh();
    document.querySelector('[data-action="start"]').focus({ preventScroll: true });
  }

  togglePause() {
    if (this.guideOpen || !['run', 'paused'].includes(this.run.mode)) return;
    this.releaseDuck();
    this.run.pause();
    this.lastTime = null;
    this.refresh();
    if (this.run.mode === 'paused') document.querySelector('[data-action="resume"]').focus({ preventScroll: true });
    else this.focusStage();
  }

  toggleGuide() {
    if (!this.guideOpen) {
      this.guideFocus = document.activeElement;
      this.resumeAfterGuide = this.run.mode === 'run';
      this.releaseDuck();
      if (this.resumeAfterGuide) this.run.pause();
      this.guideOpen = true;
    } else {
      this.guideOpen = false;
      if (this.resumeAfterGuide && this.run.mode === 'paused') this.run.pause();
      this.resumeAfterGuide = false;
    }
    this.lastTime = null;
    this.refresh();
    if (this.guideOpen) document.getElementById('close-guide').focus({ preventScroll: true });
    else if (this.run.mode === 'run') this.focusStage();
    else if (this.guideFocus instanceof HTMLElement && this.guideFocus.isConnected) this.guideFocus.focus({ preventScroll: true });
  }

  refreshSound() {
    const muted = this.band.muted;
    this.text('sound-state', muted ? 'Sound off' : 'Sound on');
    document.getElementById('sound-toggle').setAttribute('aria-pressed', String(!muted));
    TrailInk.icon(document.getElementById('speaker'), muted ? 'muted' : 'sound');
  }
  toggleSound() {
    this.band.mute(!this.band.muted);
    this.saved('quiet', this.band.muted ? 'yes' : 'no');
    this.refreshSound();
    if (!this.band.muted) this.band.play('corn');
  }

  jump() {
    if (this.run.mode === 'run' && !this.guideOpen) {
      this.band.unlock();
      this.run.jump();
      if (this.ducks.size) this.run.duck(true);
    }
  }
  duck(source, held) {
    if (held && this.run.mode === 'run' && !this.guideOpen) this.ducks.add(source);
    else this.ducks.delete(source);
    this.run.duck(this.ducks.size > 0);
    document.getElementById('duck-button').classList.toggle('held', this.ducks.size > 0);
  }
  releaseDuck() {
    this.ducks.clear(); this.run.duck(false);
    document.getElementById('duck-button').classList.remove('held');
  }

  bindControls() {
    const byId = id => document.getElementById(id);
    document.querySelectorAll('[data-action]').forEach(button => button.addEventListener('click', () => {
      if (button.dataset.action === 'resume') this.togglePause();
      else this.start();
    }));
    byId('back-title').addEventListener('click', () => this.title());
    byId('guide-toggle').addEventListener('click', () => this.toggleGuide());
    byId('close-guide').addEventListener('click', () => this.toggleGuide());
    byId('sound-toggle').addEventListener('click', () => { this.toggleSound(); if (this.run.mode === 'run') this.focusStage(); });
    byId('pause-toggle').addEventListener('click', () => this.togglePause());
    byId('jump-button').addEventListener('pointerdown', event => {
      if (event.button === 0) { event.preventDefault(); this.jump(); this.focusStage(); }
    });
    byId('jump-button').addEventListener('click', event => { if (event.detail === 0) { this.jump(); this.focusStage(); } });
    byId('duck-button').addEventListener('pointerdown', event => {
      if (event.button !== 0) return;
      event.preventDefault(); event.currentTarget.setPointerCapture(event.pointerId);
      this.duck('button', true); this.focusStage();
    });
    for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) byId('duck-button').addEventListener(name, () => this.duck('button', false));
    // The keyboard can hold the focused duck control too.
    byId('duck-button').addEventListener('keydown', event => {
      if (['Enter', 'Space'].includes(event.code)) { event.preventDefault(); this.duck('button-key', true); }
    });
    byId('duck-button').addEventListener('keyup', event => {
      if (['Enter', 'Space'].includes(event.code)) this.duck('button-key', false);
    });
    this.canvas.addEventListener('pointerdown', event => {
      if (this.run.mode !== 'run' || this.guideOpen) return;
      event.preventDefault(); this.focusStage();
      if (event.button === 2) {
        this.canvas.setPointerCapture(event.pointerId);
        this.duck('mouse', true);
      } else if (event.button === 0) this.jump();
    });
    for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) this.canvas.addEventListener(name, () => this.duck('mouse', false));
    this.stage.addEventListener('contextmenu', event => event.preventDefault());
    window.addEventListener('keydown', event => this.keydown(event));
    window.addEventListener('keyup', event => {
      if (event.code === 'ArrowDown' || event.code === 'KeyS') this.duck(event.code, false);
    });
    window.addEventListener('resize', () => this.resize());
    const interrupted = () => {
      this.releaseDuck();
      if (this.run.mode === 'run') this.togglePause();
      if (this.guideOpen) this.resumeAfterGuide = false;
    };
    window.addEventListener('blur', interrupted);
    document.addEventListener('visibilitychange', () => { if (document.hidden) interrupted(); });
  }

  keydown(event) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented) return;
    const key = event.code;
    const mode = this.run.mode;
    const dialog = this.guideOpen ? document.getElementById('guide-sheet') : mode === 'paused' ? document.getElementById('pause-sheet') : null;
    if (dialog && key === 'Tab') {
      const buttons = [...dialog.querySelectorAll('button')];
      const atEdge = event.shiftKey ? document.activeElement === buttons[0] : document.activeElement === buttons[buttons.length - 1];
      if (atEdge) { event.preventDefault(); buttons[event.shiftKey ? buttons.length - 1 : 0].focus(); }
      return;
    }
    if (event.repeat) {
      if (['Space','ArrowDown','ArrowUp','KeyW','KeyS'].includes(key)) event.preventDefault();
      return;
    }
    if (key === 'KeyM') { event.preventDefault(); this.toggleSound(); return; }
    if (key === 'KeyH' || event.key === '?' || (this.guideOpen && key === 'Escape')) {
      event.preventDefault(); this.toggleGuide(); return;
    }
    if (this.guideOpen) return;
    if (key === 'Escape' || key === 'KeyP') { event.preventDefault(); this.togglePause(); return; }
    if (key === 'KeyR' && ['paused','caught','escaped'].includes(mode)) { event.preventDefault(); this.start(); return; }
    if (event.target instanceof HTMLButtonElement && ['Enter', 'Space'].includes(key)) {
      const action = event.target.dataset.action;
      if (action === 'start' || action === 'restart' || action === 'resume') {
        event.preventDefault();
        if (action === 'resume') this.togglePause(); else this.start();
      }
      return;
    }
    if (mode === 'run') {
      if (['ArrowUp','KeyW','Space'].includes(key)) { event.preventDefault(); this.jump(); }
      if (['ArrowDown','KeyS'].includes(key)) { event.preventDefault(); this.duck(key, true); }
    } else if (['Space','Enter'].includes(key)) {
      event.preventDefault();
      if (mode === 'paused') this.togglePause(); else this.start();
    }
  }

  finish(event) {
    const won = event.type === 'escaped';
    const run = this.run;
    const record = run.score > this.best;
    if (record) {
      this.best = run.score;
      this.saved('best', String(this.best));
    }
    const card = document.getElementById('end-screen');
    card.dataset.result = event.type;
    const face = document.getElementById('end-letters');
    Letterpress.result(face, won);
    face.setAttribute('aria-label', won ? 'Escaped!' : 'Caught!');
    this.text('result-type', won ? 'Pass granted' : 'Back in custody');
    this.text('end-quip', won ? 'Farmer Bell is having pie.' : 'One turkey short of a getaway.');
    this.text('end-note', won ? 'You crossed the county line. The supper bell can ring all it wants.' :
      run.gap <= 0 ? 'Bell closed the gap. Grab corn and skim past hazards to build a lead.' : 'Bell found you a seat at dinner. Jump the ovens and stay low under the blades.');
    this.text('final-score', run.score.toLocaleString('en-US'));
    this.text('final-distance', Math.floor(run.distance).toLocaleString('en-US') + ' m');
    this.text('final-near', run.nearMisses);
    this.illustrationTime = won ? .64 : .8;
    this.announce((won ? 'Escaped! ' : 'Caught! ') + 'Score ' + run.score + (record ? '. Personal best.' : '.') + ' Press Enter to run again.');
  }

  refresh() {
    const run = this.run, mode = run.mode;
    const inRun = mode === 'run' || mode === 'paused';
    const ended = mode === 'caught' || mode === 'escaped';
    if (this.lastMode !== mode || this.lastGuide !== this.guideOpen) {
      this.visible('title-screen', mode === 'title');
      this.visible('start-hints', mode === 'title');
      this.visible('end-screen', ended);
      this.visible('run-hud', inRun);
      this.visible('movement', inRun);
      this.visible('pause-toggle', mode === 'run' || mode === 'paused');
      this.visible('pause-sheet', mode === 'paused' && !this.guideOpen);
      this.visible('guide-sheet', this.guideOpen);
      this.lastMode = mode; this.lastGuide = this.guideOpen;
    }
    if (inRun) {
      if (run.leg !== this.lastLeg) {
        this.text('leg-numeral', ['I','II','III'][run.leg]);
        this.text('leg-count', 'Leg 0' + (run.leg + 1) + ' of 03');
        this.text('leg-name', ['The Farmyard','The Cookhouse','Gate Road'][run.leg]);
        this.lastLeg = run.leg;
      }
      this.text('score', String(run.score).padStart(5, '0'));
      this.text('corn-count', run.corn);
      const plumage = run.lives + '/' + run.shield;
      if (plumage !== this.lastLives) {
        this.text('life-label', run.shield ? 'Lives + shield' : 'Lives');
        TrailInk.lives(document.getElementById('life-feathers'), run.lives, run.shield);
        this.lastLives = plumage;
      }
    }
    this.text('distance-label', inRun ? 'Distance run' : 'Escape route');
    this.text('distance-read', inRun ? Math.floor(run.distance).toLocaleString('en-US') + ' / 1,800 m' : ended ? Math.floor(run.distance).toLocaleString('en-US') + ' m covered' : '1,800 m to freedom');
    const position = Math.floor(run.distance / run.goal * 1000) / 10 + '%';
    if (position !== this.lastProgress) {
      document.getElementById('miles-ink').style.width = position;
      document.getElementById('map-pin').style.left = position;
      document.querySelectorAll('.stops span').forEach((node, i) => node.classList.toggle('reached', run.distance >= i * 600));
      this.lastProgress = position;
    }
    const chaseLabel = run.farmerSearching > 0 ? 'Bell is searching' : run.farmerSprint ? 'Bell is sprinting' : 'Chase gap';
    this.text('pursuit-label', inRun ? chaseLabel : ended || this.best ? 'Personal best' : 'Your head start');
    this.text('gap-read', inRun || (!ended && !this.best) ? Math.ceil(run.gap) + ' m' : this.best.toLocaleString('en-US'));
    this.visible('gap-track', inRun || (!ended && !this.best));
    document.querySelector('.pursuit').classList.toggle('sprint', inRun && run.farmerSprint);
    document.getElementById('gap-ink').style.width = Math.ceil(run.gap) + '%';
  }

  tick(now) {
    const dt = this.lastTime === null ? 0 : Math.min(.09, Math.max(0, (now - this.lastTime) / 1000));
    this.lastTime = now;
    if (this.run.mode === 'run' && !this.guideOpen) {
      this.run.step(dt);
      this.art.advance(dt);
      for (const event of this.run.drainEvents()) {
        this.band.play(event.type);
        this.art.event(event);
        if (event.type === 'escaped' || event.type === 'caught') this.finish(event);
        if (event.type === 'leg') this.announce('Entering ' + ['the farmyard','the cookhouse','Gate Road'][event.leg]);
      }
    } else if (this.run.mode !== 'paused' && !this.guideOpen) this.illustrationTime += dt;
    this.refresh();
    this.art.paint(this.run, this.illustrationTime);
    requestAnimationFrame(this.tick);
  }
}
const cabinet = new GameCabinet();
