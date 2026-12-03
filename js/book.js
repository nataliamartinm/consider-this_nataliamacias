/* =========================================================
   BOOK.JS · el motor que pasa las páginas de la revista.

   Idea básica:
   - Cada <section class="page"> es una página (1 a 32).
   - "current" guarda en qué página estamos.
   - ORDENADOR: doble página a pantalla completa (la portada y la
     contraportada van solas, con la revista cerrada).
   - MÓVIL: una página a pantalla completa.
   - El JS le pone a cada página visible data-slot="left", "right"
     o "single", y el CSS la coloca en su sitio.

   Cómo se dobla la hoja (sin librerías):
   - Imagina que coges la esquina de la página (C0) y la llevas a
     otro punto (P). El pliegue es la línea que queda justo a mitad
     de camino entre C0 y P.
   - La parte de la hoja que queda del lado de la esquina se "refleja"
     sobre esa línea, como en un espejo: es la solapa doblada, y en
     ella se ve el reverso de la hoja (la página siguiente).
   - Con sombra en el pliegue y un brillo en la curva parece papel.
   ========================================================= */

(() => {
  'use strict';

  const book = document.querySelector('[data-book]');
  if (!book) return;

  const pages = Array.from(book.querySelectorAll('.page'));
  const total = pages.length;
  const prevBtn = document.querySelector('[data-turn="prev"]');
  const nextBtn = document.querySelector('[data-turn="next"]');
  const contentsLink = document.querySelector('[data-to-contents]');
  const live = document.querySelector('[data-live]');
  const contentsPage = pages.findIndex(p => p.dataset.anchor === 'contents') + 1;

  // Debe coincidir con la @media de css/book.css
  const spreadQuery = window.matchMedia('(min-width: 900px) and (orientation: landscape)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const TURN_MS = { spread: 950, full: 1150, single: 700 };   // duración de pasar página

  const WORDS = {
    en: { page: 'Page', pages: 'Pages', of: 'of', next: 'Next page', prev: 'Previous page', open: 'Open the magazine' },
    es: { page: 'Página', pages: 'Páginas', of: 'de', next: 'Página siguiente', prev: 'Página anterior', open: 'Abrir la revista' }
  };

  let current = 1;     // página actual

  // ¿Se está viendo la revista? (en la vista SCROLL el libro está escondido y no escucha teclas ni direcciones)
  const isBookView = () => document.documentElement.dataset.view === 'book';
  let active = null;   // la hoja que se está moviendo ahora (o null)

  /* ---------- Pequeñas ayudas ---------- */
  const clamp = n => Math.min(Math.max(n, 1), total);
  const pageEl = n => (n ? pages[n - 1] : null);
  const isSpread = () => spreadQuery.matches;
  const visible = view => view.filter(Boolean);
  const firstOf = view => visible(view)[0];
  const lastOf = view => { const v = visible(view); return v[v.length - 1]; };
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  // Qué páginas se ven a la vez cuando estás en la página n.
  // Móvil: [n]. Ordenador: [izquierda, derecha], salvo la portada y la
  // contraportada, que van solas y a pantalla completa: [1] y [32].
  // Ejemplos: 1 → [1] · 5 → [4, 5] · 31 → [30, 31] · 32 → [32]
  function viewOf(n) {
    if (!isSpread() || n === 1 || n === total) return [n];
    const left = n % 2 === 0 ? n : n - 1;
    return [left, left + 1 < total ? left + 1 : null];
  }

  // Ranura de una página que va sola: "full" (ordenador) o "single" (móvil)
  const soloSlot = () => (isSpread() ? 'full' : 'single');

  // Revista cerrada por delante, abierta, cerrada por detrás, o móvil
  function bookState(view) {
    if (view.length === 1) {
      if (!isSpread()) return 'single';
      return view[0] === 1 ? 'front' : 'back';
    }
    return 'open';
  }

  // Coloca todas las páginas de una vista (sin animación)
  function showView(view, interactive = false) {
    if (view.length === 1) {
      show(view[0], soloSlot(), interactive);
    } else {
      show(view[0], 'left', interactive);
      show(view[1], 'right', interactive);
    }
  }

  /* ---------- Capas del doblez (sombras, brillo y reverso en blanco) ---------- */
  function layer(className, child) {
    const el = document.createElement('div');
    el.className = className;
    el.setAttribute('aria-hidden', 'true');
    if (child) el.appendChild(child);
    book.appendChild(el);
    return el;
  }
  function strip(className) {
    const el = document.createElement('i');
    el.className = className;
    return el;
  }
  const underStrip = strip('curl-strip curl-strip--under');   // sombra sobre la página de debajo
  const overStrip = strip('curl-strip curl-strip--over');     // sombra + brillo de la curva
  const dropShape = strip('curl-drop__shape');                // silueta de la solapa (para su sombra)
  const layerUnder = layer('curl-layer curl-under', underStrip);
  const layerDrop = layer('curl-layer curl-drop', dropShape);
  const blank = layer('curl-blank');                          // reverso en blanco (móvil)
  const layerOver = layer('curl-layer curl-over', overStrip);

  /* ---------- Colocar páginas ---------- */
  function clearPages() {
    pages.forEach(p => {
      p.removeAttribute('data-slot');
      p.toggleAttribute('inert', true);   // inert = no se puede tabular ni leer
      p.style.clipPath = '';
      p.style.transform = '';
      p.style.zIndex = '';
      p.style.visibility = '';
    });
  }

  function show(n, slot, interactive = false) {
    const el = pageEl(n);
    if (!el) return null;
    el.dataset.slot = slot;
    el.toggleAttribute('inert', !interactive);
    return el;
  }

  // Dibuja la vista actual, sin hojas moviéndose
  function render() {
    const view = viewOf(current);
    clearPages();
    showView(view, true);
    book.dataset.state = bookState(view);
  }

  /* =========================================================
     LA HOJA QUE SE DOBLA
     Todo se mide en píxeles desde la esquina de arriba a la
     izquierda de la revista.
     ========================================================= */

  // Prepara una hoja: qué página se dobla, cuál es su reverso y qué queda debajo
  function beginCurl(target, forward, cornerY) {
    const spread = isSpread();
    const from = viewOf(current);
    const to = viewOf(target);
    const W = book.clientWidth;
    const H = book.clientHeight;
    const w = spread ? W / 2 : W;    // ancho de una página
    const s = { target, forward, spread, w, H, mode: 'auto', tween: 0, kind: spread ? 'spread' : 'single' };

    clearPages();

    if (spread && (from.length === 1 || to.length === 1)) {
      // PORTADA o CONTRAPORTADA (pantalla completa): la hoja es toda la pantalla.
      // - Abrir: la portada se dobla y se va → debajo aparece la doble página.
      // - Cerrar: la contraportada entra desdoblándose y tapa la doble página.
      const sweepIn = to.length === 1;              // la tapa entra (cerrar)
      const leaf = sweepIn ? to[0] : from[0];
      const atLeft = leaf === 1;                    // portada: lomo a la izquierda · contraportada: a la derecha
      showView(sweepIn ? from : to);                // lo que queda debajo
      s.front = show(leaf, 'full');
      s.back = null;                                // su cara interior: papel en blanco
      s.kind = 'full';
      s.sweepIn = sweepIn;
      s.w = W;
      s.sx = atLeft ? 0 : W;
      s.x0 = 0; s.x1 = W;
      s.frontX = 0;
      s.k = W;
      s.C0 = { x: atLeft ? W : 0, y: cornerY };
      s.E = { x: atLeft ? -W : 2 * W, y: cornerY };
      s.start = sweepIn ? s.E : s.C0;
      s.goal = sweepIn ? s.C0 : s.E;
    } else if (spread) {
      s.sx = w;                       // el lomo está en el centro
      if (forward) {
        // Se dobla la página derecha hacia la izquierda
        show(from[0], 'left');
        show(to[1], 'right');
        s.front = show(from[1], 'right');
        s.back = show(to[0], 'curl');
        s.x0 = w; s.x1 = 2 * w;
        s.C0 = { x: 2 * w, y: cornerY };
        s.E = { x: 0, y: cornerY };
        s.k = 2 * w; s.frontX = w;
      } else {
        // Se dobla la página izquierda hacia la derecha
        show(to[0], 'left');
        show(from[1], 'right');
        s.front = show(from[0], 'left');
        s.back = show(to[1], 'curl');
        s.x0 = 0; s.x1 = w;
        s.C0 = { x: 0, y: cornerY };
        s.E = { x: 2 * w, y: cornerY };
        s.k = w; s.frontX = 0;
      }
      s.start = s.C0;
      s.goal = s.E;
    } else {
      // Móvil: la hoja se dobla desde el borde derecho; su reverso es papel en blanco
      s.sx = 0;
      s.x0 = 0; s.x1 = w;
      s.C0 = { x: w, y: cornerY };
      s.E = { x: -w, y: cornerY };
      s.k = w; s.frontX = 0;
      s.back = null;
      if (forward) {
        show(to[0], 'single');
        s.front = show(from[0], 'single');
        s.start = s.C0; s.goal = s.E;
      } else {
        // Hacia atrás: la página anterior vuelve "desdoblándose" encima
        show(from[0], 'single');
        s.front = show(to[0], 'single');
        s.start = s.E; s.goal = s.C0;
      }
    }

    // Mientras se mueve, las páginas que ya veías se pueden seguir usando
    visible(from).forEach(n => pageEl(n).removeAttribute('inert'));

    if (s.front) s.front.style.zIndex = 2;
    s.backEl = s.back || blank;
    s.backEl.style.zIndex = 5;
    blank.classList.toggle('is-on', !s.back);
    blank.style.width = `${s.w}px`;
    blank.style.height = `${H}px`;

    s.span = dist(s.C0, s.E);
    s.P = { ...s.start };
    active = s;
    return s;
  }

  // La hoja está sujeta al lomo: la esquina no puede alejarse más de lo que mide la página
  function constrain(s, P) {
    P = { x: P.x, y: P.y };
    if (s.C0.y === 0) P.y = Math.max(P.y, 0);
    else P.y = Math.min(P.y, s.H);
    const A = { x: s.sx, y: s.C0.y };          // punta del lomo del mismo lado (arriba o abajo)
    const B = { x: s.sx, y: s.H - s.C0.y };    // punta del lomo del lado contrario
    let d = dist(P, A);
    if (d > s.w) P = { x: A.x + (P.x - A.x) * s.w / d, y: A.y + (P.y - A.y) * s.w / d };
    const diag = Math.hypot(s.w, s.H);
    d = dist(P, B);
    if (d > diag) P = { x: B.x + (P.x - B.x) * diag / d, y: B.y + (P.y - B.y) * diag / d };
    return P;
  }

  // Recorta un polígono y se queda con la parte donde f(punto) >= 0
  function clipPoly(pts, f) {
    const out = [];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      const b = pts[(i + 1) % pts.length];
      const fa = f(a);
      const fb = f(b);
      if (fa >= 0) out.push(a);
      if ((fa >= 0) !== (fb >= 0)) {
        const t = fa / (fa - fb);
        out.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
      }
    }
    return out;
  }

  const polygon = pts => (pts.length > 2
    ? `polygon(${pts.map(p => `${p.x.toFixed(1)}px ${p.y.toFixed(1)}px`).join(', ')})`
    : 'polygon(0 0, 0 0, 0 0)');

  // Dibuja la hoja con la esquina en el punto P
  function draw(s, P) {
    P = constrain(s, P);
    s.P = P;
    const { C0, H } = s;
    const len = dist(C0, P);

    if (len < 0.5) {                     // hoja plana: nada que doblar
      if (s.front) s.front.style.clipPath = '';
      s.backEl.style.visibility = 'hidden';
      book.classList.remove('is-curling'); document.documentElement.classList.remove('is-curling');
      return;
    }
    book.classList.add('is-curling'); document.documentElement.classList.add('is-curling');
    s.backEl.style.visibility = 'visible';

    // El pliegue: pasa por M (punto medio) y n apunta hacia la esquina
    const n = { x: (C0.x - P.x) / len, y: (C0.y - P.y) / len };
    const M = { x: (C0.x + P.x) / 2, y: (C0.y + P.y) / 2 };
    const side = X => (X.x - M.x) * n.x + (X.y - M.y) * n.y;
    const reflect = X => { const d = 2 * side(X); return { x: X.x - d * n.x, y: X.y - d * n.y }; };

    const sheet = [{ x: s.x0, y: 0 }, { x: s.x1, y: 0 }, { x: s.x1, y: H }, { x: s.x0, y: H }];
    const stays = clipPoly(sheet, X => -side(X));   // parte de la hoja que sigue plana
    const lifted = clipPoly(sheet, side);           // parte que se levanta (lado de la esquina)
    const flap = lifted.map(reflect);               // dónde cae la solapa doblada

    // 1 · Página de delante: solo se ve la parte que sigue plana
    if (s.front) s.front.style.clipPath = polygon(stays.map(p => ({ x: p.x - s.frontX, y: p.y })));

    // 2 · Reverso: la página siguiente, girada y colocada sobre la solapa
    const r1 = { x: 1 - 2 * n.x * n.x, y: -2 * n.x * n.y };
    const r2 = { x: -2 * n.x * n.y, y: 1 - 2 * n.y * n.y };
    const md = 2 * (M.x * n.x + M.y * n.y);
    const e = s.k * r1.x + md * n.x;
    const f = s.k * r1.y + md * n.y;
    s.backEl.style.transform = `matrix(${-r1.x}, ${-r1.y}, ${r2.x}, ${r2.y}, ${e}, ${f})`;
    s.backEl.style.clipPath = polygon(lifted.map(p => ({ x: s.k - p.x, y: p.y })));

    // 3 · Luz y sombra: más intensas a mitad del giro, suaves al principio y al final
    const p = Math.min(1, len / s.span);
    const strength = Math.min(1, p * 6) * Math.min(1, (1 - p) * 4);
    const angle = Math.atan2(n.x, -n.y);
    const long = 3 * (s.w + H);
    const half = len / 2;                            // distancia del pliegue a la esquina
    const shadow = Math.min(half * 0.5 + 10, 90);

    layerUnder.style.clipPath = polygon(lifted);
    layerDrop.style.opacity = strength;
    dropShape.style.clipPath = polygon(flap);
    layerOver.style.clipPath = polygon(flap);
    layerUnder.style.opacity = strength;
    layerOver.style.opacity = Math.max(strength, 0.35);

    underStrip.style.width = `${long}px`;
    underStrip.style.height = `${shadow}px`;
    underStrip.style.transform = `translate(${M.x}px, ${M.y}px) rotate(${angle}rad) translate(${-long / 2}px, ${-shadow}px)`;
    overStrip.style.width = `${long}px`;
    overStrip.style.height = `${Math.max(half, 1)}px`;
    overStrip.style.transform = `translate(${M.x}px, ${M.y}px) rotate(${angle}rad) translate(${-long / 2}px, 0)`;
  }

  // Mueve la esquina de la hoja hasta un punto, con una curva suave
  function tween(s, to, ms, lift = 0) {
    const id = ++s.tween;
    const from = { ...s.P };
    return new Promise(resolve => {
      if (reducedMotion.matches || ms <= 0) { draw(s, to); resolve(true); return; }
      const t0 = performance.now();
      const step = now => {
        if (s.ended || s.tween !== id) { resolve(false); return; }
        const t = Math.min(1, (now - t0) / ms);
        const k = ease(t);
        draw(s, {
          x: from.x + (to.x - from.x) * k,
          y: from.y + (to.y - from.y) * k - Math.sin(Math.PI * k) * lift
        });
        if (t < 1) requestAnimationFrame(step);
        else resolve(true);
      };
      requestAnimationFrame(step);
    });
  }

  // Al pasar con flechas o teclado, la esquina sube un poco en arco (como una mano)
  const liftFor = s => (s.C0.y === 0 ? -1 : 1) * s.H * (s.kind === 'spread' ? 0.16 : 0.1);

  // Termina la hoja: completada (pasa la página) o cancelada (vuelve a su sitio)
  function endCurl(s, completed, options = {}) {
    if (s.ended) return;
    s.ended = true;
    if (active === s) active = null;
    book.classList.remove('is-curling', 'can-grab'); document.documentElement.classList.remove('is-curling');
    blank.classList.remove('is-on');
    blank.style.transform = '';
    blank.style.clipPath = '';
    blank.style.visibility = '';
    if (completed) current = s.target;
    render();
    if (completed) settle(options);
  }

  // Si una hoja se está moviendo y llega otra orden, la terminamos ya
  function finishActive() {
    if (!active) return;
    const s = active;
    endCurl(s, s.mode === 'auto' || (s.mode === 'release' && s.willComplete));
  }

  /* ---------- Ir a una página ---------- */
  let jumpId = 0;   // cada salto nuevo cancela el "hojeo" anterior

  // Pasa UNA hoja hasta la página target. speed < 1 = más rápido.
  // Devuelve una promesa que dice si terminó (true) o fue interrumpida (false).
  function turnOnce(target, options = {}, speed = 1) {
    target = clamp(target);
    finishActive();

    const from = viewOf(current);
    const to = viewOf(target);

    // Misma vista, o "reducir movimiento" activado: cambio directo
    if (firstOf(from) === firstOf(to) || reducedMotion.matches) {
      current = target;
      render();
      settle(options);
      return Promise.resolve(true);
    }

    const forward = firstOf(to) > firstOf(from);
    const s = beginCurl(target, forward, book.clientHeight);   // se coge por la esquina de abajo
    draw(s, s.start);
    return turnToGoal(s, options, speed);
  }

  function turnToGoal(s, options = {}, speed = 1) {
    s.mode = 'auto';
    const ms = TURN_MS[s.kind] * speed * Math.max(0.35, dist(s.P, s.goal) / s.span);
    return tween(s, s.goal, ms, liftFor(s)).then(ok => {
      if (ok) endCurl(s, true, options);
      return ok;
    });
  }

  function goTo(target, options = {}) {
    jumpId++;
    turnOnce(target, options);
  }

  // Salto desde el índice: si está lejos, se "hojean" unas páginas rápidas
  // (como pasar el pulgar por el canto) y se frena en la página elegida.
  function jumpTo(target) {
    target = clamp(target);
    const a = firstOf(viewOf(current));
    const b = firstOf(viewOf(target));
    const perView = isSpread() ? 2 : 1;
    const between = Math.floor(Math.abs(b - a) / perView) - 1;   // vistas que hay entre medias
    if (between < 1 || reducedMotion.matches) { goTo(target); return; }

    const id = ++jumpId;
    const count = Math.min(4, between);
    const stops = [];
    for (let i = 1; i <= count; i++) stops.push(Math.round(a + (b - a) * i / (count + 1)));
    stops.push(target);

    (async () => {
      for (let i = 0; i < stops.length; i++) {
        if (id !== jumpId) return;                 // alguien pulsó otra cosa: paramos
        const last = i === stops.length - 1;
        const ok = await turnOnce(stops[i], last ? {} : { quiet: true }, last ? 0.75 : 0.3);
        if (!ok) return;
      }
    })();
  }

  // Flechas: si la esquina ya está levantada (ratón encima), seguimos esa misma hoja
  function next() {
    if (active && active.mode === 'peek' && active.forward && !active.leaving) { jumpId++; turnToGoal(active); return; }
    goTo(lastOf(viewOf(current)) + 1);
  }
  function prev() {
    if (active && active.mode === 'peek' && !active.forward && !active.leaving) { jumpId++; turnToGoal(active); return; }
    goTo(firstOf(viewOf(current)) - 1);
  }

  /* ---------- Después de pasar página ---------- */
  function headingOf(nums) {
    for (const n of nums) {
      const h = pageEl(n).querySelector('h1, h2, h3');
      if (h) return h;
    }
    return null;
  }

  function settle({ moveFocus = true, announce = true, quiet = false } = {}) {
    if (quiet) return;   // páginas de paso mientras se hojea: no tocamos nada
    const nums = visible(viewOf(current));
    const lang = WORDS[document.documentElement.lang] ? document.documentElement.lang : 'en';
    const w = WORDS[lang];
    const range = nums.join('–');

    // Flechas de las esquinas: sin "atrás" en la portada ni "adelante" en la contraportada
    const onCover = nums[0] === 1;
    prevBtn.hidden = onCover;
    nextBtn.hidden = nums[nums.length - 1] >= total;
    nextBtn.classList.toggle('is-cover', onCover);
    nextBtn.setAttribute('aria-label', onCover ? w.open : w.next);
    prevBtn.setAttribute('aria-label', w.prev);

    // "Contents": no hace falta en la portada ni en el propio índice
    if (contentsLink) contentsLink.hidden = onCover || nums.includes(contentsPage);

    // Dirección (#berillela, #p6…) sin crear historial en cada página
    const anchored = nums.map(pageEl).find(p => p.dataset.anchor);
    const hash = '#' + (anchored ? anchored.dataset.anchor : 'p' + nums[0]);
    if (isBookView() && location.hash !== hash) history.replaceState(null, '', hash);

    // Aviso para lectores de pantalla
    const heading = headingOf(nums);
    if (announce) {
      live.textContent = `${nums.length > 1 ? w.pages : w.page} ${range} ${w.of} ${total}` +
        (heading ? ` · ${heading.innerText.trim()}` : '');
    }

    // Si el foco se ha quedado en una página escondida, lo llevamos al título nuevo
    if (moveFocus && heading) {
      const a = document.activeElement;
      if (!a || a === document.body || a.disabled || a.hidden || a.closest('.page[inert]')) {
        heading.focus({ preventScroll: true });
      }
    }
  }

  /* ---------- Leer la dirección: #berillela → página 4, #p6 → página 6 ---------- */
  function pageFromHash() {
    const h = decodeURIComponent(location.hash.slice(1));
    if (!h) return 1;
    const m = /^p(\d+)$/.exec(h);
    if (m) return clamp(Number(m[1]));
    const found = pages.findIndex(p => p.dataset.anchor === h);
    return found >= 0 ? found + 1 : 1;
  }

  /* =========================================================
     COGER LA HOJA CON EL RATÓN O EL DEDO
     ========================================================= */

  function toBook(e) {
    const r = book.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  // ¿Se puede coger la hoja en este punto? (borde exterior de la página)
  function zoneAt(pt, pointerType) {
    const view = viewOf(current);
    const canNext = lastOf(view) < total;
    const canPrev = firstOf(view) > 1;
    if (!isSpread()) return { single: true, canNext, canPrev };
    const W = book.clientWidth;
    const edge = (W / 2) * (pointerType === 'mouse' ? 0.16 : 0.3);
    if (canNext && pt.x > W - edge && pt.x <= W) return { forward: true };
    if (canPrev && pt.x < edge && pt.x >= 0) return { forward: false };
    return null;
  }

  let drag = null;
  let suppressClick = false;

  function startPress(e, zone, fromCorner) {
    const pt = toBook(e);
    drag = {
      id: e.pointerId, el: e.target, start: pt, zone, fromCorner,
      s: null, hist: [{ x: pt.x, t: e.timeStamp }]
    };
  }

  // Empezar a coger la hoja: en el borde de la página…
  book.addEventListener('pointerdown', e => {
    if (e.button !== 0 || !e.isPrimary) return;
    const zone = zoneAt(toBook(e), e.pointerType);
    if (zone) startPress(e, zone, false);
  });
  // …o justo encima de una esquina doblada
  [[prevBtn, false], [nextBtn, true]].forEach(([btn, forward]) => {
    btn.addEventListener('pointerdown', e => {
      if (e.button !== 0 || !e.isPrimary) return;
      startPress(e, { forward }, true);
    });
  });

  // El movimiento se sigue en toda la pantalla (aunque salgas de la página)
  document.addEventListener('pointermove', e => {
    const pt = toBook(e);
    if (!drag) {
      if (e.pointerType === 'mouse' && book.contains(e.target)) hover(pt);
      return;
    }
    if (e.pointerId !== drag.id) return;

    if (!drag.s) {
      const dx = pt.x - drag.start.x;
      const dy = pt.y - drag.start.y;
      if (Math.hypot(dx, dy) < 8) return;          // aún es un clic, no un arrastre
      let forward = drag.zone.forward;
      if (drag.zone.single) {
        if (Math.abs(dx) < Math.abs(dy) * 1.2) { drag = null; return; }   // vertical: deja hacer scroll
        forward = dx < 0;
        if (forward ? !drag.zone.canNext : !drag.zone.canPrev) { drag = null; return; }
      }
      const view = viewOf(current);
      const target = forward ? lastOf(view) + 1 : firstOf(view) - 1;
      const cornerY = drag.start.y < book.clientHeight / 2 ? 0 : book.clientHeight;

      // Si la esquina ya estaba levantada (al pasar el ratón), seguimos con esa misma hoja
      let s = active && active.mode === 'peek' && active.forward === forward && active.C0.y === cornerY ? active : null;
      if (!s) {
        finishActive();
        s = beginCurl(target, forward, cornerY);
        draw(s, s.start);
      }
      s.mode = 'drag';
      s.tween++;                                   // para cualquier animación que estuviera en marcha
      drag.s = s;
      drag.base = { ...s.P };
      drag.start = pt;
      try { drag.el.setPointerCapture(e.pointerId); } catch (err) { /* sin captura, también funciona */ }
      document.documentElement.classList.add('is-dragging');
      suppressClick = true;
    }

    // En el móvil (y cuando la contraportada entra), medio gesto = media hoja
    const factor = drag.s.kind === 'single' || drag.s.sweepIn ? 2 : 1;
    draw(drag.s, {
      x: drag.base.x + (pt.x - drag.start.x) * factor,
      y: drag.base.y + (pt.y - drag.start.y)
    });
    drag.hist.push({ x: pt.x, t: e.timeStamp });
    if (drag.hist.length > 6) drag.hist.shift();
  });

  function release(e, cancelled) {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag;
    drag = null;
    document.documentElement.classList.remove('is-dragging');
    setTimeout(() => { suppressClick = false; }, 60);

    if (!d.s) {
      // Clic sin arrastrar. En la esquina doblada lo hace su propio "click" (next/prev).
      // En el borde de la página con la esquina levantada: pasa la página.
      if (!cancelled && !d.fromCorner && active && active.mode === 'peek') turnToGoal(active);
      return;
    }

    const s = d.s;
    const a = d.hist[0];
    const b = d.hist[d.hist.length - 1];
    const vx = (b.x - a.x) / Math.max(1, b.t - a.t);          // velocidad (px/ms)
    const dir = Math.sign(s.goal.x - s.start.x);
    const progress = 1 - dist(s.goal, s.P) / dist(s.goal, s.start);
    const flick = vx * dir;
    const complete = !cancelled && (flick > 0.35 || (progress > (s.spread ? 0.4 : 0.3) && flick > -0.35));

    s.mode = 'release';
    s.willComplete = complete;
    const dest = complete ? s.goal : s.start;
    const ms = 200 + 500 * dist(dest, s.P) / s.span;
    tween(s, dest, ms).then(ok => { if (ok) endCurl(s, complete); });
  }
  document.addEventListener('pointerup', e => release(e, false));
  document.addEventListener('pointercancel', e => release(e, true));

  // Después de arrastrar, que no se dispare un clic sin querer (en un enlace o en la esquina)
  document.addEventListener('click', e => {
    if (!suppressClick) return;
    suppressClick = false;
    e.preventDefault();
    e.stopPropagation();
  }, true);

  // Ratón cerca de una esquina: la esquina se levanta un poco ("cógeme")
  function hover(pt) {
    if (!isSpread() || reducedMotion.matches) return;
    if (active && active.mode !== 'peek') return;
    const H = book.clientHeight;
    const zone = zoneAt(pt, 'mouse');
    book.classList.toggle('can-grab', !!zone);

    let corner = null;
    if (zone) {
      if (pt.y < H * 0.2) corner = { forward: zone.forward, y: 0 };
      else if (pt.y > H * 0.8) corner = { forward: zone.forward, y: H };
    }

    if (active) {
      if (corner && corner.forward === active.forward && corner.y === active.C0.y && !active.leaving) return;
      peekOut();
      return;
    }
    if (!corner) return;

    const view = viewOf(current);
    const target = corner.forward ? lastOf(view) + 1 : firstOf(view) - 1;
    // Si la siguiente es la portada o la contraportada (entran desde fuera), no hay esquina que levantar
    if (viewOf(target).length === 1) return;
    const s = beginCurl(target, corner.forward, corner.y);
    s.mode = 'peek';
    draw(s, s.start);
    const k = Math.min(s.w, H) * 0.09;
    tween(s, {
      x: s.start.x + (corner.forward ? -k : k),
      y: s.start.y + (corner.y === 0 ? k : -k)
    }, 280);
  }

  function peekOut() {
    const s = active;
    if (!s || s.mode !== 'peek' || s.leaving) return;
    s.leaving = true;
    tween(s, s.start, 220).then(ok => { if (ok) endCurl(s, false); });
  }

  book.addEventListener('pointerleave', e => {
    // Si el ratón pasa de la esquina a su flecha, la esquina sigue levantada
    if (e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest('.corner')) return;
    if (e.pointerType === 'mouse' && !drag) {
      book.classList.remove('can-grab');
      peekOut();
    }
  });

  /* ---------- Flechas de las esquinas y teclado ---------- */
  prevBtn.addEventListener('click', prev);
  nextBtn.addEventListener('click', next);

  // Ratón sobre una flecha: la esquina de la hoja se levanta un poco (invita a pasar)
  [[prevBtn, false], [nextBtn, true]].forEach(([btn, forward]) => {
    btn.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse' || drag) return;
      const W = book.clientWidth;
      const H = book.clientHeight;
      hover({ x: forward ? W - 2 : 2, y: H - 2 });
    });
    btn.addEventListener('pointerleave', e => {
      if (e.pointerType !== 'mouse') return;
      if (e.relatedTarget && book.contains(e.relatedTarget)) return;   // vuelve a la página: lo decide la página
      book.classList.remove('can-grab');
      peekOut();
    });
  });

  // ← → (y Re Pág / Av Pág) para pasar, Inicio / Fin para ir a portada / contraportada
  document.addEventListener('keydown', e => {
    if (!isBookView()) return;
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.target.closest && e.target.closest('input, textarea, select, [contenteditable]')) return;
    switch (e.key) {
      case 'ArrowRight': case 'PageDown': next(); break;
      case 'ArrowLeft': case 'PageUp': prev(); break;
      case 'Home': goTo(1); break;
      case 'End': goTo(total); break;
      default: return;
    }
    e.preventDefault();
  });

  // Enlaces del índice (#berillela…) y botones atrás/adelante del navegador
  window.addEventListener('hashchange', () => { if (isBookView()) jumpTo(pageFromHash()); });

  // Al pasar de SCROLL a BOOK (js/view.js): abrimos la revista en la página de la dirección, sin animación
  document.addEventListener('viewchange', e => {
    if (e.detail.view !== 'book') return;
    finishActive();
    current = pageFromHash();
    render();
    settle({ moveFocus: false, announce: true });
  });

  // Al cambiar de idioma (lang.js), traducimos las etiquetas de las esquinas
  document.addEventListener('langchange', () => settle({ moveFocus: false, announce: false }));

  // Al girar el móvil o cambiar el tamaño de la ventana: misma página, nuevo modo
  function relayout() {
    finishActive();
    render();
    settle({ moveFocus: false, announce: false });
  }
  spreadQuery.addEventListener('change', relayout);
  window.addEventListener('resize', () => { if (active) finishActive(); });

  /* ---------- Arranque ---------- */
  // El primer título de cada página puede recibir el foco al pasar página
  pages.forEach(p => {
    const h = p.querySelector('h1, h2, h3');
    if (h && !h.hasAttribute('tabindex')) h.setAttribute('tabindex', '-1');
  });

  current = pageFromHash();
  render();
  settle({ moveFocus: false, announce: false });

  // Para que otros scripts (el botón de idioma, paso 2) puedan refrescar el contador
  window.ConsiderThisBook = { goTo, jumpTo, refresh: () => settle({ moveFocus: false, announce: false }), pages };
})();
