// The lobby: a one-point-perspective corridor built from CSS 3D planes, with a
// workstation at the vanishing point. enter() walks the camera to the CRT and
// hands back the screen's on-page rectangle so the terminal can grow out of it.
(() => {
  const P = 800;                 // perspective distance, matches .stage in CSS
  const PORTRAIT = innerWidth < innerHeight;
  const W = PORTRAIT ? 760 : 1400;   // a narrower corridor keeps the walls in a phone's frame
  const CEIL = -430, FLOOR = 330, H = FLOOR - CEIL;
  const S = PORTRAIT ? 1.25 : 1.45;  // the desk set is drawn larger, so the CRT reads from the door
  const DZ = -2300;              // desk depth
  const D = -DZ + 650;           // far wall depth (positive distance)
  const NEAR = 600;              // planes start this far in front of the camera
  const SEG = 700;               // plane segment length (a multiple of the tiles)
  // Desk-set coordinates are relative to the floor under the desk (y up is negative).
  const DESK = -200;             // desk top surface
  const MON = { w: 150, h: 136, d: 140, y: DESK - 14 - 68, z: -8 };
  // Camera end: level with the glass (it sits above the bezel's centre), 330 units in front of it.
  const END = { y: FLOOR + S * (MON.y - 7), z: DZ + S * (MON.z + MON.d / 2 + 330) };
  // Section doors, nearest pair first; deeper on phones, where the near walls are out of frame.
  const DOORS = PORTRAIT ? [-700, -1250] : [-250, -950];

  const stage = document.getElementById('stage');
  const world = document.getElementById('world');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const planes = [];
  let built = false;
  let glass = null;
  let cam = { y: 0, z: 0 };
  let walk = null;

  const px = (n) => `${n}px`;
  function div(cls, style, html) {
    const d = document.createElement('div');
    d.className = cls;
    Object.assign(d.style, style);
    if (html) d.innerHTML = html;
    return d;
  }
  function plane(cls, w, h, transform, zNear, zFar, html) {
    const p = div(`plane ${cls}`, { width: px(w), height: px(h), transform }, html);
    world.appendChild(p);
    planes.push({ el: p, zNear, zFar });
    return p;
  }
  function box(o, parent = world) {
    const b = div(`box ${o.cls || ''}`, { transform: `translate3d(${o.x || 0}px, ${o.y}px, ${o.z}px) rotateY(${o.ry || 0}deg)` });
    const face = (name, fw, fh, t) => {
      const f = div(`face f-${name}`, { width: px(fw), height: px(fh), left: px(-fw / 2), top: px(-fh / 2), transform: t, background: o.color });
      b.appendChild(f);
      return f;
    };
    const faces = {
      front: face('front', o.w, o.h, `translateZ(${o.d / 2}px)`),
      back: face('back', o.w, o.h, `rotateY(180deg) translateZ(${o.d / 2}px)`),
      right: face('right', o.d, o.h, `rotateY(90deg) translateZ(${o.w / 2}px)`),
      left: face('left', o.d, o.h, `rotateY(-90deg) translateZ(${o.w / 2}px)`),
      top: face('top', o.w, o.d, `rotateX(90deg) translateZ(${o.h / 2}px)`),
      bottom: face('bottom', o.w, o.d, `rotateX(-90deg) translateZ(${o.h / 2}px)`),
    };
    parent.appendChild(b);
    return { el: b, faces };
  }

  function digits(cols, rows) {
    let s = '';
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) s += (Math.random() * 10) | 0;
      s += '\n';
    }
    return s;
  }

  function build() {
    built = true;

    for (let z0 = NEAR; z0 > -D; z0 -= SEG) {
      const len = Math.min(SEG, z0 + D);
      const z1 = z0 - len;
      const L = len + 2;   // overlap neighbours by 2px so no seam shows between segments
      plane('floor', W, L, `translate3d(${-W / 2}px, ${FLOOR}px, ${z0}px) rotateX(-90deg)`, z0, z1);
      plane('ceil', W, L, `translate3d(${-W / 2}px, ${CEIL}px, ${z0}px) rotateX(-90deg)`, z0, z1);
      plane('wall', L, H, `translate3d(${-W / 2}px, ${CEIL}px, ${z0}px) rotateY(90deg)`, z0, z1);
      plane('wall', L, H, `translate3d(${W / 2}px, ${CEIL}px, ${z1 - 2}px) rotateY(-90deg)`, z0, z1);
    }
    plane('endwall', W, H, `translate3d(${-W / 2}px, ${CEIL}px, ${-D}px)`, -D, -D, '<span class="sign-mark">GANDINI</span>');

    // Section doors in pairs, each with a blade sign facing down the corridor so it reads.
    [['PROJECTS', -1, DOORS[0]], ['EXPERIENCE', 1, DOORS[0]], ['ABOUT', -1, DOORS[1]], ['CONTACT', 1, DOORS[1]]].forEach(([name, side, zc]) => {
      const doorW = 170, doorH = 340, plW = PORTRAIT ? 240 : 330, plH = PORTRAIT ? 56 : 66;
      const x = side * (W / 2 - 1);
      const dz = zc - 40 - doorW / 2;   // the door sits just past its sign
      plane('door', doorW, doorH, `translate3d(${x}px, ${FLOOR - doorH}px, ${dz + side * -doorW / 2}px) rotateY(${side * -90}deg)`, dz + doorW / 2, dz - doorW / 2);
      const px0 = side < 0 ? -W / 2 + 6 : W / 2 - 6 - plW;
      plane('plaque', plW, plH, `translate3d(${px0}px, ${PORTRAIT ? -300 : -210}px, ${zc}px)`, zc, zc, name);   // higher on phones, clear of the wall sign
    });

    // The desk set, scaled as one group around the floor under the desk.
    const set = div('box', { transform: `translate3d(0px, ${FLOOR}px, ${DZ}px) scale3d(${S}, ${S}, ${S})` });
    world.appendChild(set);
    set.appendChild(div('plane floor-shadow', { width: '760px', height: '460px', transform: 'translate3d(-380px, -1px, 230px) rotateX(-90deg)' }));

    // The desk: white laminate on panel legs, a green partition behind it.
    box({ w: 470, h: 14, d: 230, y: DESK + 7, z: 0, color: '#f3f5f2' }, set);
    box({ w: 14, h: 186, d: 214, x: -222, y: -93, z: 0, color: '#dbe2de' }, set);
    box({ w: 14, h: 186, d: 214, x: 222, y: -93, z: 0, color: '#dbe2de' }, set);
    box({ w: 430, h: 110, d: 8, y: DESK + 14 + 55, z: -100, color: '#d4dcd8' }, set);
    box({ w: 500, h: 190, d: 10, y: DESK - 95 + 14, z: -142, color: 'var(--divider)' }, set);

    // The workstation: a toy-like CRT with a trackball keyboard.
    box({ w: 96, h: 14, d: 96, y: DESK - 7, z: MON.z, color: '#ddd6c5' }, set);
    box({ w: 112, h: 100, d: 54, y: MON.y + 4, z: MON.z - MON.d / 2 - 24, color: 'var(--plastic)' }, set);
    const mon = box({ w: MON.w, h: MON.h, d: MON.d, y: MON.y, z: MON.z, color: 'var(--plastic)' }, set);
    mon.faces.front.classList.add('crt-front');
    mon.faces.front.innerHTML = `<div class="crt-glass">${digits(9, 6)}</div><span class="crt-badge"></span>`;
    glass = mon.faces.front.firstElementChild;
    const kbd = box({ w: 176, h: 12, d: 66, x: -6, y: DESK - 6, z: 66, color: 'var(--plastic)' }, set);
    kbd.faces.top.classList.add('kbd-top');
    // The trackball sits proud of the keyboard's right edge, so it reads at eye level.
    box({ w: 30, h: 30, d: 30, x: 70, y: DESK - 12 - 15, z: 84, color: '#25363c', cls: 'trackball' }, set);

    // One orange chair, pulled out: the only warm thing in the building.
    const chair = div('box', { transform: 'translate3d(-215px, 0px, 250px) rotateY(26deg)' });
    set.appendChild(chair);
    box({ w: 124, h: 16, d: 120, y: -126, z: 0, color: 'var(--chair)' }, chair);
    box({ w: 124, h: 118, d: 14, y: -196, z: 58, color: 'var(--chair)' }, chair);
    box({ w: 14, h: 112, d: 14, y: -62, z: 0, color: '#2b3533' }, chair);
    box({ w: 92, h: 8, d: 92, y: -4, z: 0, color: '#2b3533' }, chair);

    fit();
    addEventListener('resize', fit);
  }

  function fit() {
    const k = innerHeight / 900;
    stage.style.width = px(Math.ceil(900 * innerWidth / innerHeight));
    stage.style.setProperty('--k', k);
  }

  function place() {
    world.style.transform = `translate3d(0px, ${-cam.y}px, ${-cam.z}px)`;
    // Segments entirely behind the eye are hidden so no browser has to clip them.
    for (const p of planes) p.el.style.visibility = p.zFar - cam.z > P - 2 ? 'hidden' : '';
  }

  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  function enter(done) {
    if (!built) build();
    if (reduce.matches) { done(null); return; }
    const t0 = performance.now();
    const dur = 3600;
    const finish = () => {
      cancelAnimationFrame(walk.raf);
      walk = null;
      cam = { y: END.y, z: END.z };
      place();
      requestAnimationFrame(() => done(glass.getBoundingClientRect()));
    };
    walk = { finish, raf: 0 };
    const step = (now) => {
      const t = Math.min(1, (now - t0) / dur);
      const e = ease(t);
      // A faint footstep bob that settles as the walk ends.
      cam = { y: END.y * e + Math.sin(t * Math.PI * 9) * 3 * (1 - e), z: END.z * e };
      place();
      if (t < 1) walk.raf = requestAnimationFrame(step);
      else finish();
    };
    walk.raf = requestAnimationFrame(step);
  }

  window.Corridor = {
    show() {
      if (!built) build();
      if (walk) { cancelAnimationFrame(walk.raf); walk = null; }
      cam = { y: 0, z: 0 };
      place();
    },
    enter,
    skip() { if (walk) walk.finish(); },
    get walking() { return !!walk; },
  };
})();
