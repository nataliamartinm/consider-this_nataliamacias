/* EN | ES y "Descargar PDF" (abre la ventana de imprimir: "Guardar como PDF") */
(function () {
  var root = document.documentElement;
  var buttons = Array.prototype.slice.call(document.querySelectorAll('[data-set-lang]'));
  function apply(lang, save) {
    root.lang = lang; root.dataset.lang = lang;
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.setLang === lang)); });
    document.title = (lang === 'es' ? 'CV · ' : 'CV · ') + 'Natalia Martín Macías · by nat';
    if (save) { try { localStorage.setItem('consider-this-lang', lang); } catch (e) {} }
  }
  buttons.forEach(function (b) { b.addEventListener('click', function () { apply(b.dataset.setLang, true); }); });
  apply(root.dataset.lang || 'en', false);
  document.querySelector('[data-print]').addEventListener('click', function () { window.print(); });
})();
