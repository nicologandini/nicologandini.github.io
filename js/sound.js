// Sound, synthesized with Web Audio: no audio files. Starts only after a
// visitor gesture, and one toggle (HUM) silences all of it.
(() => {
  let ctx = null;
  let hum = null;
  let lastDrop = 0;
  let calm = false;   // the floor is fully refined: the background chord stays off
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

  // Background: a quiet chord from an old synth on a worn cassette. Soft low triangles in detuned pairs
  // (D minor 7) through a gentle low-pass; the tape wobbles a few cents and the chord swells slowly.
  // No noise and no high notes, so it sits under the page instead of on top of it.
  function startHum() {
    if (hum || !on || calm) return;
    const c = audio();
    if (!c) return;
    const out = c.createGain();
    out.gain.value = 0;
    const lp = c.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 900;
    lp.connect(out).connect(c.destination);
    const level = c.createGain();   // the swell: 0.7 ± 0.3, about 9 s a breath
    level.gain.value = 0.7;
    level.connect(lp);
    const breath = c.createOscillator();
    breath.frequency.value = 0.11;
    const breathDepth = c.createGain();
    breathDepth.gain.value = 0.3;
    breath.connect(breathDepth).connect(level.gain);
    const wow = c.createOscillator();   // tape wow: every voice bends together by ±6 cents
    wow.frequency.value = 0.35;
    const wowDepth = c.createGain();
    wowDepth.gain.value = 6;
    wow.connect(wowDepth);
    const voices = [146.83, 220, 261.63, 349.23].flatMap((f) => [-4, 4].map((cents) => {
      const o = c.createOscillator();
      o.type = 'triangle';
      o.frequency.value = f;
      o.detune.value = cents;
      wowDepth.connect(o.detune);
      const g = c.createGain();
      g.gain.value = 0.09;
      o.connect(g).connect(level);
      o.start();
      return o;
    }));
    breath.start();
    wow.start();
    out.gain.linearRampToValueAtTime(0.055, c.currentTime + 2.5);   // about -44 dBFS: under the page, not on it
    hum = { out, sources: [breath, wow, ...voices] };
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
