/* PAIMO — interactions: mobile nav, scroll reveal, counters, form handling */
(function () {
  'use strict';

  /* ---------- mobile nav ---------- */
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');
  if (toggle && header) {
    toggle.addEventListener('click', function () {
      header.classList.toggle('open');
      toggle.setAttribute('aria-expanded', header.classList.contains('open') ? 'true' : 'false');
    });
    header.querySelectorAll('.nav a').forEach(function (a) {
      a.addEventListener('click', function () { header.classList.remove('open'); });
    });
  }

  /* ---------- active nav state ---------- */
  var path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a[href]').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) a.classList.add('active');
  });

  /* ---------- scroll reveal ---------- */
  var revealables = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealables.forEach(function (el, i) {
      el.style.transitionDelay = Math.min(i % 6, 5) * 55 + 'ms';
      io.observe(el);
    });
  } else {
    revealables.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- count-up stats ---------- */
  function animateCount(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var dec = (el.getAttribute('data-dec') || '0') | 0;
    var dur = 1400;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      var val = target * eased;
      el.textContent = dec ? val.toFixed(dec) : Math.round(val).toLocaleString('en-US');
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = dec ? target.toFixed(dec) : Math.round(target).toLocaleString('en-US');
    }
    requestAnimationFrame(step);
  }
  var counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    if ('IntersectionObserver' in window) {
      var co = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { animateCount(en.target); co.unobserve(en.target); }
        });
      }, { threshold: 0.6 });
      counters.forEach(function (c) {
        c.textContent = '0';
        co.observe(c);
      });
    } else {
      counters.forEach(function (c) {
        var t = parseFloat(c.getAttribute('data-count'));
        c.textContent = Math.round(t).toLocaleString('en-US');
      });
    }
  }

  /* ---------- contact form: fake send animation (nothing is transmitted) ---------- */
  var form = document.getElementById('contact-form');
  if (form) {
    var btn = form.querySelector('button[type="submit"]');
    var ok = document.getElementById('form-ok');
    var idle = btn ? btn.innerHTML : '';
    var busy = false;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (busy) return;
      var bad = null;
      form.querySelectorAll('[required]').forEach(function (inp) {
        var empty = !inp.value.trim() || (inp.type === 'email' && !/^\S+@\S+\.\S+$/.test(inp.value.trim()));
        inp.parentNode.classList.toggle('invalid', empty);
        if (empty && !bad) bad = inp;
      });
      if (bad) { bad.focus(); return; }
      busy = true;
      if (ok) ok.classList.remove('show');
      btn.classList.add('is-sending');
      btn.innerHTML = '<span class="spinner" aria-hidden="true"></span>Sending\u2026';
      setTimeout(function () {
        btn.classList.remove('is-sending');
        btn.classList.add('is-sent');
        btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>Sent';
        if (ok) ok.classList.add('show');
        form.reset();
        setTimeout(function () {
          btn.classList.remove('is-sent');
          btn.innerHTML = idle;
          busy = false;
        }, 3500);
      }, 1500);
    });
    form.addEventListener('input', function (e) {
      if (e.target.parentNode) e.target.parentNode.classList.remove('invalid');
    });
  }

  /* ---------- year ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
