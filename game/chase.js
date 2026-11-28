/* The complete chase simulation. Rendering, input and sound live elsewhere. */
class ThanksgivingChase {
  constructor(seed = 0x6b1e7) {
    this.goal = 1800;
    this.pixelsPerMetre = 32;
    this.ground = 550;
    this.playerX = 380;
    this.start(seed);
    this.mode = 'title';
  }

  start(seed = this.seed) {
    this.seed = (Number(seed) >>> 0) || 0x6b1e7;
    this._randomState = this.seed;
    this.mode = 'run';
    this.distance = 0;
    this.score = 0;
    this.corn = 0;
    this.nearMisses = 0;
    this.lives = 3;
    this.shield = false;
    this.gap = 62;
    this.leg = 0;
    this.speed = 320;
    this.scroll = 0;
    this.time = 0;
    this.lift = 0;
    this.pose = 'run';
    this.invulnerable = 0;
    this.farmerSprint = false;
    this.farmerSearching = 0;
    this.hides = 0;
    this.hazards = [];
    this.pickups = [];
    this.coverPatches = [{ worldX: 1120, x: 1120, width: 210, used: false, duckTime: 0 }];
    this._events = [];
    this._velocity = 0;
    this._jumpBuffer = 0;
    this._duckHeld = false;
    this._nextWave = 1680;
    this._wave = 0;
    this._cookoutStep = 0;
    this._bonusScore = 0;
    this._addCornTrail(780, 510, 5, 62);
  }

  jump() {
    if (this.mode !== 'run') return;
    this._jumpBuffer = 0.14;
    this._duckHeld = false;
    if (this.lift === 0) this._beginJump();
  }

  duck(held) {
    const wasHeld = this._duckHeld;
    this._duckHeld = Boolean(held);
    if (this.mode !== 'run') return;
    this._updatePose();
    if (held && !wasHeld && this.lift === 0) this._event('duck');
  }

  pause() {
    if (this.mode === 'run') {
      this.mode = 'paused';
      this._duckHeld = false;
    } else if (this.mode === 'paused') {
      this.mode = 'run';
    }
    this._updatePose();
  }

  step(dt) {
    if (this.mode !== 'run' || !Number.isFinite(dt) || dt <= 0) return;
    // Small internal steps preserve collision detection through a dropped frame.
    let remaining = Math.min(dt, 0.25);
    while (remaining > 0.000001 && this.mode === 'run') {
      const slice = Math.min(remaining, 1 / 120);
      this._advance(slice);
      remaining -= slice;
    }
  }

  drainEvents() {
    const events = this._events;
    this._events = [];
    return events;
  }

  _random() {
    let value = this._randomState;
    value ^= value << 13;
    value ^= value >>> 17;
    value ^= value << 5;
    this._randomState = value >>> 0;
    return this._randomState / 4294967296;
  }

  _event(type, detail = {}) {
    this._events.push({ type, x: this.playerX, y: this.ground - this.lift - 60, ...detail });
  }

  _beginJump() {
    this._velocity = 710;
    this.lift = 0.01;
    this._jumpBuffer = 0;
    this.pose = 'jump';
    this._event('jump');
  }

  _updatePose() {
    this.pose = this.lift > 0 ? 'jump' : this._duckHeld ? 'duck' : 'run';
  }

  _advance(dt) {
    this.time += dt;
    this.speed = 320 + 70 * Math.min(1, this.distance / this.goal);
    const movement = this.speed * dt;
    this.scroll += movement;
    this.distance = Math.min(this.goal, this.scroll / this.pixelsPerMetre);
    this.invulnerable = Math.max(0, this.invulnerable - dt);
    this.farmerSearching = Math.max(0, this.farmerSearching - dt);
    this._jumpBuffer = Math.max(0, this._jumpBuffer - dt);

    if (this.lift > 0) {
      // Holding duck in the air trades height for a precise, quicker landing.
      this._velocity -= (this._duckHeld ? 2700 : 1720) * dt;
      this.lift = Math.max(0, this.lift + this._velocity * dt);
      if (this.lift === 0) {
        this._velocity = 0;
        if (this._jumpBuffer > 0) this._beginJump();
      }
    }
    this._updatePose();

    const nextLeg = Math.min(2, Math.floor(this.distance / 600));
    if (nextLeg !== this.leg) {
      this.leg = nextLeg;
      this._event('leg', { leg: this.leg });
    }

    const sprint = this.farmerSearching === 0 && this.time % 26 >= 20;
    if (sprint && !this.farmerSprint) this._event('farmer', { message: 'The farmer is sprinting!' });
    this.farmerSprint = sprint;
    const pursuit = this.farmerSearching > 0 ? 0 : sprint ? 1.7 : 0.35;
    this.gap = Math.max(0, this.gap - dt * pursuit);

    while (this._nextWave < this.scroll + 1550 && this._nextWave / this.pixelsPerMetre < this.goal - 19) {
      this._spawnWave();
    }
    this._moveAndCollect();
    this._checkHazards();
    this._checkCornCover(dt);
    this.hazards = this.hazards.filter(hazard => hazard.x > -180);
    this.pickups = this.pickups.filter(pickup => pickup.x > -80 && !pickup.collected);
    this.coverPatches = this.coverPatches.filter(patch => patch.x + patch.width / 2 > -80);
    this.score = Math.floor(this.distance * 2) + this._bonusScore;

    if (this.lives <= 0 || this.gap <= 0) {
      this.mode = 'caught';
      this._duckHeld = false;
      this._event('caught');
    } else if (this.distance >= this.goal) {
      this.mode = 'escaped';
      this._duckHeld = false;
      this._bonusScore += this.lives * 350;
      this.score = Math.floor(this.distance * 2) + this._bonusScore;
      this._event('escaped');
    }
  }

  _addCornTrail(startX, y, count, spacing = 56) {
    for (let index = 0; index < count; index++) {
      this.pickups.push({ kind: 'corn', worldX: startX + index * spacing, x: startX + index * spacing - this.scroll, y });
    }
  }

  _spawnWave() {
    const worldX = this._nextWave;
    const difficulty = Math.min(1, worldX / (this.goal * this.pixelsPerMetre));
    const stage = Math.min(2, Math.floor(worldX / (600 * this.pixelsPerMetre)));
    // A fixed opening teaches jump, then duck, then the pumpkin shield.
    const opening = ['hay', 'oven', 'knife', 'hay', 'knife'];
    let kind = opening[this._wave];
    if (!kind) {
      const roll = this._random();
      kind = roll < 0.4 ? 'knife' : roll < (stage === 1 ? 0.86 : 0.72) ? 'oven' : 'hay';
    }
    const lastCookoutHazard = this._cookoutStep === 1;
    if (lastCookoutHazard) {
      kind = 'knife';
      this._cookoutStep = 2;
    } else if (this._cookoutStep === 0 && worldX >= 14000) {
      kind = 'oven';
      this._cookoutStep = 1;
    }

    const knife = kind === 'knife';
    const width = knife ? 124 : kind === 'oven' ? 84 : 78;
    const height = knife ? 40 : kind === 'oven' ? 82 : 54;
    const y = knife ? 482 : this.ground;
    this.hazards.push({
      kind, worldX, x: worldX - this.scroll, width, height, y,
      passed: false, hit: false, clearance: Infinity,
    });

    if (knife) {
      this._addCornTrail(worldX - 110, 520, 4, 68);
    } else {
      // A corn arc tells the player where to jump before the first oven arrives.
      this.pickups.push(
        { kind: 'corn', worldX: worldX - 95, x: worldX - 95 - this.scroll, y: 444 },
        { kind: 'corn', worldX, x: worldX - this.scroll, y: 410 },
        { kind: 'corn', worldX: worldX + 95, x: worldX + 95 - this.scroll, y: 444 },
      );
    }

    if (this._wave % 7 === 2 || lastCookoutHazard) {
      // The close oven-and-knife double has a shield waiting after the blade.
      const pumpkinX = worldX + (lastCookoutHazard ? 232 : 315);
      this.pickups.push({ kind: 'pumpkin', worldX: pumpkinX, x: pumpkinX - this.scroll, y: 510 });
    } else {
      this._addCornTrail(worldX + 300, 510, 2, 62);
    }

    // Every pattern leaves enough ground for the longest jump and its landing.
    const spacing = 930 - 230 * difficulty + this._random() * 160;
    const nextSpacing = this._cookoutStep === 1 ? 520 : spacing;
    // A stand is a deliberate choice after landing, with time to jump again.
    // The short oven/knife sequence never receives a stand.
    if (this._wave % 4 === 0 && nextSpacing >= 760) {
      const coverX = worldX + nextSpacing / 2;
      this.coverPatches.push({ worldX: coverX, x: coverX - this.scroll, width: 210, used: false, duckTime: 0 });
    }
    this._nextWave += nextSpacing;
    this._wave++;
  }

  _checkCornCover(dt) {
    for (const patch of this.coverPatches) {
      patch.x = patch.worldX - this.scroll;
      if (patch.used) continue;
      const inside = Math.abs(patch.x - this.playerX) <= patch.width / 2 - 26;
      const hiding = inside && this.lift === 0 && this.pose === 'duck';
      patch.duckTime = hiding ? patch.duckTime + dt : 0;
      if (patch.duckTime >= 0.2) {
        patch.used = true;
        this.hides++;
        this._bonusScore += 200;
        this.gap = Math.min(100, this.gap + 6);
        this.farmerSearching = 2.6;
        this.farmerSprint = false;
        this._event('hide', { x: patch.x, y: this.ground - 105, bonus: 200, lead: 6 });
      }
    }
  }

  _moveAndCollect() {
    const feet = this.ground - this.lift;
    const bodyHeight = this.pose === 'duck' ? 44 : 98;
    for (const pickup of this.pickups) {
      pickup.x = pickup.worldX - this.scroll;
      const radius = pickup.kind === 'pumpkin' ? 23 : 18;
      const inReach = Math.abs(pickup.x - this.playerX) < 32 + radius;
      const inHeight = pickup.y + radius > feet - bodyHeight && pickup.y - radius < feet;
      if (!pickup.collected && inReach && inHeight) {
        pickup.collected = true;
        if (pickup.kind === 'corn') {
          this.corn++;
          this._bonusScore += 40;
          this.gap = Math.min(100, this.gap + 0.12);
          this._event('corn', { x: pickup.x, y: pickup.y });
        } else {
          const recoveredLife = this.shield && this.lives < 3;
          if (recoveredLife) this.lives++;
          this.shield = true;
          this.gap = Math.min(100, this.gap + 2);
          this._bonusScore += 150;
          this._event('shield', { x: pickup.x, y: pickup.y, recoveredLife });
        }
      }
    }
  }

  _checkHazards() {
    const feet = this.ground - this.lift;
    const head = feet - (this.pose === 'duck' ? 44 : 98);
    for (const hazard of this.hazards) {
      hazard.x = hazard.worldX - this.scroll;
      const horizontalOverlap = Math.abs(hazard.x - this.playerX) < hazard.width / 2 - 5 + 26;
      const top = hazard.y - hazard.height + 5;
      const bottom = hazard.y - 5;
      const verticalOverlap = feet - 8 > top && head < bottom;
      if (horizontalOverlap && !hazard.hit) {
        const clearance = feet - 8 <= top ? top - (feet - 8) : head - bottom;
        if (!verticalOverlap) hazard.clearance = Math.min(hazard.clearance, clearance);
        if (verticalOverlap && this.invulnerable === 0) this._takeHit(hazard);
      }

      if (!hazard.passed && hazard.x + hazard.width / 2 < this.playerX - 26) {
        hazard.passed = true;
        if (!hazard.hit && Number.isFinite(hazard.clearance)) {
          this._bonusScore += 25;
          this.gap = Math.min(100, this.gap + 0.15);
          if (hazard.clearance <= 36) {
            this.nearMisses++;
            this._bonusScore += 125;
            this.gap = Math.min(100, this.gap + 0.65);
            this._event('near', { x: hazard.x + 25, y: this.ground - 130, kind: hazard.kind });
          }
        }
      }
    }
  }

  _takeHit(hazard) {
    hazard.hit = true;
    this.invulnerable = 1.55;
    if (this.shield) {
      this.shield = false;
      this._event('block', { kind: hazard.kind });
    } else {
      this.lives--;
      this.gap = Math.max(0, this.gap - 20);
      this._event('hit', { kind: hazard.kind });
    }
  }
}
