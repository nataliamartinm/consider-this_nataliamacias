/* Antes de pintar nada (va en <head>, sin defer): "no-js" → "js", idioma guardado y vista (SCROLL o BOOK) */
(function () {
  var root = document.documentElement;
  root.classList.replace('no-js', 'js');
  try {
    var lang = localStorage.getItem('consider-this-lang');
    if (lang === 'en' || lang === 'es') { root.lang = lang; root.dataset.lang = lang; }
  } catch (e) {}
  // 3) la vista: SCROLL (la principal) o BOOK. ?view=book en la dirección manda; si no, la guardada
  var view = 'scroll';
  try {
    var saved = localStorage.getItem('consider-this-view');
    if (saved === 'book' || saved === 'scroll') view = saved;
  } catch (e) {}
  var asked = (location.search.match(/[?&]view=(book|scroll)/) || [])[1];
  root.dataset.view = asked || view;
})();
