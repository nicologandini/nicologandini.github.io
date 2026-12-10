// The refinement field: drifting digits, a lens that swells the numbers under
// the pointer, and one "scary" cluster per project. Refining a cluster flies
// its digits into that project's bin.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const INK = '#c4f5ff';

  // Deterministic layout, so the clusters sit in the same places every visit.
  function seeded(seed) {
    return () => {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // opts: maxCell (largest digit cell in px), warm (digits fade in as the tube warms up),
  // onLayout(centers) after every layout, with each cluster's centre in field coordinates.
  function mount({ root, field, bins, refined, onPick, onHot, onPoint, onLayout, onLand = () => {}, maxCell = 52, warm = false }) {
    const canvas = document.createElement('canvas');
    canvas.className = 'mdr-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    // The canvas lives in the field, so it moves with it, and reaches down to the
    // bottom of the file so digits can fly into the bins.
    field.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    const count = bins.length;
    let dpr = 1, cell = 40;
    let digits = [], centers = [];
    let pointer = null, hot = -1, raf = 0, live = true;

    function layout() {
      const r = root.getBoundingClientRect();
      const f = field.getBoundingClientRect();
      const h = Math.max(field.clientHeight, r.bottom - f.top - field.clientTop); // canvas starts inside the field's top border
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(f.width * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${f.width}px`;
      canvas.style.height = `${h}px`;
      cell = Math.max(28, Math.min(maxCell, f.width / 20));
      const cols = Math.max(5, Math.floor(f.width / cell));
      const rows = Math.max(3, Math.floor((f.height - 8) / cell));
      const ox = (f.width - cols * cell) / 2 + cell / 2;
      const oy = (f.height - rows * cell) / 2 + cell / 2;

      // One cluster per project on a jittered grid, so clusters never pile up.
      const rand = seeded(23);
      const gx = Math.max(1, Math.round(Math.sqrt((count * cols) / rows)));
      const gy = Math.ceil(count / gx);
      centers = Array.from({ length: count }, (_, i) => {
        const cx = (((i % gx) + 0.25 + rand() * 0.5) / gx) * (cols - 1);
        const cy = ((Math.floor(i / gx) + 0.25 + rand() * 0.5) / gy) * (rows - 1);
        return { cx, cy, x: ox + cx * cell, y: oy + cy * cell };
      });

      digits = [];
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          let c = -1, best = 1.45;
          centers.forEach((k, i) => {
            const d = Math.hypot((x - k.cx) * 0.75, y - k.cy);
            if (d < best) { best = d; c = i; }
          });
          const born = warm ? performance.now() + Math.random() * 900 : 0;
          digits.push({ x: ox + x * cell, y: oy + y * cell, v: (Math.random() * 10) | 0, ph: Math.random() * 6.283, c, a: warm ? 0 : 1, fly: null, born });
        }
      }
      warm = false;   // only the first layout warms up; resizes redraw at full strength
      if (onLayout) onLayout(centers.map((k) => ({ x: k.x, y: k.y })), cell, oy);
      kick();
    }

    // Returns true while something is still moving that reduced motion must finish.
    function draw(now) {
      const t = now / 1000;
      const still = reduce.matches;
      const lens = 2 * (cell * 1.4) ** 2;
      let busy = false;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.font = `${Math.round(cell * 0.66)}px VT323, monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = INK;

      for (const d of digits) {
        const scary = d.c >= 0 && !refined.has(d.c);
        let x = d.x, y = d.y, s = 1, a = d.a;
        if (!still) {
          x += Math.sin(t * 0.7 + d.ph) * cell * 0.05;
          y += Math.cos(t * 0.6 + d.ph * 1.7) * cell * 0.05;
          if (scary) {
            x += Math.sin(t * 9 + d.ph * 3) * cell * 0.03;
            y += Math.cos(t * 11 + d.ph) * cell * 0.03;
          }
        }
        if (pointer && !d.fly) {
          const dx = x - pointer.x, dy = y - pointer.y;
          s += 1.15 * Math.exp(-(dx * dx + dy * dy) / lens);
        }
        // Scary clusters stand out at rest (touch has no lens) and breathe a little.
        if (scary) s *= 1.35 * (still ? 1 : 1 + 0.07 * Math.sin(t * 2.6 + d.c * 1.9));
        if (scary && d.c === hot) s *= 1.25 + (still ? 0 : 0.06 * Math.sin(t * 14 + d.ph));

        if (d.fly) {
          const f = d.fly;
          const p = Math.min(1, Math.max(0, Math.floor(((now - f.t0) / f.dur) * 8) / 8));   // stepped, 8 hops
          const e = 1 - Math.pow(1 - p, 3);
          x = f.x0 + (f.x1 - f.x0) * e;
          y = f.y0 + (f.y1 - f.y0) * e - Math.sin(p * Math.PI) * cell * 1.2;
          s = f.s0 * (1 - 0.6 * e);
          a = 1 - p * p;
          if (p >= 1) { onLand(d.c); d.fly = null; d.v = (Math.random() * 10) | 0; d.a = 0; d.born = now; }
          busy = true;
        } else if (d.a < 1) {
          d.a = Math.max(0, Math.min(1, Math.floor(((now - d.born) / 700) * 4) / 4));
          a = d.a;
          busy = true;
        }

        ctx.globalAlpha = a * (scary ? 1 : 0.78);
        ctx.setTransform(s * dpr, 0, 0, s * dpr, x * dpr, y * dpr);
        ctx.fillText(d.v, 0, 0);
      }
      return busy;
    }

    function loop(now) {
      raf = 0;
      if (!live) return;
      const busy = draw(now);
      if ((!reduce.matches || busy) && !document.hidden) raf = requestAnimationFrame(loop);
    }
    function kick() { if (!raf && live) raf = requestAnimationFrame(loop); }

    const local = (e) => {
      const r = field.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    function nearest(p) {
      let best = -1, bd = cell * 1.7;
      centers.forEach((k, i) => {
        const d = Math.hypot((p.x - k.x) * 0.75, p.y - k.y);
        if (d < bd) { bd = d; best = i; }
      });
      return best;
    }
    function setHot(i) {
      if (i === hot) return;
      hot = i;
      field.classList.toggle('is-hot', i >= 0);
      onHot(i);
      kick();
    }

    const onMove = (e) => { pointer = local(e); setHot(nearest(pointer)); onPoint(pointer); kick(); };
    const onLeave = () => { pointer = null; setHot(-1); kick(); };
    const onClick = (e) => { const i = nearest(local(e)); if (i >= 0) onPick(i); };
    const onVis = () => { if (!document.hidden) kick(); };
    field.addEventListener('pointermove', onMove);
    field.addEventListener('pointerleave', onLeave);
    field.addEventListener('click', onClick);
    document.addEventListener('visibilitychange', onVis);
    const ro = new ResizeObserver(layout);
    ro.observe(root);
    ro.observe(field);   // the field also moves when lines above it appear
    layout();

    return {
      setHot,
      refine(i, then) {
        const b = bins[i].getBoundingClientRect();
        const r = field.getBoundingClientRect();
        const x1 = b.left + b.width / 2 - r.left, y1 = b.top + b.height / 2 - r.top;
        const now = performance.now();
        let n = 0;
        if (!reduce.matches) {
          for (const d of digits) {
            if (d.c !== i || d.fly) continue;
            d.fly = { x0: d.x, y0: d.y, x1, y1, s0: 1.35 * (hot === i ? 1.25 : 1), t0: now + n * 35, dur: 650 };
            n++;
          }
        }
        refined.add(i);
        kick();
        setTimeout(then, reduce.matches ? 0 : 650 + n * 35);
      },
      destroy() {
        live = false;
        cancelAnimationFrame(raf);
        ro.disconnect();
        document.removeEventListener('visibilitychange', onVis);
        canvas.remove();
      },
    };
  }

  window.Refine = { mount };
})();
