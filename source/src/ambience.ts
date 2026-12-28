// Musique d'ambiance sous-marine ORIGINALE, composée et jouée en direct
// dans le navigateur (Web Audio). Aucun fichier externe, aucune redirection :
// le lecteur reste dans le site, y compris sur iPhone. Ce n'est pas l'OST
// de Simon Chylinski (lien gardé en crédit dans Sources) — une nappe
// lumineuse pensée pour le site : accords doux, arpèges aquatiques, bulles.
//
// Le contexte audio ne naît que dans le geste du tap (jamais d'autoplay),
// la pause suspend le contexte (reprise instantanée, sans coupure), et
// l'arrêt coupe le gain net avant de fermer le contexte.

const CHORDS: number[][] = [
  // Fréquences (Hz) — progression lumineuse en do majeur / la mineur
  [130.81, 196.0, 246.94, 329.63], // Cmaj7
  [110.0, 164.81, 261.63, 329.63], // Am7
  [87.31, 174.61, 220.0, 329.63], // Fmaj7
  [98.0, 196.0, 293.66, 392.0], // G
  [130.81, 196.0, 293.66, 392.0], // Cadd9
  [110.0, 220.0, 261.63, 392.0], // Am9
];
const ARP = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5]; // pentatonique aiguë

export interface Ambience {
  play: () => Promise<void>;
  pause: () => Promise<void>;
  stop: () => void;
  setVolume: (v: number) => void; // 0..1
  playing: () => boolean;
}

export function createAmbience(initialVolume = 0.7): Ambience {
  let ctx: AudioContext | null = null;
  let master: GainNode | null = null;
  let timers: number[] = [];
  let volume = initialVolume;
  let chordIndex = 0;
  let alive = false;

  function later(fn: () => void, ms: number) {
    const id = window.setTimeout(() => {
      timers = timers.filter((t) => t !== id);
      if (alive) fn();
    }, ms);
    timers.push(id);
  }

  function pad(freqs: number[], seconds: number) {
    if (!ctx || !master) return;
    const t = ctx.currentTime;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(620, t);
    filter.frequency.linearRampToValueAtTime(980, t + seconds * 0.5);
    filter.frequency.linearRampToValueAtTime(560, t + seconds);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.16, t + seconds * 0.35);
    gain.gain.linearRampToValueAtTime(0, t + seconds);
    filter.connect(gain).connect(master);
    for (const f of freqs) {
      for (const detune of [-4, 4]) {
        const osc = ctx.createOscillator();
        osc.type = "triangle";
        osc.frequency.value = f;
        osc.detune.value = detune;
        osc.connect(filter);
        osc.start(t);
        osc.stop(t + seconds + 0.1);
      }
    }
    // Racine grave douce, comme un courant profond
    const root = freqs[0];
    if (root) {
      const sub = ctx.createOscillator();
      sub.type = "sine";
      sub.frequency.value = root / 2;
      const subGain = ctx.createGain();
      subGain.gain.setValueAtTime(0, t);
      subGain.gain.linearRampToValueAtTime(0.1, t + seconds * 0.4);
      subGain.gain.linearRampToValueAtTime(0, t + seconds);
      sub.connect(subGain).connect(master);
      sub.start(t);
      sub.stop(t + seconds + 0.1);
    }
  }

  function pluck(freq: number, when = 0, level = 0.05) {
    if (!ctx || !master) return;
    const t = ctx.currentTime + when;
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.value = freq;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(level, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 2.4);
    osc.connect(gain).connect(master);
    // Écho aquatique
    const delay = ctx.createDelay(1);
    delay.delayTime.value = 0.42;
    const feedback = ctx.createGain();
    feedback.gain.value = 0.32;
    const wet = ctx.createGain();
    wet.gain.value = 0.35;
    gain.connect(delay).connect(feedback).connect(delay);
    delay.connect(wet).connect(master);
    osc.start(t);
    osc.stop(t + 2.6);
  }

  function bubble() {
    if (!ctx || !master) return;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = "sine";
    const base = 420 + Math.random() * 380;
    osc.frequency.setValueAtTime(base, t);
    osc.frequency.exponentialRampToValueAtTime(base * 1.9, t + 0.16);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.018, t + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
    osc.connect(gain).connect(master);
    osc.start(t);
    osc.stop(t + 0.3);
  }

  function scheduleChord() {
    const chord = CHORDS[chordIndex % CHORDS.length];
    chordIndex += 1;
    if (chord) pad(chord, 11);
    // Quelques notes d'arpège éparses pendant l'accord
    const notes = 3 + Math.floor(Math.random() * 3);
    for (let i = 0; i < notes; i += 1) {
      const f = ARP[Math.floor(Math.random() * ARP.length)];
      if (f) later(() => pluck(f, 0, 0.035 + Math.random() * 0.025), 600 + Math.random() * 8000);
    }
    later(scheduleChord, 9000);
  }

  function scheduleBubbles() {
    bubble();
    if (Math.random() < 0.5) later(bubble, 180 + Math.random() * 300);
    later(scheduleBubbles, 2600 + Math.random() * 5200);
  }

  return {
    async play() {
      if (!ctx) {
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) throw new Error("Web Audio non disponible");
        ctx = new AC();
        master = ctx.createGain();
        master.gain.value = 0;
        // Compresseur doux pour éviter toute pointe
        const comp = ctx.createDynamicsCompressor();
        master.connect(comp).connect(ctx.destination);
        alive = true;
        scheduleChord();
        later(scheduleBubbles, 1400);
      }
      await ctx.resume();
      if (master && ctx) {
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setTargetAtTime(volume * 0.9, ctx.currentTime, 0.6);
      }
    },
    async pause() {
      if (!ctx || !master) return;
      master.gain.setTargetAtTime(0, ctx.currentTime, 0.12);
      const c = ctx;
      window.setTimeout(() => {
        if (ctx === c && c.state === "running") void c.suspend();
      }, 350);
    },
    stop() {
      alive = false;
      for (const id of timers) window.clearTimeout(id);
      timers = [];
      if (ctx && master) {
        master.gain.setTargetAtTime(0, ctx.currentTime, 0.05);
        const c = ctx;
        window.setTimeout(() => void c.close().catch(() => undefined), 250);
      }
      ctx = null;
      master = null;
      chordIndex = 0;
    },
    setVolume(v: number) {
      volume = Math.min(1, Math.max(0, v));
      if (ctx && master && ctx.state === "running") {
        master.gain.setTargetAtTime(volume * 0.9, ctx.currentTime, 0.08);
      }
    },
    playing() {
      return !!ctx && ctx.state === "running";
    },
  };
}
