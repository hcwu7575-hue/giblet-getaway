// Print marks, actionable trail signs, and the feathers that fly during a chase.
const TrailInk = (() => {
  const pine = '#204337';
  const paper = '#fff0c5';
  const gold = '#eabb6d';
  function icon(canvas, name) {
    const size = name === 'route-seal' || name === 'brand' ? 48 : 24;
    canvas.width = canvas.height = size * 2;
    canvas.setAttribute('aria-hidden', 'true');
    const ctx = canvas.getContext('2d');
    ctx.scale(canvas.width / 24, canvas.height / 24);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 1.6;
    if (name === 'brand' || name === 'route-seal') {
      ctx.fillStyle = name === 'brand' ? gold : '#2b5343';
      ctx.beginPath(); ctx.arc(12, 12, 11, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = name === 'brand' ? '#234435' : gold;
      ctx.lineWidth = .65;
      ctx.beginPath(); ctx.arc(12, 12, 9.3, 0, Math.PI * 2); ctx.stroke();
      if (name === 'brand') Letterpress.quill(ctx, 4.1, 3.9, 15.8, pine, gold);
      else {
        ctx.strokeStyle = gold; ctx.lineWidth = 1.05;
        ctx.stroke(new Path2D('M4 15L9 9L12 12L16 6L21 14M4 17L11 17L15 15M10 20L15 18L18 18'));
        ctx.fillStyle = gold; ctx.beginPath(); ctx.arc(8, 7.3, 1.4, 0, 2 * Math.PI); ctx.fill();
      }
      return;
    }
    if (name === 'corn') {
      ctx.translate(12, 12); ctx.scale(.5, .5); Hazards.draw(ctx, 'corn', 0, 0, 0); return;
    }
    const paths = {
      book: 'M2 5Q7 3 12 6Q17 3 22 5V19Q16 17 12 20Q7 17 2 19ZM12 6V20',
      sound: 'M3 9H7L12 5V19L7 15H3ZM16 8Q20 12 16 16M19 5Q26 12 19 19',
      muted: 'M3 9H7L12 5V19L7 15H3ZM16 9L22 15M22 9L16 15',
      pause: 'M8 5V19M16 5V19',
      jump: 'M3 19L9 19M7 15Q10 5 20 5M15 2L21 5L18 11',
      duck: 'M3 10L9 10L14 16L20 16M16 12L21 16L16 20M4 5L11 5',
    };
    ctx.strokeStyle = ['jump', 'duck'].includes(name) ? pine : paper;
    ctx.lineWidth = name === 'pause' ? 3 : 1.7;
    ctx.stroke(new Path2D(paths[name]));
  }

  function lives(canvas, count, shield) {
    canvas.width = 134; canvas.height = 58;
    const ctx = canvas.getContext('2d');
    ctx.scale(2, 2);
    for (let i = 0; i < 3; i++) {
      Letterpress.quill(ctx, i * 21, 3, 23, i < count ? '#a8472e' : '#ccbea0', i < count ? '#f9c77a' : '#ede0be');
    }
    canvas.setAttribute('aria-label', count + ' lives' + (shield ? ', pumpkin shield active' : ''));
  }

  function specimen(canvas, kind) {
    canvas.width = 144; canvas.height = 138;
    const ctx = canvas.getContext('2d');
    ctx.scale(2, 2);
    ctx.fillStyle = '#f2dfad';
    ctx.beginPath(); ctx.arc(35, 35, 29, 0, Math.PI * 2); ctx.fill();
    const size = { oven: .48, knife: .48, corn: 1.02, pumpkin: 1.02 }[kind];
    ctx.translate(35, kind === 'oven' ? 58 : kind === 'knife' ? 41 : 37); ctx.scale(size, size);
    Hazards.draw(ctx, kind, 0, 0, .4);
  }

  function cornStand(canvas) {
    const ctx = canvas.getContext('2d');
    ctx.save(); ctx.scale(1.05, 1.05);
    Hazards.cornCover(ctx, 8, 94, 208, 1, false);
    Hazards.cornCover(ctx, 8, 94, 208, 1, true);
    ctx.restore();
  }

  function paperGrain() {
    const tile = document.createElement('canvas');
    tile.width = 164; tile.height = 109;
    const ctx = tile.getContext('2d');
    for (let i = 0; i < 92; i++) {
      const x = (i * 71 + i * i * 17) % 164, y = (i * 31 + i * i * 7) % 109;
      ctx.fillStyle = i % 4 ? 'rgba(130,95,40,.12)' : 'rgba(140,94,40,.18)';
      ctx.fillRect(x, y, i % 5 === 0 ? 2.3 : .9, .8);
    }
    document.documentElement.style.setProperty('--flecks', 'url(' + tile.toDataURL() + ')');
  }
  return { icon, lives, specimen, cornStand, paperGrain };
})();

class TrailRenderer {
  constructor(canvas) {
    this.ctx = canvas.getContext('2d', { alpha: false });
    this.resize(canvas);
    this.reset();
  }
  resize(canvas) {
    const pixelScale = Math.min(2, (window.devicePixelRatio || 1) * Math.min(innerWidth / 1280, innerHeight / 720));
    canvas.width = Math.max(1, Math.round(1280 * pixelScale));
    canvas.height = Math.max(1, Math.round(720 * pixelScale));
    this.sx = canvas.width / 1280; this.sy = canvas.height / 720;
  }
  reset() { this.flakes = []; this.toast = null; this.shake = 0; this.serial = 1; }

  scatter(x, y, n, kind) {
    for (let i = 0; i < n; i++) {
      const angle = this.serial++ * 2.39996;
      const speed = 36 + (this.serial * 39 % 145);
      const life = kind === 'dust' ? .39 : kind === 'spark' ? .43 : .91;
      this.flakes.push({ x, y, vx: Math.cos(angle) * speed - 50, vy: -30 - Math.abs(Math.sin(angle)) * speed,
        angle, life, full: life, kind, color: ['#f9d07b','#b24a32','#467c70','#f9e4a2'][i % 4] });
    }
  }

  event(event) {
    const { type, x, y } = event;
    if (type === 'jump') this.scatter(x - 17, 548, 5, 'dust');
    if (type === 'corn') this.scatter(x, y, 5, 'spark');
    if (['hit', 'block', 'shield', 'near', 'hide'].includes(type)) {
      if (type === 'hit' || type === 'block') this.shake = 1;
      this.scatter(x, y, type === 'near' ? 6 : 17, type === 'near' ? 'spark' : 'feather');
      const labels = { hit: 'Feathers flew!', block: 'Pumpkin save!', shield: event.recoveredLife ? 'Life mended!' : 'Pumpkin shield!', near: 'By a beak!  +125', hide: 'Lost in the corn!  +200' };
      this.toast = { text: labels[type], life: 1.1, x: 390, y: 300, color: type === 'hit' ? '#93432f' : '#2b5a45' };
    }
  }

  advance(dt) {
    this.shake = Math.max(0, this.shake - dt * 3.3);
    if (this.toast && (this.toast.life -= dt) <= 0) this.toast = null;
    for (const p of this.flakes) {
      p.life -= dt; p.vy += (p.kind === 'feather' ? 215 : 260) * dt;
      p.x += p.vx * dt; p.y += p.vy * dt; p.angle += 4 * dt;
    }
    this.flakes = this.flakes.filter(p => p.life > 0);
  }

  shadow(x, y, radius, alpha) {
    const ctx = this.ctx;
    ctx.fillStyle = 'rgba(89,66,39,' + alpha + ')';
    ctx.beginPath(); ctx.ellipse(x, y, radius, radius * .12, -.015, 0, Math.PI * 2); ctx.fill();
  }

  trailSign(x, y, text, direction) {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(x, y);
    const w = direction === 'down' ? 63 : 62;
    ctx.fillStyle = '#244b3d'; ctx.lineJoin = 'round';
    const outline = new Path2D('M-30 -11H24L31 -4V5L24 11H-30Q-32 11 -32 9V-9Q-32 -11 -30 -11Z');
    ctx.strokeStyle = '#f5d892'; ctx.lineWidth = 3; ctx.stroke(outline); ctx.fill(outline);
    ctx.strokeStyle = '#ffd07a'; ctx.lineWidth = 1.8; ctx.lineCap = 'round';
    ctx.stroke(new Path2D(direction === 'down' ? 'M-20 -5V5M-24 1L-20 5L-16 1' : 'M-20 5V-5M-24 -1L-20 -5L-16 -1'));
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff0c8';
    ctx.font = 'bold 12px Menlo, Consolas, monospace'; ctx.fillText(text, 5, .5, w - 20);
    ctx.restore();
  }

  drawRun(run, gateX) {
    const ctx = this.ctx;
    const t = run.time;
    const farmerX = Math.max(53, run.playerX - 60 - run.gap * 3.4);
    const nearby = run.hazards.find(obstacle => Math.abs(obstacle.x - farmerX) < 95);
    const dodge = nearby ? nearby.kind === 'knife' ? 'duck' : 'jump' : null;
    const strideLift = dodge === 'jump' ? Math.cos((nearby.x - farmerX) / 95 * Math.PI / 2) * (nearby.height + 10) : 0;
    if (gateX < 1320) {
      ctx.save(); ctx.translate(gateX, 550); ctx.transform(1, 0, -.35, 1, 0, 0);
      for (let row = 0; row < 8; row++) {
        ctx.fillStyle = '#fce1a0'; ctx.fillRect(-12, row * 8, 24, 8);
        ctx.fillStyle = '#637851'; ctx.fillRect(row % 2 ? -12 : 0, row * 8, 12, 8);
      }
      ctx.restore();
    }
    for (const patch of run.coverPatches) Hazards.cornCover(ctx, patch.x - patch.width / 2, run.ground, patch.width, t, false);
    this.shadow(farmerX, 551, 50, .22);
    // Dust at the boots shows whether Bell is settling into a run or sprinting.
    ctx.fillStyle = '#dba456';
    for (let i = 0; i < 4; i++) {
      const phase = (t * (run.farmerSprint ? 3 : 1.7) + i / 4) % 1;
      ctx.globalAlpha = (1 - phase) * .7;
      ctx.beginPath(); ctx.ellipse(farmerX - 27 - phase * 60, 549 - 12 * Math.sin(Math.PI * phase), 4 + phase * 4, 2.2, 0, 0, 7); ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.save(); ctx.translate(farmerX, 550 - strideLift);
    ctx.rotate(run.farmerSearching > 0 ? 0 : run.farmerSprint ? .14 : .077);
    Cast.farmer(ctx, 0, 0, .96, { time: t * (run.farmerSprint ? 1.35 : 1) + .18, mode: run.farmerSearching > 0 ? 'search' : 'run', dodge });
    ctx.restore();
    if (run.farmerSearching > 0 || run.farmerSprint) {
      ctx.save(); ctx.translate(farmerX + 39, 365 - strideLift + Math.sin(t * 5) * 2);
      ctx.rotate(.10); ctx.fillStyle = '#ffedbf'; ctx.strokeStyle = '#384d3a'; ctx.lineWidth = 2.4;
      const puff = new Path2D('M-15 -14Q-11 -20 5 -18Q20 -17 19 -6V3Q18 11 3 10L-9 17L-7 10Q-18 9 -17 -2Z');
      ctx.fill(puff); ctx.stroke(puff);
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#a7482e'; ctx.font = 'bold 24px Georgia, serif';
      ctx.fillText(run.farmerSearching > 0 ? '?' : '!', 1, -2); ctx.restore();
    }
    for (const item of run.pickups) {
      if (item.x < -35 || item.x > 1320) continue;
      const bob = Math.sin(t * 4 + item.worldX * .009) * 2.2;
      ctx.save(); ctx.translate(item.x, item.y + bob);
      const pumpkin = item.kind === 'pumpkin';
      // A parchment rim separates a reward from the scenery at every parallax position.
      ctx.fillStyle = pumpkin ? '#fce3a1' : '#ffdf8e';
      ctx.beginPath(); ctx.ellipse(0, 0, pumpkin ? 27 : 14, pumpkin ? 25 : 19, -.16, 0, 7); ctx.fill();
      ctx.scale(pumpkin ? .94 : .73, pumpkin ? .94 : .73); Hazards.draw(ctx, item.kind, 0, 0, t);
      ctx.restore();
    }
    for (const obstacle of run.hazards) {
      if (obstacle.x < -90 || obstacle.x > 1370) continue;
      this.shadow(obstacle.x, 551, obstacle.kind === 'knife' ? 39 : 49, obstacle.kind === 'knife' ? .13 : .23);
      if (obstacle.kind === 'knife') {
        ctx.save(); ctx.translate(obstacle.x + 70, obstacle.y - 23);
        ctx.strokeStyle = '#986c42'; ctx.lineWidth = 2; ctx.lineCap = 'round';
        ctx.stroke(new Path2D('M1 -5H22 M9 0H36 M0 6H15')); ctx.restore();
      }
      Hazards.draw(ctx, obstacle.kind, obstacle.x, obstacle.y, t);
      if (obstacle.x > run.playerX + 115 && obstacle.x < 1227) {
        const knife = obstacle.kind === 'knife';
        this.trailSign(obstacle.x, obstacle.y - obstacle.height - (obstacle.kind === 'oven' ? 53 : 29), knife ? 'DUCK' : 'JUMP', knife ? 'down' : 'up');
      }
    }
    this.shadow(run.playerX, 552, 58 - run.lift * .13, .27 - run.lift * .00075);
    ctx.save();
    if (run.invulnerable > 0 && Math.floor(run.invulnerable * 13) % 2 === 0) ctx.globalAlpha = .64;
    Cast.turkey(ctx, run.playerX, run.ground - run.lift, run.pose === 'duck' ? 1 : 1.11,
      { time: t, mode: run.pose, shield: run.shield, hit: Math.max(0, (run.invulnerable - 1.15) * 2.5) });
    ctx.restore();
    for (const patch of run.coverPatches) {
      Hazards.cornCover(ctx, patch.x - patch.width / 2, run.ground, patch.width, t, true);
      if (!patch.used && patch.x > run.playerX + 65 && patch.x < 1225) this.trailSign(patch.x, 429, 'HIDE', 'down');
    }
    this.drawFeedback();
  }

  drawFeedback() {
    const ctx = this.ctx;
    for (const p of this.flakes) {
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.angle); ctx.globalAlpha = Math.min(1, p.life / p.full * 2);
      ctx.fillStyle = p.kind === 'dust' ? '#cf9c58' : p.kind === 'spark' ? '#fff2ad' : p.color;
      if (p.kind === 'feather') Letterpress.quill(ctx, -8, -8, 16, p.color, '#76553a');
      else if (p.kind === 'spark') ctx.fill(new Path2D('M0 -5L1 -1L5 0L1 1L0 5L-1 1L-5 0L-1 -1Z'));
      else { ctx.beginPath(); ctx.ellipse(0, 0, 5, 2, 0, 0, 7); ctx.fill(); }
      ctx.restore();
    }
    if (this.toast) {
      const tag = this.toast;
      ctx.save(); ctx.translate(tag.x, tag.y - (1.1 - tag.life) * 17);
      ctx.rotate(-.035); ctx.globalAlpha = Math.min(1, tag.life * 4);
      ctx.font = 'bold italic 19px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const w = ctx.measureText(tag.text).width / 2 + 12;
      ctx.fillStyle = '#fbe6b3'; ctx.fillRect(-w - 2, -15, w * 2 + 4, 30);
      ctx.fillStyle = tag.color; ctx.fillRect(-w, -13, w * 2, 26); ctx.fillStyle = '#fff2d0'; ctx.fillText(tag.text, 0, 1);
      ctx.restore();
    }
  }

  paint(run, illustrationClock) {
    const ctx = this.ctx;
    ctx.save(); ctx.setTransform(this.sx, 0, 0, this.sy, 0, 0);
    const playing = run.mode === 'run' || run.mode === 'paused';
    if (playing && this.shake > 0) ctx.translate(Math.sin(run.time * 92) * this.shake * 5, Math.cos(run.time * 70) * this.shake * 3);
    const mode = playing ? 'run' : run.mode;
    const clock = playing ? run.time : illustrationClock;
    const gateX = run.playerX + (run.goal - run.distance) * run.pixelsPerMetre;
    County.draw(ctx, { scene: mode, time: clock, scroll: playing ? run.scroll : 0,
      leg: mode === 'escaped' ? 2 : playing ? run.leg : 0, gateX });
    if (playing) this.drawRun(run, gateX);
    else StoryScenes.draw(ctx, mode, clock);
    ctx.restore();
  }
}
