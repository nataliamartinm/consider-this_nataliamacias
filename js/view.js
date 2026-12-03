/* =========================================================
   VIEW.JS · el botón SCROLL | BOOK.

   - SCROLL (una web normal que se desliza) es la vista principal.
   - La elección se guarda en este navegador (localStorage), como
     el idioma. El primer ajuste lo hace el mini-script del <head>,
     para que no "parpadee". ?view=book en la dirección también vale.
   - Al cambiar de vista te quedas en el mismo sitio:
     en Phydelta (BOOK) → la sección Phydelta (SCROLL), y al revés.
   - En SCROLL: la barra de arriba se esconde al bajar y vuelve al
     subir, y la dirección (#berillela…) sigue a la sección que lees.
   ========================================================= */

(() => {
  'use strict';

  const KEY = 'consider-this-view';
  const root = document.documentElement;
  const buttons = Array.from(document.querySelectorAll('[data-set-view]'));
  const bar = document.querySelector('[data-s-bar]');
  const sections = () => Array.from(document.querySelectorAll('.s-sec[id]'));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const view = () => (root.dataset.view === 'book' ? 'book' : 'scroll');

  /* ---------- De una vista a la otra: ¿qué sección es? ---------- */
  // En el libro, la dirección es #berillela o #p12. #p12 → la sección de esa página
  // (la última página con dirección que hay antes, por ejemplo #p7 → #berillela).
  function anchorFromHash() {
    const h = decodeURIComponent(location.hash.slice(1));
    if (!h) return '';
    const m = /^p(\d+)$/.exec(h);
    if (!m) return h;
    const pages = (window.ConsiderThisBook && window.ConsiderThisBook.pages) || [];
    for (let i = Math.min(Number(m[1]), pages.length) - 1; i >= 0; i--) {
      if (pages[i].dataset.anchor) return pages[i].dataset.anchor;
    }
    return 'cover';
  }

  // En SCROLL: la sección que está arriba de la pantalla ahora mismo
  function currentSection() {
    const top = (bar ? bar.offsetHeight : 0) + 8;
    let found = null;
    sections().forEach(s => { if (s.getBoundingClientRect().top <= top) found = s; });
    return found || sections()[0];
  }

  function scrollToAnchor(id) {
    const el = id && document.getElementById(id);
    if (!el || !el.classList.contains('s-sec')) { window.scrollTo(0, 0); return; }
    el.scrollIntoView({ block: 'start', behavior: 'instant' });
  }

  /* ---------- Cambiar de vista ---------- */
  function apply(v, { save = false, fromSwitch = false } = {}) {
    if (v !== 'book') v = 'scroll';
    // Antes de cambiar: dónde estamos
    const anchor = fromSwitch
      ? (view() === 'scroll' ? (currentSection() || {}).id : anchorFromHash())
      : anchorFromHash();

    root.dataset.view = v;
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.setView === v)));
    if (save) {
      try { localStorage.setItem(KEY, v); } catch (e) { /* modo privado: no pasa nada */ }
    }

    if (anchor) history.replaceState(null, '', '#' + anchor);
    if (v === 'scroll') {
      showBar(true);
      scrollToAnchor(anchor);
      requestAnimationFrame(() => scrollToAnchor(anchor));   // otra vez, cuando los títulos ya tienen su tamaño
    }
    document.dispatchEvent(new CustomEvent('viewchange', { detail: { view: v } }));
  }

  buttons.forEach(b => b.addEventListener('click', () => {
    if (b.dataset.setView === view()) return;
    apply(b.dataset.setView, { save: true, fromSwitch: true });
  }));

  /* ---------- SCROLL: barra que se esconde al bajar ---------- */
  let lastY = window.scrollY;
  function showBar(on) { if (bar) bar.classList.toggle('is-hidden', !on); }

  // La dirección sigue a la sección que lees (sin llenar el historial)
  let lastId = '';
  function onScroll() {
    if (view() !== 'scroll') return;
    const y = window.scrollY;
    if (Math.abs(y - lastY) > 6) {
      showBar(y < lastY || y < 80 || (bar && bar.contains(document.activeElement)));
      lastY = y;
    }
    const s = currentSection();
    if (s && s.id !== lastId) {
      lastId = s.id;
      history.replaceState(null, '', s.id === 'cover' ? location.pathname + location.search : '#' + s.id);
    }
  }
  let queued = false;
  window.addEventListener('scroll', () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; onScroll(); });
  }, { passive: true });

  // Si alguien llega a la barra con el tabulador, se enseña
  if (bar) bar.addEventListener('focusin', () => showBar(true));

  // Enlaces internos en SCROLL (índice, barra, logo): el foco va al título de la sección
  document.addEventListener('click', e => {
    if (view() !== 'scroll') return;
    const a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = decodeURIComponent(a.getAttribute('href').slice(1));
    const el = document.getElementById(id);
    if (!el || !el.classList.contains('s-sec')) return;
    e.preventDefault();
    el.scrollIntoView({ block: 'start', behavior: reducedMotion.matches ? 'instant' : 'smooth' });
    history.replaceState(null, '', id === 'cover' ? location.pathname + location.search : '#' + id);
    lastId = id;
    const h = el.querySelector('h1, h2');
    if (h) h.focus({ preventScroll: true });
  });

  /* ---------- Arranque ---------- */
  apply(view(), { save: false });
  if (view() === 'scroll') {
    const id = anchorFromHash();
    // Después de que carguen las fuentes (los títulos cambian de tamaño), volvemos a colocarnos
    if (id && id !== 'cover') {
      scrollToAnchor(id);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => scrollToAnchor(id));
    }
  }
})();
