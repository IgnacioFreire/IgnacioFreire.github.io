// Apply the saved theme before first paint (dark by default). Loaded synchronously from
// <head>; a separate file so the Content Security Policy does not need an inline exception.
(function () {
  try {
    var t = localStorage.getItem('theme');
    if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t;
  } catch (e) {}
})();
