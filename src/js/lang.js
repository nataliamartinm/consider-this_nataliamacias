/* =========================================================
   LANG.JS · el botón EN | ES.

   - Inglés por defecto.
   - El idioma elegido se guarda en este navegador (localStorage)
     y se recuerda la próxima vez. (El primer ajuste lo hace un
     mini-script en el <head> de index.html, para que no "parpadee".)
   - Los textos van dos veces en el HTML (lang="en" / lang="es")
     y el CSS esconde el que no toca.
   - Las etiquetas para lectores de pantalla se cambian con
     data-label-en / data-label-es.
   ========================================================= */

(() => {
  'use strict';

  const KEY = 'consider-this-lang';
  const LANGS = ['en', 'es'];
  const root = document.documentElement;
  const buttons = Array.from(document.querySelectorAll('[data-set-lang]'));

  function apply(lang, save) {
    if (!LANGS.includes(lang)) lang = 'en';
    root.lang = lang;
    root.dataset.lang = lang;

    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.setLang === lang)));

    document.querySelectorAll('[data-label-en]').forEach(el => {
      const label = el.getAttribute(`data-label-${lang}`);
      if (label) el.setAttribute('aria-label', label);
    });

    // Textos alternativos de las fotos (data-alt-en / data-alt-es)
    document.querySelectorAll('[data-alt-en]').forEach(img => {
      const alt = img.getAttribute(`data-alt-${lang}`);
      if (alt) img.alt = alt;
    });

    if (save) {
      try { localStorage.setItem(KEY, lang); } catch (e) { /* modo privado: no pasa nada */ }
    }

    // Avisamos al motor de la revista para que traduzca sus etiquetas
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
  }

  buttons.forEach(b => b.addEventListener('click', () => apply(b.dataset.setLang, true)));

  apply(root.dataset.lang || 'en', false);
})();
