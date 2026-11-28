// A pocket orchestra of triangle plucks, a bell and a low comic bassoon.
class BarnBand {
  constructor(muted = false) {
    this.muted = muted;
    this.context = null;
    this.lastCorn = 0;
    this.cornStep = 0;
  }

  unlock() {
    if (this.muted) return;
    try {
      if (!this.context) {
        this.context = new AudioContext();
        this.bus = this.context.createGain();
        this.bus.gain.value = 0.23;
        this.bus.connect(this.context.destination);
      }
      if (this.context.state === 'suspended') this.context.resume().catch(() => {});
    } catch {
      this.context = null;
    }
  }

  mute(value) {
    this.muted = value;
    if (!value) this.unlock();
    if (this.bus) this.bus.gain.setTargetAtTime(value ? 0 : 0.23, this.context.currentTime, 0.012);
  }

  note(hz, endHz, offset, duration, shape = 'triangle', loudness = 0.48) {
    if (this.muted || !this.context || this.context.state !== 'running') return;
    const oscillator = this.context.createOscillator();
    const envelope = this.context.createGain();
    const start = this.context.currentTime + offset;
    oscillator.type = shape;
    oscillator.frequency.setValueAtTime(hz, start);
    oscillator.frequency.exponentialRampToValueAtTime(endHz, start + duration);
    envelope.gain.setValueAtTime(0.0001, start);
    envelope.gain.exponentialRampToValueAtTime(loudness, start + 0.009);
    envelope.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(envelope);
    envelope.connect(this.bus);
    oscillator.onended = () => { oscillator.disconnect(); envelope.disconnect(); };
    oscillator.start(start);
    oscillator.stop(start + duration + 0.02);
  }

  play(cue) {
    if (this.muted || !this.context) return;
    if (cue === 'corn') {
      if (this.context.currentTime - this.lastCorn > 0.7) this.cornStep = 0;
      const hz = [392, 494, 587, 784][this.cornStep++ % 4];
      this.note(hz, hz * 1.01, 0, 0.16, 'sine', 0.55);
      this.lastCorn = this.context.currentTime;
      return;
    }
    const tunes = {
      start: [294, 392, 494], shield: [494, 659, 784], near: [587, 784],
      leg: [392, 494, 587], escaped: [392, 494, 587, 784, 988],
      caught: [311, 233, 147], block: [784, 494], farmer: [196, 185], hide: [523, 392, 659],
    };
    if (tunes[cue]) {
      tunes[cue].forEach((hz, i) => this.note(hz, hz * 0.995, i * 0.092, 0.23));
    } else if (cue === 'jump') {
      this.note(185, 510, 0, 0.17, 'triangle');
    } else if (cue === 'duck') {
      this.note(240, 105, 0, 0.1, 'triangle', 0.25);
    } else if (cue === 'hit') {
      this.note(160, 50, 0, 0.25, 'sawtooth', 0.29);
      this.note(268, 115, 0.05, 0.18);
    }
  }
}
