/* =========================================================
   PAGES.JS · pequeños ajustes de diseño de las páginas.

   1. data-fit: ajusta el tamaño de letra de un titular para que
      ocupe EXACTAMENTE el ancho disponible (como la cabecera de
      una revista). El tamaño se guarda también en la variable
      CSS --fit de la página.
   (Los tamaños del texto son FIJOS: un tamaño por tipo de texto,
   definidos en css/base.css. Aquí no se cambian.)

   Se recalcula si cambia el tamaño de la página, cuando cargan
   las fuentes y al cambiar de idioma.
   ========================================================= */

(() => {
  'use strict';

  /* ---------- 1 · Titulares a todo el ancho ---------- */
  const fitItems = Array.from(document.querySelectorAll('[data-fit]'));

  function fitTitle(el) {
    const inner = el.firstElementChild;      // el texto, en una caja que mide lo que mide el texto
    const target = el.clientWidth;           // el ancho que tiene que llenar
    if (!inner || !target) return;
    el.style.fontSize = '100px';             // medimos con 100 px…
    const width = inner.offsetWidth;
    if (!width) return;
    const size = Math.floor((100 * target / width) * 100) / 100;   // …y hacemos regla de tres
    el.style.fontSize = `${size}px`;
    const page = el.closest('.page');
    if (page) page.style.setProperty('--fit', `${size}px`);
  }

  /* ---------- 2 · Sección flexible ----------
     Si la página de apertura no cabe en la pantalla, su última sección
     pasa al principio de la página siguiente (allí hay una copia escondida).
     En pantallas grandes se queda en la apertura y no deja huecos. */
  const flexPairs = Array.from(document.querySelectorAll('.flex-sec:not(.is-copy)')).map(a => ({
    a, b: document.querySelector(`.flex-sec.is-copy[data-flex="${a.dataset.flex}"]`), page: a.closest('.page')
  })).filter(x => x.b && x.page);

  function placeFlex() {
    flexPairs.forEach(({ a, b, page }) => {
      a.hidden = false; b.hidden = true;
      if (page.scrollHeight > page.clientHeight + 1) { a.hidden = true; b.hidden = false; }
    });
  }

  const fitAll = () => { fitItems.forEach(fitTitle); placeFlex(); };

  fitAll();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitAll);
  document.addEventListener('langchange', fitAll);

  const watched = new Set([...fitItems.map(el => el.closest('.page') || el), ...flexPairs.map(x => x.page)]);
  if ('ResizeObserver' in window) {
    let queued = false;
    const ro = new ResizeObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; fitAll(); });
    });
    watched.forEach(el => ro.observe(el));
  } else {
    window.addEventListener('resize', fitAll);
  }
})();
