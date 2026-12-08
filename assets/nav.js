/* tallyfee tree navigation: tap-to-open dropdowns on touch devices (hover handles desktop). */
(function () {
  'use strict';
  var tops = document.querySelectorAll('.nav-item.has-drop > .nav-top');
  tops.forEach(function (a) {
    a.addEventListener('click', function (e) {
      var item = a.parentElement;
      /* At <=760px the nav is a hamburger panel whose drops are always
         expanded, so section tops must navigate normally — skip there. */
      if (window.matchMedia('(hover: none)').matches && !window.matchMedia('(max-width: 760px)').matches && !item.classList.contains('open')) {
        e.preventDefault();
        document.querySelectorAll('.nav-item.open').forEach(function (x) { x.classList.remove('open'); });
        item.classList.add('open');
      }
    });
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.nav-item')) {
      document.querySelectorAll('.nav-item.open').forEach(function (x) { x.classList.remove('open'); });
    }
  });
})();

/* Mobile hamburger: toggles the <=760px nav panel (see style.css; the
   panel only exists when html.js is set, so no-JS keeps the inline nav). */
(function () {
  'use strict';
  var burger = document.querySelector('.nav-burger');
  var header = document.querySelector('.site-header');
  var nav = document.getElementById('site-nav');
  if (!burger || !header || !nav) return;
  function close() {
    header.classList.remove('nav-open');
    burger.setAttribute('aria-expanded', 'false');
  }
  burger.addEventListener('click', function () {
    var open = header.classList.toggle('nav-open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) close();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && header.classList.contains('nav-open')) {
      close();
      burger.focus();
    }
  });
})();

/* Audit pass 2026-12-08: dropdown state for assistive tech, skip link,
   table header scope, keyboard access to horizontally scrolling tables.
   Done centrally here so 133 static pages do not each need the same
   boilerplate edit (which would churn every sitemap lastmod). */
(function () {
  'use strict';
  var ja = document.documentElement.lang === 'ja';
  document.querySelectorAll('.nav-item.has-drop > .nav-top').forEach(function (a) {
    a.setAttribute('aria-haspopup', 'true');
    a.setAttribute('aria-expanded', 'false');
  });
  function syncExpanded() {
    document.querySelectorAll('.nav-item.has-drop').forEach(function (item) {
      var a = item.querySelector(':scope > .nav-top');
      if (a) a.setAttribute('aria-expanded', item.classList.contains('open') ? 'true' : 'false');
    });
  }
  document.addEventListener('click', syncExpanded);
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    document.querySelectorAll('.nav-item.open').forEach(function (x) { x.classList.remove('open'); });
    syncExpanded();
  });
  var main = document.querySelector('main');
  if (main) {
    if (!main.id) main.id = 'main';
    var skip = document.createElement('a');
    skip.className = 'skip-link';
    skip.href = '#' + main.id;
    skip.textContent = ja ? '本文へスキップ' : 'Skip to content';
    document.body.insertBefore(skip, document.body.firstChild);
  }
  document.querySelectorAll('.copy-msg').forEach(function (el) { el.setAttribute('role', 'status'); });
  document.querySelectorAll('table.fees, table.batch').forEach(function (t) {
    t.querySelectorAll('tr').forEach(function (row) {
      if (row.querySelector('th') && !row.querySelector('td')) {
        row.querySelectorAll('th').forEach(function (th) { th.setAttribute('scope', 'col'); });
      }
    });
    if (t.scrollWidth > t.clientWidth + 1 && !t.hasAttribute('tabindex')) {
      t.setAttribute('tabindex', '0');
      if (!t.getAttribute('aria-label')) {
        t.setAttribute('aria-label', ja ? '横にスクロールできる表' : 'Table, scrolls horizontally');
      }
    }
  });
})();
