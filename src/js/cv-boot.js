/* Idioma del CV antes de pintar (va en <head>, sin defer): ?lang=en|es manda; si no, el guardado; si no, inglés */
(function () {
  var root = document.documentElement, lang = 'en';
  try {
    var saved = localStorage.getItem('consider-this-lang');
    if (saved === 'en' || saved === 'es') lang = saved;
  } catch (e) {}
  var asked = (location.search.match(/[?&]lang=(en|es)/) || [])[1];
  if (asked) lang = asked;
  root.lang = lang;
  root.dataset.lang = lang;
})();
