// Sound, synthesized with Web Audio: no audio files. Starts only after a
// visitor gesture, and one toggle (HUM) silences all of it.
(() => {
  let ctx = null;
  let hum = null;
  let lastDrop = 0;
  let calm = false;   // the floor is fully refined: the office air stays off
  let on = localStorage.getItem('hum') !== 'off';

  function audio() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  // Office air: low brown noise plus the faint 120 Hz buzz of fluorescent tubes.
  function startHum() {
    if (hum || !on || calm) return;
    const c = audio();
    if (!c) return;
    const len = c.sampleRate * 4;
    const buf = c.createBuffer(1, len, c.sampleRate);
    const d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
      d[i] = last * 3.5;
    }
    const noise = c.createBufferSource();
    noise.buffer = buf;
    noise.loop = true;
    const lp = c.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 380;
    const out = c.createGain();
    out.gain.value = 0;
    const tubes = [[120, 0.006], [240, 0.0025]].map(([f, g]) => {
      const o = c.createOscillator();
      const og = c.createGain();
      o.frequency.value = f;
      og.gain.value = g;
      o.connect(og).connect(out);
      o.start();
      return o;
    });
    noise.connect(lp).connect(out);
    out.connect(c.destination);
    noise.start();
    out.gain.linearRampToValueAtTime(0.11, c.currentTime + 1.6);
    hum = { out, sources: [noise, ...tubes] };
  }

  function stopHum(fade = 0.12) {
    if (!hum) return;
    const h = hum;
    hum = null;
    h.out.gain.cancelScheduledValues(ctx.currentTime);
    h.out.gain.setTargetAtTime(0, ctx.currentTime, fade);
    setTimeout(() => h.sources.forEach((s) => s.stop()), fade * 6000);
  }

  function burst(dur, freq, gain) {
    if (!on || !ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    const n = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, n, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = freq;
    bp.Q.value = 1.3;
    const g = ctx.createGain();
    g.gain.setValueAtTime(gain, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    src.connect(bp).connect(g).connect(ctx.destination);
    src.start(now);
  }

  function tone(freq, dur, gain) {
    if (!on || !ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.frequency.value = freq;
    g.gain.setValueAtTime(gain, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    o.connect(g).connect(ctx.destination);
    o.start(now);
    o.stop(now + dur);
  }

  window.Sound = {
    get on() { return on; },
    start() { if (audio() && on) startHum(); },
    toggle() {
      on = !on;
      localStorage.setItem('hum', on ? 'on' : 'off');
      if (on) { audio(); startHum(); } else stopHum();
      return on;
    },
    key() { burst(0.012, 3200, 0.1); },
    select() { tone(360, 0.08, 0.12); burst(0.02, 1800, 0.05); },
    refine() { [520, 660, 880].forEach((f, i) => setTimeout(() => tone(f, 0.09, 0.07), i * 70)); },
    // A digit lands in its bin: a short plink, at most one every 45 ms so a cluster patters instead of buzzing.
    drop() {
      const t = performance.now();
      if (t - lastDrop < 45) return;
      lastDrop = t;
      tone(300 + Math.random() * 180, 0.05, 0.05);
    },
    // The bin takes the last digit and closes.
    bin() { tone(150, 0.2, 0.12); burst(0.05, 500, 0.08); },
    // Everything is refined: the hum fades out over a few seconds and stays off. Clicks still sound.
    quiet() { calm = true; stopHum(0.8); },
  };
})();
