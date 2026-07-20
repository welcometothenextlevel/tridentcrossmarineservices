(function () {
  'use strict';

  /* ---- Mobile navigation ---- */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');

  function closeNav() {
    nav.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Open menu');
    document.body.classList.remove('nav-locked');
  }

  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('nav-locked', open);
  });

  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') closeNav();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeNav();
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 900) closeNav();
  });

  /* ---- Quote form: graceful mailto fallback (no backend) ---- */
  var form = document.getElementById('quote-form');

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var get = function (id) { return document.getElementById(id).value.trim(); };
    var name = get('f-name');
    var phone = get('f-phone');
    var boat = get('f-boat');
    var message = get('f-message');

    if (!name || !phone) {
      (name ? document.getElementById('f-phone') : document.getElementById('f-name')).focus();
      return;
    }

    var body = [
      'Name: ' + name,
      'Phone: ' + phone,
      'Boat type & length: ' + (boat || '-'),
      '',
      'What I need done:',
      message || '-',
      '',
      '— Sent from tridentcrossmarineservices'
    ].join('\n');

    window.location.href = 'mailto:joesantschi@outlook.com'
      + '?subject=' + encodeURIComponent('Quote request — ' + name)
      + '&body=' + encodeURIComponent(body);
  });

  /* ---- Reveal sections on scroll ---- */
  var targets = document.querySelectorAll(
    '.section-head, .service, .why-list, .story-step, .gallery figure, .review, .area-list, .quote-form, .contact-direct, .trust-item'
  );

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    Array.prototype.forEach.call(targets, function (el, i) {
      el.classList.add('reveal');
      el.style.transitionDelay = (i % 3) * 70 + 'ms';
      io.observe(el);
    });
  }

  /* ---- Footer year ---- */
  document.getElementById('year').textContent = String(new Date().getFullYear());
})();
