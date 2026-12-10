// The terminal: reads #record, types it out on the CRT, and routes between
// views with hash URLs (#/, #/projects, #/experience, #/about, #/contact).
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const record = $('#record');
  const lobby = $('#lobby');
  const lobbyUI = $('#lobby-ui');
  const clockIn = $('#clock-in');
  const skipBtn = $('#skip');
  const terminal = $('#terminal');
  const screen = $('#screen');
  const anchors = $('#anchors');
  const humBtn = $('#hum');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  const NAME = record.querySelector('h1').textContent.trim();
  const home = record.querySelector('[data-view="home"]');
  const views = [...record.querySelectorAll(':scope > section[data-label]')];
  const projects = record.querySelector('#projects');
  const files = [...projects.querySelectorAll('article')];
  const refined = new Set(
    JSON.parse(sessionStorage.getItem('refined') || '[]')
      .map((key) => files.findIndex((a) => a.dataset.key === key))
      .filter((i) => i >= 0),
  );

  let current = null;
  let mdr = null;        // { root, bins, field, pct, meter, coords }
  let openWin = null;    // { w, i }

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
    const w = el('div', 'win');
    const x = el('button', 'win-x');
    x.type = 'button';
    x.setAttribute('aria-label', `Close ${title}`);
    x.innerHTML = PIXEL_X;
    x.addEventListener('click', onClose);
    const body = el('div', 'win-body');
    w.append(el('div', 'win-bar', el('span', '', title), x), body);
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

  // Types the given (already attached) lines; resolves true when they are all
  // shown, false when a route change threw them away first.
  function type(lines) {
    if (finishTyping) finishTyping();
    const my = ++job;
    const queue = [];
    for (const ln of lines) {
      ln.classList.add('pending');
      for (const n of textNodes(ln)) { queue.push({ ln, n, t: n.nodeValue }); n.nodeValue = ''; }
    }
    const total = queue.reduce((sum, q) => sum + q.t.length, 0);

    return new Promise((resolve) => {
      const end = () => {
        if (finishTyping === end) finishTyping = null;
        for (const q of queue) q.n.nodeValue = q.t;
        for (const ln of lines) ln.classList.remove('pending');
        const last = queue[queue.length - 1];
        if (last) last.n.parentNode.insertBefore(cursor, last.n.nextSibling);
        resolve(true);
      };
      if (reduce.matches || !total) { end(); return; }
      finishTyping = end;
      // Fast enough that no view takes more than ~2.2s, never slower than 90 chars/s.
      const cps = Math.max(90, total / 2.2);
      const t0 = performance.now();
      let i = 0, typed = 0, sinceClick = 0;
      const step = (now) => {
        if (my !== job) { resolve(false); return; }
        if (finishTyping !== end) return;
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
    });
  }

  // ── Views ─────────────────────────────────────────────────────
  function clear() {
    job++;
    finishTyping = null;
    openWin = null;
    if (mdr && mdr.field) mdr.field.destroy();
    mdr = null;
    screen.replaceChildren();
    screen.classList.remove('is-mdr');
    anchors.replaceChildren();
    anchors.hidden = true;
  }

  function renderHome() {
    const status = [...home.querySelectorAll('.status')].map((p) => line(`ln-status ${p.classList.contains('status-mock') ? 'status-mock' : ''}`, text(p)));
    const items = views.map((v, i) => {
      const a = link(`#/${v.id}`, `[${i + 1}] ${v.dataset.label}`, 'menu-item');
      if (v.dataset.hint) a.append(el('span', 'menu-hint', ` > ${v.dataset.hint}`));
      if (i === 0) a.classList.add('is-active');
      return line('ln-menu', a);
    });
    screen.append(...status, ...items);
    type([...status, ...items]).then((shown) => {
      if (shown && !sessionStorage.getItem('now-closed')) screen.append(nowWindow());
    });
  }

  function nowWindow() {
    const aside = home.querySelector('.now');
    const title = text(aside.querySelector('h2'));
    const { w, body } = win(title, () => { sessionStorage.setItem('now-closed', '1'); w.remove(); });
    w.setAttribute('role', 'region');
    w.setAttribute('aria-label', title);
    for (const p of aside.querySelectorAll('p')) {
      body.append(p.dataset.progress
        ? el('p', 'win-now meter', meter(+p.dataset.progress), el('span', '', text(p)))
        : el('p', 'win-now', text(p)));
    }
    return w;
  }

  function title(label) {
    const l = line('ln-title', el('span', 'hatch'), el('span', '', label), el('span', 'hatch'));
    l.setAttribute('role', 'heading');
    l.setAttribute('aria-level', '1');
    return l;
  }

  function rows(dl) {
    return [...dl.querySelectorAll('dt')].map((dt) =>
      line('ln-row', el('span', 'k', text(dt)), el('span', '', text(dt.nextElementSibling))));
  }

  function linksLine(p) {
    const l = line('ln-links');
    for (const a of p.querySelectorAll('a')) l.append(link(a.getAttribute('href'), `[ ${text(a).toUpperCase()} ]`, 'btn'));
    return l;
  }

  // Turns a record section into terminal lines, keeping its links.
  function flow(section) {
    const out = [title(section.dataset.label)];
    const subs = [];
    const walk = (node, inArticle) => {
      for (const c of node.children) {
        if (c.matches('h2, h3')) continue;
        if (c.matches('section')) {
          const label = text(c.querySelector(':scope > h3'));
          const head = line('ln-head', el('span', '', label));
          head.setAttribute('role', 'heading');
          head.setAttribute('aria-level', '2');
          out.push(head);
          subs.push([head, label]);
          walk(c, false);
        } else if (c.matches('article')) walk(c, true);
        else if (c.matches('h4')) out.push(line('ln-item', '> ', ...clones(c)));
        else if (c.matches('p.links')) out.push(linksLine(c));
        else if (c.matches('p.meta')) out.push(line('ln-meta', ...clones(c)));
        else if (c.matches('p')) out.push(line('ln-p', ...clones(c)));
        else if (c.matches('ul')) for (const li of c.children) out.push(line(inArticle ? 'ln-sub' : 'ln-fact', inArticle ? '- ' : '> ', ...clones(li)));
        else if (c.matches('dl')) out.push(...rows(c));
      }
    };
    walk(section, false);
    return { lines: out, subs };
  }

  function renderFlow(section) {
    const { lines, subs } = flow(section);
    lines.push(line('ln-back', link('#/', '[0] BACK', 'menu-item')));
    screen.append(...lines);
    if (subs.length > 1) {
      anchors.hidden = false;
      anchors.append(link('#/', '[0] HOME'));
      for (const [head, label] of subs) {
        const b = el('button', '', label);
        b.type = 'button';
        b.addEventListener('click', () => {
          if (finishTyping) finishTyping();
          head.scrollIntoView({ block: 'start', behavior: reduce.matches ? 'auto' : 'smooth' });
        });
        anchors.append(b);
      }
      if (section.id !== 'contact') anchors.append(link('#/contact', '[ CONTACT ]'));
    }
    type(lines);
  }

  // ── Projects: the refinement file ─────────────────────────────
  const hex = (n) => `0x${(Math.abs(Math.round(n * 2711)) & 0xffffff).toString(16).toUpperCase().padStart(6, '0')}`;

  function renderProjects() {
    screen.classList.add('is-mdr');
    const root = el('div', 'mdr');
    const intro = line('ln-p', text(projects.querySelector(':scope > p')));
    const pct = el('span', 'mdr-pct');
    pct.setAttribute('aria-live', 'polite');
    const bar = meter(0);
    const fieldEl = el('div', 'mdr-field');
    fieldEl.setAttribute('aria-hidden', 'true');
    const coords = el('div', 'mdr-coords', el('span', '', `${hex(0)} : ${hex(0)}`), el('span', 'mdr-tip', ''));
    coords.setAttribute('aria-hidden', 'true');
    const bins = files.map((a, i) => {
      const name = text(a.querySelector('h3'));
      const b = el('button', 'bin', el('span', 'bin-no', String(i + 1).padStart(2, '0')), el('span', 'bin-name', name), meter(refined.has(i) ? 100 : 0));
      b.type = 'button';
      b.setAttribute('aria-label', `File ${i + 1}: ${name}`);
      b.addEventListener('click', () => pick(i));
      b.addEventListener('mouseenter', () => mdr && mdr.field && mdr.field.setHot(i));
      b.addEventListener('mouseleave', () => mdr && mdr.field && mdr.field.setHot(-1));
      return b;
    });
    root.append(intro, el('div', 'mdr-bar', el('span', 'mdr-file', 'projects.mdr'), pct, bar), fieldEl, coords, el('div', 'mdr-bins', ...bins));
    screen.append(root);
    mdr = { root, bins, field: null, pct, meter: bar, tip: coords.lastChild };
    progress();
    type([intro]);

    const mine = mdr;
    document.fonts.load('20px VT323').then(() => {
      if (mdr !== mine) return;
      mine.field = Refine.mount({
        root,
        field: fieldEl,
        bins,
        refined,
        onPick: pick,
        onHot: (i) => bins.forEach((b, j) => b.classList.toggle('is-hot', j === i)),
        onPoint: (p) => { coords.firstChild.textContent = `${hex(p.x)} : ${hex(p.y)}`; },
      });
    });
  }

  function progress() {
    if (!mdr) return;
    const pct = Math.round((refined.size / files.length) * 100);
    mdr.pct.textContent = `${pct}% refined`;
    mdr.meter.firstChild.style.setProperty('--p', pct);
    const touch = !matchMedia('(hover: hover)').matches;
    mdr.tip.textContent = pct === 100
      ? 'All files refined. Thank you for your diligence.'
      : `${touch ? 'Tap' : 'Hover'} the field to find the scary numbers`;
    sessionStorage.setItem('refined', JSON.stringify([...refined].map((i) => files[i].dataset.key)));
  }

  function pick(i) {
    if (!mdr) return;
    closeFile(false);
    const bin = mdr.bins[i];
    const open = () => {
      bin.classList.remove('is-receiving');
      bin.querySelector('.meter-bar i').style.setProperty('--p', 100);
      progress();
      openFile(i);
    };
    if (!refined.has(i) && mdr.field) {
      bin.classList.add('is-receiving');
      Sound.refine();
      mdr.field.refine(i, () => { if (mdr && mdr.bins[i] === bin) open(); });
    } else {
      refined.add(i);
      open();
    }
  }

  function openFile(i) {
    const a = files[i];
    const name = text(a.querySelector('h3'));
    const { w, body } = win(`${a.dataset.key}.file`, () => closeFile(true));
    w.classList.add('file');
    w.setAttribute('role', 'dialog');
    w.setAttribute('aria-label', name);
    w.tabIndex = -1;
    const lines = [
      line('ln-item', '> ', name),
      ...rows(a.querySelector('dl')),
      ...[...a.querySelectorAll(':scope > p:not(.links)')].map((p) => line('ln-p', ...clones(p))),
    ];
    const links = a.querySelector('p.links');
    if (links) lines.push(linksLine(links));
    body.append(...lines);
    mdr.root.append(w);
    openWin = { w, i };
    w.focus({ preventScroll: true });
    type(lines);
  }

  function closeFile(refocus) {
    if (!openWin) return;
    const { w, i } = openWin;
    openWin = null;
    if (finishTyping) finishTyping();
    w.remove();
    if (refocus && mdr) mdr.bins[i].focus({ preventScroll: true });
  }

  // ── Routing ───────────────────────────────────────────────────
  function route() {
    const id = location.hash.replace(/^#\/?/, '').split('/')[0];
    const view = views.find((v) => v.id === id);
    if (id && !view) history.replaceState(null, '', '#/');
    clear();
    current = view ? view.id : 'home';
    document.title = view ? `${view.dataset.label} · ${NAME}` : `${NAME} · Personnel File`;
    screen.setAttribute('aria-label', view ? view.dataset.label : 'Personnel file');
    if (!view) renderHome();
    else if (view === projects) renderProjects();
    else renderFlow(view);
    screen.scrollTop = 0;
    screen.focus({ preventScroll: true });
  }

  function go(hash) {
    Sound.select();
    if (location.hash === hash) route();
    else location.hash = hash;
  }

  function showLobby() {
    clear();
    current = null;
    terminal.hidden = true;
    terminal.classList.remove('expanding');
    terminal.style.clipPath = '';
    lobby.hidden = false;
    delete lobbyUI.dataset.off;
    lobbyUI.classList.remove('walking');
    skipBtn.hidden = true;
    Corridor.show();
    lobby.classList.remove('powering');
    void lobby.offsetWidth;
    lobby.classList.add('powering');
    document.title = `${NAME} · Personnel File`;
  }

  function showTerminal() {
    lobby.hidden = true;
    lobbyUI.dataset.off = '';
    terminal.hidden = false;
  }

  clockIn.addEventListener('click', () => {
    Sound.start();
    lobbyUI.classList.add('walking');
    skipBtn.hidden = false;
    Corridor.enter((rect) => {
      skipBtn.hidden = true;
      terminal.hidden = false;
      if (rect) {
        // The terminal grows out of the CRT's glass.
        terminal.style.clipPath = `inset(${rect.top}px ${innerWidth - rect.right}px ${innerHeight - rect.bottom}px ${rect.left}px round 16px)`;
        void terminal.offsetWidth;
        terminal.classList.add('expanding');
        terminal.style.clipPath = 'inset(0px 0px 0px 0px round 0px)';
        setTimeout(() => {
          terminal.classList.remove('expanding');
          terminal.style.clipPath = '';
          showTerminal();
        }, 820);
      } else {
        showTerminal();
      }
      go('#/');
    });
  });
  skipBtn.addEventListener('click', () => Corridor.skip());
  $('#clock-out').addEventListener('click', () => {
    history.pushState(null, '', location.pathname + location.search);
    showLobby();
  });

  addEventListener('hashchange', () => {
    if (!location.hash || location.hash === '#') {
      if (lobby.hidden) showLobby();
      return;
    }
    if (terminal.hidden) showTerminal();
    route();
  });

  // ── Input ─────────────────────────────────────────────────────
  function moveFocus(selector, delta) {
    const items = [...screen.querySelectorAll(selector)];
    if (!items.length) return;
    const now = items.findIndex((x) => x === document.activeElement || x.classList.contains('is-active'));
    const next = items[(now + delta + items.length) % items.length];
    items.forEach((x) => x.classList.toggle('is-active', x === next));
    next.focus();
  }

  addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (!lobby.hidden && terminal.hidden) {
      if (e.key === 'Escape' && Corridor.walking) Corridor.skip();
      // Enter clocks in from anywhere in the lobby, so the CTA needs no forced focus.
      else if (e.key === 'Enter' && !Corridor.walking && document.activeElement === document.body) clockIn.click();
      return;
    }
    if (terminal.hidden) return;
    Sound.start();
    const digit = /^[0-9]$/.test(e.key) ? Number(e.key) : null;

    if (openWin && e.key === 'Escape') { e.preventDefault(); closeFile(true); return; }
    if (digit === 0 || e.key === 'Escape' || e.key === 'Backspace') {
      if (current !== 'home') { e.preventDefault(); go('#/'); }
      return;
    }
    if (digit && current === 'home' && views[digit - 1]) { e.preventDefault(); go(`#/${views[digit - 1].id}`); return; }
    if (digit && current === 'projects' && files[digit - 1]) { e.preventDefault(); pick(digit - 1); return; }
    if (current === 'home' && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      e.preventDefault();
      moveFocus('.menu-item', e.key === 'ArrowDown' ? 1 : -1);
      return;
    }
    if (current === 'projects' && !openWin && /^Arrow(Left|Right)$/.test(e.key)) {
      e.preventDefault();
      moveFocus('.bin', e.key === 'ArrowRight' ? 1 : -1);
      return;
    }
    if (finishTyping && !['Tab', 'Shift', 'Enter'].includes(e.key)) finishTyping();
  });

  screen.addEventListener('click', (e) => {
    if (finishTyping && !e.target.closest('a, button')) finishTyping();
  });
  screen.addEventListener('mouseover', (e) => {
    const item = e.target.closest('.menu-item');
    if (!item) return;
    screen.querySelectorAll('.menu-item').forEach((x) => x.classList.toggle('is-active', x === item));
  });
  addEventListener('pointerdown', () => Sound.start(), { once: true });

  humBtn.setAttribute('aria-pressed', String(Sound.on));
  humBtn.addEventListener('click', () => humBtn.setAttribute('aria-pressed', String(Sound.toggle())));

  // ── Boot ──────────────────────────────────────────────────────
  if (location.hash.replace(/^#/, '')) {
    showTerminal();
    route();
  } else {
    lobby.hidden = false;
    showLobby();
  }
})();
