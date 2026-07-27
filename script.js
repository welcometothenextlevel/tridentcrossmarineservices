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

    window.location.href = 'mailto:tridentcrossmarineservices@gmail.com'
      + '?subject=' + encodeURIComponent('Quote request — ' + name)
      + '&body=' + encodeURIComponent(body);
  });

  /* ---- Reveal sections on scroll ----
     Deliberately rect-based rather than IntersectionObserver: the elements start
     hidden, so anything that stops the observer firing would leave the page blank.
     A plain geometry check can't fail that way. */
  var targets = Array.prototype.slice.call(document.querySelectorAll(
    '.section-head, .service, .why-list, .story-step, .gallery figure, .review, .area-list, .quote-form, .contact-direct, .trust-item'
  ));

  targets.forEach(function (el, i) {
    el.classList.add('reveal');
    el.style.transitionDelay = (i % 3) * 70 + 'ms';
  });

  var ticking = false;

  function sweep() {
    ticking = false;
    var limit = window.innerHeight * 0.92;
    targets = targets.filter(function (el) {
      if (el.getBoundingClientRect().top < limit) {
        el.classList.add('is-in');
        return false;
      }
      return true;
    });
    if (!targets.length) {
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
    }
  }

  function request() {
    if (!ticking) { ticking = true; window.requestAnimationFrame(sweep); }
  }

  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
  sweep();

  /* ---- Footer year ---- */
  document.getElementById('year').textContent = String(new Date().getFullYear());
})();
