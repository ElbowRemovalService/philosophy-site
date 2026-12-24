/* Theme switcher: swaps the theme stylesheet and remembers the choice.
   Loaded synchronously from <head> so the saved theme is in place before first paint.
   Paths resolve relative to this file, so it works from the site root or any subdirectory. */
(function () {
  'use strict';

  var THEMES = ['black', 'purple', 'gold'];
  var KEY = 'theme';
  var link = document.getElementById('theme-css');
  var dir = new URL('styles/', document.currentScript.src);

  function apply(name) {
    if (THEMES.indexOf(name) === -1) name = 'black';
    try { localStorage.setItem(KEY, name); } catch (e) { /* storage unavailable */ }
    link.href = new URL(name + '.css', dir).href;
    document.documentElement.setAttribute('data-theme', name);
  }

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) { /* storage unavailable */ }
  apply(saved);

  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('a[data-theme]') : null;
    if (!t) return;
    e.preventDefault();
    apply(t.getAttribute('data-theme'));
  });
}());