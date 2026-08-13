let ctx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function tone(freq: number, duration: number, type: OscillatorType = "sine", gain = 0.08, delay = 0) {
  const c = getCtx();
  if (!c) return;
  const start = c.currentTime + delay;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  g.gain.setValueAtTime(0, start);
  g.gain.linearRampToValueAtTime(gain, start + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(g).connect(c.destination);
  osc.start(start);
  osc.stop(start + duration + 0.02);
}

export const sounds = {
  click: () => tone(420, 0.08, "triangle", 0.06),
  reveal: () => {
    tone(220, 0.12, "sawtooth", 0.05);
    tone(330, 0.12, "sawtooth", 0.05, 0.05);
  },
  win: () => {
    tone(523, 0.14, "triangle", 0.08);
    tone(659, 0.14, "triangle", 0.08, 0.12);
    tone(784, 0.22, "triangle", 0.08, 0.24);
  },
  lose: () => {
    tone(220, 0.2, "sawtooth", 0.07);
    tone(165, 0.3, "sawtooth", 0.07, 0.15);
  },
  draw: () => tone(330, 0.18, "sine", 0.06),
};