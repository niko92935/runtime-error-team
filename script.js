/* ============================================
   Runtime_Error — team page interactions
   ============================================ */

(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- mobile nav ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('nav-menu');

  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });

    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        menu.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('open')) {
        menu.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
  }

  /* ---------- placeholder links ---------- */
  document.querySelectorAll('a[href="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) { e.preventDefault(); });
  });

  /* ---------- scroll reveal ---------- */
  var revealTargets = document.querySelectorAll('.team-panel, .meeting-form, .quotes-grid');

  if (!reduceMotion && 'IntersectionObserver' in window) {
    revealTargets.forEach(function (el) { el.classList.add('reveal'); });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealTargets.forEach(function (el) { io.observe(el); });
  }

  /* ---------- contact form ----------
     Posts to Formspree (action URL in index.html).
     Until a real form ID is added it shows a fallback note. */
  var form = document.querySelector('.meeting-form');

  if (form) {
    var action = form.getAttribute('action') || '';
    var notConnected = action.indexOf('your-form-id') !== -1;

    if (notConnected) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var note = form.querySelector('.form-note');
        if (!note) return;
        note.hidden = false;
        note.innerHTML =
          'The form is not connected yet. Email us at ' +
          '<a href="mailto:hello@runtime-error.dev">hello@runtime-error.dev</a> ' +
          'and we will get back to you.';
      });
    }
  }
})();
