/* EN | ES, "Descargar PDF" (descarga el PDF ya hecho del idioma que se ve) e "Imprimir" (ventana de imprimir) */
(function () {
  var root = document.documentElement;
  var buttons = Array.prototype.slice.call(document.querySelectorAll('[data-set-lang]'));
  var download = document.querySelector('[data-download]');
  function apply(lang, save) {
    root.lang = lang; root.dataset.lang = lang;
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.setLang === lang)); });
    download.href = '../assets/pdf/cv/natalia-martin-macias-cv-' + lang + '.pdf';
    download.setAttribute('download', 'Natalia-Martin-Macias-CV-' + lang.toUpperCase() + '.pdf');
    document.title = (lang === 'es' ? 'CV · ' : 'CV · ') + 'Natalia Martín Macías · by nat';
    if (save) { try { localStorage.setItem('consider-this-lang', lang); } catch (e) {} }
  }
  buttons.forEach(function (b) { b.addEventListener('click', function () { apply(b.dataset.setLang, true); }); });
  apply(root.dataset.lang || 'en', false);
  document.querySelector('[data-print]').addEventListener('click', function () { window.print(); });
})();
