// The glass: everything on the screen bends like a curved CRT tube, the way a wide-angle lens
// bows straight lines. An SVG displacement filter does the bending; this file draws its map,
// keeps it sized to the screen, and sends clicks to what the visitor sees under the pointer.
// If the browser cannot keep the screen smooth with the filter on, the glass goes flat.
// Only Chromium browsers get it: Safari and every iPhone browser (all WebKit) tear the filter into
// stale patches, and Firefox draws it too slowly. Elsewhere the number field bends itself (js/refine.js).
(() => {
  const K = 0.027;     // curvature on wide screens: how far the corners pull in, as a share of half the screen
  const PHONE = 0.45;  // phones bend this share of K (lower = flatter), so changing K moves both
  const phone = matchMedia('(max-width: 600px)');   // same breakpoint as the CSS
  let k = K;
  const able = !!navigator.userAgentData;   // only Chromium browsers have it
  const curve = () => K * (phone.matches ? PHONE : 1);
  const crt = document.getElementById('crt');
  const map = document.getElementById('glass-map');
  const bend = document.getElementById('glass-bend');
  let on = false, w = 0, h = 0, left = 0, top = 0;

  // Where the content seen at a point on the glass really sits. A CRT curve: horizontal lines bow
  // more the further they are from the middle row, vertical lines the further from the middle column.
  function offset(nx, ny) {
    return { dx: nx * k * ny * ny * (w / 2), dy: ny * k * nx * nx * (h / 2) };
  }

  // The displacement map: red moves pixels sideways, green up and down, 128 means stay.
  // It reaches PAD px past every edge, so the image's soft border never lands on the screen,
  // and so it also covers the bevel around the screen (2 × --bevel larger), which bends with it.
  const PAD = 24;   // at least 2 × the widest --bevel (10px), plus slack
  function draw() {
    const n = 128;
    const c = document.createElement('canvas');
    c.width = c.height = n;
    const g = c.getContext('2d');
    const img = g.createImageData(n, n);
    const scale = k * Math.max(w, h) * 1.3;   // covers the largest offset both ways, margin included
    for (let j = 0; j < n; j++) {
      for (let i = 0; i < n; i++) {
        const x = -PAD + ((i + 0.5) / n) * (w + 2 * PAD), y = -PAD + ((j + 0.5) / n) * (h + 2 * PAD);
        const { dx, dy } = offset((x / w) * 2 - 1, (y / h) * 2 - 1);
        const o = (j * n + i) * 4;
        img.data[o] = Math.round(255 * (0.5 + dx / scale));
        img.data[o + 1] = Math.round(255 * (0.5 + dy / scale));
        img.data[o + 2] = 128;
        img.data[o + 3] = 255;
      }
    }
    g.putImageData(img, 0, 0);
    const href = c.toDataURL();
    map.setAttribute('x', -PAD);
    map.setAttribute('y', -PAD);
    map.setAttribute('width', w + 2 * PAD);
    map.setAttribute('height', h + 2 * PAD);
    map.setAttribute('href', href);
    map.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', href);
    bend.setAttribute('scale', scale);
  }

  function measure() {
    const r = crt.getBoundingClientRect();
    left = r.left;
    top = r.top;
    const nk = curve();
    if (Math.round(r.width) === w && Math.round(r.height) === h && nk === k) return;
    k = nk;
    w = Math.round(r.width);
    h = Math.round(r.height);
    if (w && h) draw();
  }

  // A point on the glass (client coordinates) to where the page really is under it.
  function toSource(x, y) {
    if (!on || !w) return { x, y };
    const { dx, dy } = offset(((x - left) / w) * 2 - 1, ((y - top) / h) * 2 - 1);
    return { x: x + dx, y: y + dy };
  }

  // Clicks land on what the visitor sees, not on what happens to sit under the pointer.
  crt.addEventListener('click', (e) => {
    if (!on || e.glass) return;
    const s = toSource(e.clientX, e.clientY);
    const el = document.elementFromPoint(s.x, s.y);
    if (!el || el === e.target || !crt.contains(el)) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    const again = new MouseEvent('click', { bubbles: true, cancelable: true, view: window, clientX: s.x, clientY: s.y, button: e.button });
    Object.defineProperty(again, 'glass', { value: true });   // already in page coordinates
    el.dispatchEvent(again);
  }, true);

  function flat() {
    on = false;
    crt.style.filter = '';
    document.documentElement.classList.remove('glass');
  }

  // Turned on once the monitor shows; then a short check that frames still come in time.
  function start() {
    if (!able) return;
    measure();
    if (!w || !h) return;
    on = true;
    crt.style.filter = 'url(#glass)';
    document.documentElement.classList.add('glass');
    new ResizeObserver(() => { if (on) measure(); }).observe(crt);
    let frames = 0, t0 = 0;
    const tick = (t) => {
      if (!on) return;
      if (!t0) t0 = t;
      if (++frames < 60) { requestAnimationFrame(tick); return; }
      if ((t - t0) / frames > 40) flat();   // under about 25 frames a second: a flat screen is better than a slow one
    };
    requestAnimationFrame(tick);
  }

  window.Glass = { start, toSource, able, curve, get on() { return on; } };
})();
