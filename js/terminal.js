// The monitor: reads #record and runs the whole site as one refinement file.
// The root field holds a cluster per section; refining PROJECTS drills down to
// a cluster per project. Every other section, and every project, opens as a
// file window. Hash URLs: #/, #/projects, #/projects/<key>, #/<section>.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const record = $('#record');
  const monitor = $('#monitor');
  const crt = $('#crt');
  const floor = $('#floor');
  const fieldEl = $('#field');
  const binsEl = $('#bins');
  const pathEl = $('#path');
  const upEl = $('#up');
  const pctEl = $('#pct');
  const tipEl = $('#tip');
  const coordsEl = $('#coords');
  const humBtn = $('#hum');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const touch = !matchMedia('(hover: hover)').matches;

  const NAME = record.querySelector('h1').textContent.trim();
  const home = record.querySelector('[data-view="home"]');
  const views = [...record.querySelectorAll(':scope > section[data-label]:not(#help)')];
  const help = record.querySelector('#help');   // about the site: no cluster, no bin, not counted
  const projects = record.querySelector('#projects');
  const files = [...projects.querySelectorAll('article')];
  // Refined keys: a section id ("experience") or a project ("p:gobbo").
  const refined = new Set(JSON.parse(sessionStorage.getItem('refined-floor') || '[]'));
  const TOTAL = views.length + files.length;
  const complete = () => refined.size >= TOTAL;
  const linkedin = record.querySelector('#contact a[href*="linkedin"]').href;

  let level = null;      // 'root' | 'projects'
  let items = [];        // what the current field's clusters and bins stand for
  let field = null;      // the Refine instance
  let bins = [];
  let tags = [];
  let openWin = null;    // { w, back }

  // ── Small DOM helpers ─────────────────────────────────────────
  function el(tag, cls, ...kids) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    e.append(...kids);
    return e;
  }
  const line = (cls, ...kids) => el('div', `ln ${cls}`, ...kids);
  const clones = (node) => [...node.childNodes].map((n) => n.cloneNode(true));
  const text = (node) => node.textContent.trim().replace(/\s+/g, ' ');
  const pad = (n) => String(n).padStart(2, '0');
  const hex = (n) => `0x${(Math.abs(Math.round(n * 2711)) & 0xffffff).toString(16).toUpperCase().padStart(6, '0')}`;

  function link(href, label, cls) {
    const a = el('a', cls, label);
    a.href = href;
    if (/^https?:/.test(href)) { a.target = '_blank'; a.rel = 'noopener'; }
    return a;
  }

  function meter(pct) {
    const bar = el('span', 'meter-bar');
    const fill = el('i');
    fill.style.setProperty('--p', pct);
    bar.append(fill);
    bar.setAttribute('aria-hidden', 'true');
    return bar;
  }

  const PIXEL_X = '<svg viewBox="0 0 5 5" shape-rendering="crispEdges" aria-hidden="true"><g fill="#04101c">'
    + [[0, 0], [4, 0], [1, 1], [3, 1], [2, 2], [1, 3], [3, 3], [0, 4], [4, 4]].map(([x, y]) => `<rect x="${x}" y="${y}" width="1" height="1"/>`).join('')
    + '</g></svg>';

  function win(title, onClose) {
    const w = el('div', 'win file');
    const x = el('button', 'win-x');
    x.type = 'button';
    x.setAttribute('aria-label', `Close ${title}`);
    x.innerHTML = `${PIXEL_X}<span>Close</span>`;
    x.addEventListener('click', onClose);
    const body = el('div', 'win-body');
    w.append(el('div', 'win-bar', el('span', '', title), x), body);
    w.setAttribute('role', 'dialog');
    w.tabIndex = -1;
    return { w, body };
  }

  // ── Typing ────────────────────────────────────────────────────
  const cursor = el('span', 'cursor');
  cursor.setAttribute('aria-hidden', 'true');
  let job = 0;
  let finishTyping = null;

  function textNodes(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const out = [];
    while (walker.nextNode()) out.push(walker.currentNode);
    return out;
  }

  // Types the given (already attached) lines; never longer than ~2.2s.
  function type(lines) {
    if (finishTyping) finishTyping();
    const my = ++job;
    const queue = [];
    for (const ln of lines) {
      ln.classList.add('pending');
      for (const n of textNodes(ln)) { queue.push({ ln, n, t: n.nodeValue }); n.nodeValue = ''; }
    }
    const total = queue.reduce((sum, q) => sum + q.t.length, 0);
    const end = () => {
      if (finishTyping === end) finishTyping = null;
      for (const q of queue) q.n.nodeValue = q.t;
      for (const ln of lines) ln.classList.remove('pending');
      const last = queue[queue.length - 1];
      if (last) last.n.parentNode.insertBefore(cursor, last.n.nextSibling);
    };
    if (reduce.matches || !total) { end(); return; }
    finishTyping = end;
    const cps = Math.max(90, total / 2.2);
    const t0 = performance.now();
    let i = 0, typed = 0, sinceClick = 0;
    const step = (now) => {
      if (my !== job || finishTyping !== end) return;
      const target = Math.floor(((now - t0) / 1000) * cps);
      while (typed < target && i < queue.length) {
        const q = queue[i];
        q.ln.classList.remove('pending');
        const have = q.n.nodeValue.length;
        const take = Math.min(q.t.length - have, target - typed);
        q.n.nodeValue = q.t.slice(0, have + take);
        typed += take;
        sinceClick += take;
        q.n.parentNode.insertBefore(cursor, q.n.nextSibling);
        if (have + take >= q.t.length) i++;
      }
      if (sinceClick >= 3) { Sound.key(); sinceClick = 0; }
      if (i >= queue.length) end();
      else requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  // ── Record → lines ────────────────────────────────────────────
  function rows(dl) {
    return [...dl.querySelectorAll('dt')].map((dt) =>
      line('ln-row', el('span', 'k', text(dt)), el('span', '', text(dt.nextElementSibling))));
  }

  function linksLine(p) {
    const l = line('ln-links');
    for (const a of p.querySelectorAll('a')) l.append(link(a.getAttribute('href'), `[ ${text(a).toUpperCase()} ]`, 'btn'));
    return l;
  }

  function flow(section) {
    const out = [];
    const subs = [];
    const walk = (node, inArticle) => {
      for (const c of node.children) {
        if (c.matches('h2, h3')) continue;
        if (c.matches('section')) {
          const head = line('ln-head', el('span', '', text(c.querySelector(':scope > h3'))));
          head.setAttribute('role', 'heading');
          head.setAttribute('aria-level', '2');
          out.push(head);
          subs.push(head);
          walk(c, false);
        } else if (c.matches('article')) walk(c, true);
        else if (c.matches('h4')) out.push(line('ln-item', '> ', ...clones(c)));
        else if (c.matches('p.links')) out.push(linksLine(c));
        else if (c.matches('p')) out.push(line('ln-p', ...clones(c)));
        else if (c.matches('ul')) for (const li of c.children) out.push(line(inArticle ? 'ln-sub' : 'ln-fact', inArticle ? '- ' : '> ', ...clones(li)));
        else if (c.matches('dl')) out.push(...rows(c));
      }
    };
    walk(section, false);
    return { lines: out, subs };
  }

  // ── The field ─────────────────────────────────────────────────
  function levelItems(lv) {
    if (lv === 'root') {
      return views.map((v) => ({
        key: v.id,
        label: v.dataset.label,
        tag: v === projects ? `${v.dataset.label} · ${files.length}` : v.dataset.label,
        hash: `#/${v.id}`,
      }));
    }
    return files.map((a) => ({ key: `p:${a.dataset.key}`, label: text(a.querySelector('h3')), tag: text(a.querySelector('h3')), hash: `#/projects/${a.dataset.key}` }));
  }

  function binPct(it) {
    if (it.key === 'projects') return Math.round((files.filter((a) => refined.has(`p:${a.dataset.key}`)).length / files.length) * 100);
    return refined.has(it.key) ? 100 : 0;
  }

  function mountField(lv) {
    if (level === lv && field) return;
    level = lv;
    if (field) field.destroy();
    field = null;
    fieldEl.replaceChildren();
    items = levelItems(lv);

    bins = items.map((it, i) => {
      const b = el('a', 'bin', el('span', 'crate', el('span', 'bin-no', pad(i + 1)), meter(binPct(it))), el('span', 'bin-name', it.label));
      b.href = it.hash;
      b.setAttribute('aria-label', `${pad(i + 1)} ${it.label}`);
      b.addEventListener('click', (e) => { e.preventDefault(); pick(i); });
      b.addEventListener('mouseenter', () => field && field.setHot(i));
      b.addEventListener('mouseleave', () => field && field.setHot(-1));
      return b;
    });
    binsEl.replaceChildren(...bins);
    // A tag picks its own cluster: the field's nearest-cluster rule could pick a neighbour.
    tags = items.map((it, i) => {
      const t = el('span', 'tag', it.tag);
      t.addEventListener('click', (e) => { e.stopPropagation(); pick(i); });
      t.addEventListener('pointermove', (e) => { e.stopPropagation(); if (field) field.setHot(i); });
      return t;
    });
    fieldEl.append(...tags);

    pathEl.textContent = lv === 'root' ? 'NICOLÒ GANDINI.MDR' : 'NICOLÒ GANDINI.MDR / PROJECTS';
    upEl.hidden = lv === 'root';
    const local = new Set(items.map((it, i) => (refined.has(it.key) ? i : -1)).filter((i) => i >= 0));
    field = Refine.mount({
      root: floor,
      field: fieldEl,
      bins: bins.map((b) => b.querySelector('.crate')),   // digits pour into the crate's top
      refined: local,
      maxCell: 66,
      warm: !reduce.matches,
      onPick: pick,
      onHot: (i) => {
        bins.forEach((b, j) => b.classList.toggle('is-hot', j === i));
        tags.forEach((t, j) => t.classList.toggle('is-hot', j === i));
      },
      onPoint: (p) => { coordsEl.textContent = `${hex(p.x)} : ${hex(p.y)}`; },
      // Tags sit in the clear gap between digit rows: below the cluster, else above, else a row further out.
      onLayout: (centers, cell, oy, warp) => {
        const W = fieldEl.clientWidth, H = fieldEl.clientHeight, placed = [];
        centers.forEach((c, i) => {
          const t = tags[i], w = t.offsetWidth, h = t.offsetHeight;
          const cx = (x) => Math.max(w / 2 + 4, Math.min(x, W - w / 2 - 4));
          const r = (c.y - oy) / cell;   // a cluster spans the rows within 1.45 of its centre
          const below = oy + (Math.floor(r + 1.45) + 0.5) * cell - h / 2;
          const above = oy + (Math.ceil(r - 1.45) - 0.5) * cell - h / 2;
          const slots = [];
          [below, above, below + cell, above - cell, below + 2 * cell, above - 2 * cell].forEach((y) => {
            if (y >= 0 && y + h + 4 < H) [c.x, c.x - w / 2, c.x + w / 2].forEach((x) => slots.push({ x: cx(x), y }));
          });
          const free = (s) => !placed.some((p) => Math.abs(p.x - s.x) < (p.w + w) / 2 + 6 && Math.abs(p.y - s.y) < h + 4);
          const { x, y } = slots.find(free) ?? slots[0] ?? { x: cx(c.x), y: below };
          placed.push({ x, y, w });
          const g = warp(x, y + h / 2);   // the tag bows with the field, so it stays in its gap
          t.style.left = `${g.x}px`;
          t.style.top = `${g.y - h / 2}px`;
        });
        fitWin();
      },
    });
    paint();
  }

  // Meters, tags and the percentage follow the refined set.
  function paint() {
    items.forEach((it, i) => {
      bins[i].querySelector('.meter-bar i').style.setProperty('--p', binPct(it));
      tags[i].classList.toggle('is-done', refined.has(it.key));
    });
    const pct = Math.round((refined.size / TOTAL) * 100);
    pctEl.textContent = `${pct}% refined`;
    $('.mdr-progress .meter-bar i').style.setProperty('--p', pct);
    if (complete()) tipEl.replaceChildren('All files refined. You may clock out.', link(linkedin, '[ CLOCK OUT ]', 'btn clock-out'));
    else tipEl.textContent = `${touch ? 'Tap' : 'Hover'} the scary numbers · [1-${items.length}] to refine`;
    sessionStorage.setItem('refined-floor', JSON.stringify([...refined]));
  }

  function markRefined(key) {
    if (refined.has(key)) return;
    refined.add(key);
    if (level) paint();
  }

  function go(hash) {
    if (location.hash === hash) route();
    else location.hash = hash;
  }

  // Refining pours the cluster into its bin, then opens what the bin holds.
  // One pour at a time; a pour that ends after the visitor went elsewhere opens nothing.
  let pouring = false;
  let navs = 0;
  let riseFrom = null;   // the crate the next file rises out of
  function pick(i) {
    const it = items[i];
    if (!it || pouring) return;
    Sound.start();
    const crate = bins[i].querySelector('.crate');
    if (!refined.has(it.key) && field && !reduce.matches) {
      const bin = bins[i];
      const fill = bin.querySelector('.meter-bar i');
      const from = binPct(it), to = it.key === 'projects' ? from : 100;   // the projects meter counts files
      const nav = navs;
      pouring = true;
      bin.classList.add('is-open');
      Sound.refine();
      field.refine(i, () => {
        pouring = false;
        if (nav !== navs) { bin.classList.remove('is-open'); paint(); return; }
        Sound.bin();
        riseFrom = crate;   // the lid stays open: the file rises out of it
        go(it.hash);
      }, (k, n) => {
        Sound.drop();
        fill.style.setProperty('--p', from + ((to - from) * k) / n);
      });
    } else {
      Sound.select();
      riseFrom = crate;
      go(it.hash);
    }
  }

  // ── Windows ───────────────────────────────────────────────────
  function closeWin() {
    if (!openWin) return;
    if (finishTyping) finishTyping();
    if (openWin.rise) { openWin.rise.remove(); openWin.lid.classList.remove('is-open'); }
    openWin.w.remove();
    openWin = null;
    fieldEl.classList.remove('has-win');
  }

  // On wide screens the window covers the field exactly, so no tag or half row peeks out.
  // Phones dock it as a bottom sheet, which ignores these.
  function fitWin() {
    if (!openWin) return;
    openWin.w.style.setProperty('--win-top', `${fieldEl.offsetTop}px`);
    openWin.w.style.setProperty('--win-h', `${fieldEl.offsetHeight}px`);
  }

  function show(title, label, lines, back, subs = []) {
    const { w, body } = win(title, () => go(back));
    w.setAttribute('aria-label', label);
    let typed = lines;
    if (subs.length > 1) {
      // One panel per sub-heading; the heading becomes its tab.
      const at = (k) => (k < subs.length ? lines.indexOf(subs[k]) : lines.length);
      const panels = subs.map((head, k) => {
        const p = el('div', 'win-panel', ...lines.slice(at(k) + 1, at(k + 1)));
        p.id = `panel-${k}`;
        p.setAttribute('role', 'tabpanel');
        p.setAttribute('aria-labelledby', `tab-${k}`);
        return p;
      });
      const buttons = subs.map((head, k) => {
        const b = el('button', '', text(head));
        b.type = 'button';
        b.id = `tab-${k}`;
        b.setAttribute('role', 'tab');
        b.setAttribute('aria-controls', `panel-${k}`);
        b.addEventListener('click', () => select(k));
        return b;
      });
      const select = (k, focus) => {
        if (finishTyping) finishTyping();
        buttons.forEach((b, j) => { b.setAttribute('aria-selected', String(j === k)); b.tabIndex = j === k ? 0 : -1; });
        panels.forEach((p, j) => { p.hidden = j !== k; });
        body.scrollTop = 0;
        if (focus) buttons[k].focus();
      };
      const tabs = el('div', 'win-tabs', ...buttons);
      tabs.setAttribute('role', 'tablist');
      tabs.addEventListener('keydown', (e) => {
        if (!/^Arrow(Left|Right)$/.test(e.key)) return;
        const k = buttons.indexOf(document.activeElement);
        select((k + (e.key === 'ArrowRight' ? 1 : -1) + buttons.length) % buttons.length, true);
      });
      body.before(tabs);
      const intro = lines.slice(0, at(0));
      body.append(...intro, ...panels);
      select(0);
      typed = [...intro, ...panels[0].children];
    } else body.append(...lines);
    floor.append(w);
    openWin = { w, back, rise: null };
    fieldEl.classList.add('has-win');
    fitWin();
    const open = () => { w.focus({ preventScroll: true }); type(typed); };
    const from = riseFrom;
    riseFrom = null;
    if (from && from.isConnected && !reduce.matches) {
      for (const ln of typed) ln.classList.add('pending');   // measure the window as typing starts it (phone sheets grow as they type)
      rise(from, w, open);
    } else open();
  }

  // The file rises out of its crate as an outline, then grows into the window in six steps.
  function rise(crate, w, open) {
    const bin = crate.closest('.bin');
    w.style.visibility = 'hidden';
    w.style.animation = 'none';   // the outline replaces the wipe
    const o = el('div', 'rise');
    floor.append(o);
    openWin.rise = o;
    openWin.lid = bin;
    const base = o.getBoundingClientRect();   // where left: 0, top: 0 lands
    const at = (r) => ({ left: `${r.left - base.left}px`, top: `${r.top - base.top}px`, width: `${r.width}px`, height: `${r.height}px` });
    const c = crate.getBoundingClientRect();
    const t = w.getBoundingClientRect();
    const inner = { left: c.left + 4, top: c.top + 4, width: c.width - 8, height: c.height - 8 };
    const out = { ...inner, top: inner.top - c.height * 1.4 };
    // Open from a pour, the lid is already up; otherwise it opens first so the file never passes through it.
    const delay = bin.classList.contains('is-open') ? 0 : 100;
    bin.classList.add('is-open');
    // A phone sheet docks over the crates, so the file grows straight to it instead of rising first.
    const sheet = t.bottom > c.top;
    const frames = sheet
      ? [{ ...at(inner), easing: 'steps(4, end)' }, at(t)]
      : [{ ...at(inner), easing: 'steps(2, end)' }, { ...at(out), offset: 0.36, easing: 'steps(4, end)' }, at(t)];
    const anim = o.animate(frames, { duration: sheet ? 280 : 440, delay, fill: 'both' });
    setTimeout(() => bin.classList.remove('is-open'), delay + (sheet ? 120 : 160));   // the lid shuts behind the file
    anim.onfinish = () => {
      o.remove();
      if (!openWin || openWin.w !== w) return;
      openWin.rise = null;
      w.style.visibility = '';
      open();
    };
  }

  function openSection(view) {
    const { lines, subs } = flow(view);
    show(`${view.id}.file`, view.dataset.label, lines, '#/', subs);
  }

  function openFile(i) {
    const a = files[i];
    const lines = [
      line('ln-item', '> ', text(a.querySelector('h3'))),
      ...rows(a.querySelector('dl')),
      ...[...a.querySelectorAll(':scope > p:not(.links)')].map((p) => line('ln-p', ...clones(p))),
    ];
    const links = a.querySelector('p.links');
    if (links) lines.push(linksLine(links));
    const name = text(a.querySelector('h3'));
    show(`${name.toLowerCase().replace(/[^a-z0-9]+/g, '_')}.file`, name, lines, '#/projects');
  }

  // ── Routing ───────────────────────────────────────────────────
  function route() {
    navs++;
    const [id, sub] = location.hash.replace(/^#\/?/, '').split('/');
    const view = views.find((v) => v.id === id) || (id === 'help' ? help : null);
    if (id && !view) history.replaceState(null, '', '#/');
    closeWin();
    if (view === projects) {
      mountField('projects');
      markRefined('projects');
      const i = sub ? files.findIndex((a) => a.dataset.key === sub) : -1;
      if (i >= 0) { markRefined(`p:${sub}`); openFile(i); }
      document.title = i >= 0 ? `${text(files[i].querySelector('h3'))} · ${NAME}` : `Projects · ${NAME}`;
    } else {
      mountField('root');
      if (view) { if (view !== help) markRefined(view.id); openSection(view); }
      document.title = view ? `${view.dataset.label} · ${NAME}` : `${NAME} · Personnel File`;
    }
    if (!openWin) floor.focus({ preventScroll: true });
    if (riseFrom) riseFrom.closest('.bin').classList.remove('is-open');   // a drill-down opens no file
    riseFrom = null;
    // Everything refined: once the floor is in view, it goes quiet.
    if (complete() && !openWin) { field.calm(); Sound.quiet(); }
  }
  addEventListener('hashchange', route);

  // ── Input ─────────────────────────────────────────────────────
  function moveFocus(delta) {
    const now = bins.indexOf(document.activeElement);
    const next = bins[(now + delta + bins.length) % bins.length];
    if (next) next.focus();
  }

  addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    Sound.start();
    const digit = /^[0-9]$/.test(e.key) ? Number(e.key) : null;
    if (e.key === 'Escape' || digit === 0 || e.key === 'Backspace') {
      e.preventDefault();
      if (openWin) go(openWin.back);
      else if (level === 'projects') go('#/');
      return;
    }
    if (e.key === '?') { e.preventDefault(); go('#/help'); return; }
    if (digit && items[digit - 1]) { e.preventDefault(); pick(digit - 1); return; }
    if (!openWin && /^Arrow(Left|Right)$/.test(e.key)) { e.preventDefault(); moveFocus(e.key === 'ArrowRight' ? 1 : -1); return; }
    if (finishTyping && !['Tab', 'Shift', 'Enter'].includes(e.key)) finishTyping();
  });

  floor.addEventListener('click', (e) => {
    if (finishTyping && e.target.closest('.win') && !e.target.closest('a, button')) finishTyping();
  });
  addEventListener('pointerdown', () => Sound.start(), { once: true });

  humBtn.setAttribute('aria-pressed', String(Sound.on));
  humBtn.addEventListener('click', () => humBtn.setAttribute('aria-pressed', String(Sound.toggle())));
  // Every other button and link clicks with the select blip; crates already sound through pick(),
  // and tags never let the click reach the page.
  addEventListener('click', (e) => { if (e.target.closest('a, button') && !e.target.closest('.bin')) Sound.select(); });

  // ── Boot: the tube powers on, then the field warms up ─────────
  monitor.hidden = false;
  if (window.Glass) Glass.start();
  if (!reduce.matches) {
    crt.classList.add('booting');
    setTimeout(() => crt.classList.remove('booting'), 1300);
  }

  // Once per visit the welcome mark holds after power-on; any key or click skips it.
  const welcome = $('#welcome');
  if (sessionStorage.getItem('welcomed')) route();
  else {
    sessionStorage.setItem('welcomed', '1');
    welcome.hidden = false;
    let gone = false;
    const leave = (e) => {
      if (gone || (e && (e.metaKey || e.ctrlKey || e.altKey))) return;
      gone = true;
      clearTimeout(timer);
      removeEventListener('keydown', leave, true);
      welcome.removeEventListener('pointerdown', leave);
      if (e) { e.stopImmediatePropagation(); Sound.start(); }   // a skip key must not also pick a bin
      const done = () => { welcome.remove(); route(); };
      if (e || reduce.matches) done();
      else { welcome.classList.add('is-leaving'); setTimeout(done, 360); }
    };
    const timer = setTimeout(leave, reduce.matches ? 1400 : 2800);
    addEventListener('keydown', leave, true);
    welcome.addEventListener('pointerdown', leave);
  }
})();
