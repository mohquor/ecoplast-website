(function () {
  'use strict';
  // Mobile menu
  var btn = document.querySelector('.menu-btn');
  var menu = document.getElementById('menu');
  function setMenu(open) {
    menu.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  btn.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  // Highlight the current section in the navigation
  var links = Array.prototype.slice.call(menu.querySelectorAll('a[href^="#"]:not(.btn)'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id); });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (a) { var s = document.querySelector(a.getAttribute('href')); if (s) io.observe(s); });
  }

  // "Request Information" pre-fills the message field
  var message = document.getElementById('message');
  document.querySelectorAll('[data-product]').forEach(function (a) {
    a.addEventListener('click', function () {
      if (!message.value.trim()) message.value = 'I would like information about: ' + a.dataset.product + '.';
    });
  });

  // Contact form: front-end validation only, nothing is sent
  var form = document.getElementById('contact-form');
  var ok = document.getElementById('form-ok');
  var rules = {
    name: function (v) { return v.trim().length >= 2 ? '' : 'Enter your name (at least 2 characters).'; },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Enter a valid email address, for example name@company.com.'; },
    company: function (v) { return v.length <= 80 ? '' : 'Keep the company name under 80 characters.'; },
    message: function (v) { return v.trim().length >= 10 ? '' : 'Write a message of at least 10 characters.'; }
  };
  function check(field) {
    var el = form.elements[field];
    var msg = rules[field](el.value);
    document.getElementById(field + '-err').textContent = msg;
    el.parentNode.classList.toggle('bad', !!msg);
    el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    return !msg;
  }
  Object.keys(rules).forEach(function (f) {
    form.elements[f].addEventListener('blur', function () { check(f); });
    form.elements[f].addEventListener('input', function () { ok.hidden = true; if (form.elements[f].parentNode.classList.contains('bad')) check(f); });
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var firstBad = null;
    Object.keys(rules).forEach(function (f) { if (!check(f) && !firstBad) firstBad = form.elements[f]; });
    if (firstBad) { ok.hidden = true; firstBad.focus(); return; }
    ok.hidden = false;
    form.reset();
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
