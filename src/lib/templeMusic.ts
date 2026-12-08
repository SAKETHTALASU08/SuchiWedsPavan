/*
 * Wedding ambience generated in the browser: tanpura drone, a slow veena-style
 * melody in raga Mohanam and an occasional temple bell. No audio files.
 */

const SA = 146.83; // D3
const ratio = (semitones: number) => SA * 2 ** (semitones / 12);

// Mohanam: S R2 G3 P D2 (semitones above the upper Sa)
const S = 12, R = 14, G = 16, P = 19, D = 21, HS = 24, HR = 26, HG = 28;

// [note, beats]; each line is one phrase followed by a breath
const MELODY: [number, number][][] = [
  [[G, 1], [P, 1], [D, 1], [HS, 3]],
  [[HS, 1], [D, 1], [P, 2], [G, 1], [P, 3]],
  [[G, 1], [R, 1], [S, 2], [R, 1], [G, 3]],
  [[P, 1], [D, 1], [HS, 1], [HR, 1], [HG, 2], [HR, 1], [HS, 3]],
  [[D, 1], [HS, 1], [D, 1], [P, 1], [G, 2], [R, 1], [S, 4]],
];
const BEAT = 0.62; // seconds
const DRONE = [7, 12, 12, 0]; // Pa, Sa, Sa, low Sa
const DRONE_STEP = 1.15;

/* Karplus-Strong plucked string: a noise burst fed back through a soft filter */
function pluckBuffer(ctx: BaseAudioContext, freq: number, seconds: number, sustain: number, brightness: number) {
  const rate = ctx.sampleRate;
  const period = Math.round(rate / freq);
  const buffer = ctx.createBuffer(1, Math.floor(rate * seconds), rate);
  const out = buffer.getChannelData(0);
  const line = new Float32Array(period);
  let prev = 0;
  for (let i = 0; i < period; i++) {
    prev += brightness * (Math.random() * 2 - 1 - prev);
    line[i] = prev;
  }
  const mean = line.reduce((a, b) => a + b, 0) / period;
  let peak = 0;
  for (let i = 0; i < period; i++) peak = Math.max(peak, Math.abs((line[i] -= mean)));
  for (let i = 0; i < period; i++) line[i] /= peak || 1;
  for (let i = 0; i < out.length; i++) {
    const j = i % period;
    out[i] = line[j];
    line[j] = sustain * 0.5 * (line[j] + line[(j + 1) % period]);
  }
  const fade = Math.floor(rate * 0.2);
  for (let i = 0; i < fade; i++) out[out.length - 1 - i] *= i / fade;
  return buffer;
}

/* Synthetic hall echo */
function hall(ctx: BaseAudioContext) {
  const rate = ctx.sampleRate;
  const impulse = ctx.createBuffer(2, rate * 2.5, rate);
  for (let c = 0; c < 2; c++) {
    const data = impulse.getChannelData(c);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 3;
  }
  const convolver = ctx.createConvolver();
  convolver.buffer = impulse;
  return convolver;
}

/* Returns a scheduler: call it with a time horizon to queue notes up to then */
export function composeTempleMusic(ctx: BaseAudioContext, output: AudioNode) {
  const dry = ctx.createGain();
  const wet = ctx.createGain();
  dry.gain.value = 0.8;
  wet.gain.value = 0.28;
  const reverb = hall(ctx);
  dry.connect(output);
  dry.connect(reverb).connect(wet).connect(output);

  const cache = new Map<string, AudioBuffer>();
  const pluck = (semi: number, at: number, level: number, drone: boolean) => {
    const key = `${semi}-${drone}`;
    let buffer = cache.get(key);
    if (!buffer) {
      buffer = drone
        ? pluckBuffer(ctx, ratio(semi), 4.5, 0.998, 0.35)
        : pluckBuffer(ctx, ratio(semi), 3, 0.996, 0.55);
      cache.set(key, buffer);
    }
    const source = ctx.createBufferSource();
    const gain = ctx.createGain();
    source.buffer = buffer;
    gain.gain.value = level;
    source.connect(gain).connect(dry);
    source.start(at);
  };

  const bell = (at: number) => {
    // Inharmonic partials give the metallic temple-bell colour
    [1, 2.76, 5.4].forEach((partial, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = ratio(HS) * partial;
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.exponentialRampToValueAtTime(0.05 / (i + 1), at + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + 4 / (i + 1));
      osc.connect(gain).connect(dry);
      osc.start(at);
      osc.stop(at + 4.2);
    });
  };

  let droneAt = ctx.currentTime + 0.1;
  let droneIndex = 0;
  let melodyAt = ctx.currentTime + DRONE_STEP * 4; // drone alone first
  let phrase = 0;

  return (until: number) => {
    while (droneAt < until) {
      pluck(DRONE[droneIndex % DRONE.length], droneAt, 0.16, true);
      droneIndex++;
      droneAt += DRONE_STEP;
    }
    while (melodyAt < until) {
      if (phrase % MELODY.length === 0) bell(melodyAt);
      for (const [note, beats] of MELODY[phrase % MELODY.length]) {
        pluck(note, melodyAt, 0.3, false);
        melodyAt += beats * BEAT;
      }
      melodyAt += BEAT * 2;
      phrase++;
    }
  };
}

export function createTempleMusic() {
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const ctx = new AudioCtx();
  const master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);
  const schedule = composeTempleMusic(ctx, master);
  let timer: number | undefined;
  let playing = false;

  const fadeTo = (level: number, seconds: number) => {
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
    master.gain.linearRampToValueAtTime(level, ctx.currentTime + seconds);
  };
  const tick = () => schedule(ctx.currentTime + 1.5);
  const run = () => {
    void ctx.resume();
    window.clearInterval(timer);
    tick();
    timer = window.setInterval(tick, 400);
    fadeTo(1.9, 1.2);
  };
  const halt = () => {
    window.clearInterval(timer);
    fadeTo(0, 0.4);
    window.setTimeout(() => {
      if (!playing || document.hidden) void ctx.suspend();
    }, 500);
  };
  // Go quiet when the guest switches apps or locks the phone
  const onVisibility = () => {
    if (!playing) return;
    if (document.hidden) halt();
    else run();
  };
  document.addEventListener("visibilitychange", onVisibility);

  return {
    start() {
      playing = true;
      run();
    },
    stop() {
      playing = false;
      halt();
    },
    dispose() {
      document.removeEventListener("visibilitychange", onVisibility);
      window.clearInterval(timer);
      void ctx.close();
    },
  };
}
