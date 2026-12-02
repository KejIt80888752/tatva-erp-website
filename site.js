// TATVA ERP website: one install prompt for visitors. No outside scripts and no tracking.
(function () {
  var prompt = document.getElementById('app-prompt');
  if (!prompt) return;

  var KEY = 'tatva-app-prompt-later';
  var WEEK = 7 * 24 * 60 * 60 * 1000;
  var lastFocus = null;

  function recentlyDismissed() {
    try {
      return Date.now() < Number(window.localStorage.getItem(KEY) || 0);
    } catch (e) {
      return false;
    }
  }

  function rememberDismissal() {
    try {
      window.localStorage.setItem(KEY, String(Date.now() + WEEK));
    } catch (e) {
      // Private browsing can refuse storage. The prompt then simply shows again next time.
    }
  }

  function open() {
    lastFocus = document.activeElement;
    prompt.hidden = false;
    var first = prompt.querySelector('[data-close]');
    if (first) first.focus();
  }

  function close() {
    prompt.hidden = true;
    rememberDismissal();
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  prompt.querySelectorAll('[data-close]').forEach(function (button) {
    button.addEventListener('click', close);
  });

  // A tap on the dimmed background closes the prompt too.
  prompt.addEventListener('click', function (event) {
    if (event.target === prompt) close();
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && !prompt.hidden) close();
  });

  if (!recentlyDismissed()) window.setTimeout(open, 2500);
})();
