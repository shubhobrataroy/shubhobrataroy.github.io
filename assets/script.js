/* Progressive enhancement only: the page is complete without this file. */
(function () {
  'use strict';
  var root = document.documentElement;

  /* Theme toggle: follows the system until the visitor chooses. */
  var toggle = document.getElementById('theme-toggle');
  var mq = window.matchMedia('(prefers-color-scheme: dark)');
  function isDark() {
    var t = root.getAttribute('data-theme');
    return t ? t === 'dark' : mq.matches;
  }
  function labelToggle() {
    if (toggle) toggle.setAttribute('aria-label', isDark() ? 'Switch to light theme' : 'Switch to dark theme');
  }
  if (toggle) {
    toggle.hidden = false;
    labelToggle();
    toggle.addEventListener('click', function () {
      var next = isDark() ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      labelToggle();
    });
    if (mq.addEventListener) mq.addEventListener('change', labelToggle);
  }

  /* Copy email address. */
  var copyBtn = document.getElementById('copy-email');
  if (copyBtn && navigator.clipboard && navigator.clipboard.writeText) {
    var label = document.getElementById('copy-label');
    var status = document.getElementById('copy-status');
    copyBtn.hidden = false;
    copyBtn.addEventListener('click', function () {
      navigator.clipboard.writeText(copyBtn.getAttribute('data-email')).then(function () {
        label.textContent = 'Copied';
        status.textContent = 'Email address copied';
        setTimeout(function () { label.textContent = 'Copy address'; status.textContent = ''; }, 2500);
      }, function () {
        status.textContent = 'Could not copy. The address is shubho16.2@gmail.com';
      });
    });
  }

  /* Mark the section in view in both navigations. */
  if ('IntersectionObserver' in window) {
    var links = {};
    document.querySelectorAll('.topnav a, .tabbar a').forEach(function (a) {
      var id = a.getAttribute('href').slice(1);
      (links[id] = links[id] || []).push(a);
    });
    var current = null;
    function setCurrent(id) {
      if (id === current) return;
      if (current && links[current]) links[current].forEach(function (a) { a.removeAttribute('aria-current'); });
      current = id;
      if (id && links[id]) links[id].forEach(function (a) { a.setAttribute('aria-current', 'true'); });
    }
    var visible = {};
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { visible[e.target.id] = e.isIntersecting; });
      var order = ['top', 'work', 'ai', 'skills', 'experience', 'writing', 'contact'];
      var found = null;
      for (var i = 0; i < order.length; i++) if (visible[order[i]]) found = order[i];
      /* Writing has no tab on phones; it sits inside the Career stretch there. */
      setCurrent(found);
      if (found === 'writing' && links.experience) {
        links.experience.forEach(function (a) { if (a.closest('.tabbar')) a.setAttribute('aria-current', 'true'); });
      } else if (links.experience && found !== 'experience') {
        links.experience.forEach(function (a) { a.removeAttribute('aria-current'); });
      }
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach(function (s) { io.observe(s); });
  }
})();
