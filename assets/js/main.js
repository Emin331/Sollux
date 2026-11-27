/* SOLLUX landing — interakcje (vanilla JS, bez zależności) */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // ?static — freezes every animation (used by the automated overlay test)
  var isStatic = /[?&]static\b/.test(location.search);
  if (isStatic) { document.documentElement.classList.add('is-static'); reduceMotion = true; }

  /* ------------------------------------------------------------------------
     Pixel snap: Figma rounds auto-width text boxes up to whole pixels and
     lays out the rest of the row on those widths. Doing the same keeps rows
     of links (navbar, footer) from drifting by fractions of a pixel.
     ---------------------------------------------------------------------- */
  var SNAP = '.nav__link > span, .nav__config span, .trust__rate, .trust__text, .fcol a, .contact > span, .contact > a, .contact__tel > *, .vat p';
  function snapText() {
    document.querySelectorAll(SNAP).forEach(function (el) {
      el.style.minWidth = '';
      var w = el.getBoundingClientRect().width;
      if (w) el.style.minWidth = Math.ceil(w - 0.01) + 'px';
    });
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(snapText); else snapText();

  /* ------------------------------------------------------------------------
     Header: mobile menu (hover state is pure CSS)
     ---------------------------------------------------------------------- */
  var header = document.getElementById('header');
  var burger = header.querySelector('.nav__burger');
  burger.addEventListener('click', function () {
    var open = header.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(open));
  });

  /* ------------------------------------------------------------------------
     Hero slider — autoplay 3 s, crossfade 600 ms, scale 1.05 → 1 (800 ms),
     yellow progress bar filling linearly over 3 s
     ---------------------------------------------------------------------- */
  var DELAY = 3000;
  var hero = document.getElementById('hero');
  var slides = hero.querySelectorAll('.slide');
  var segs = hero.querySelectorAll('.progress__seg');
  var fills = hero.querySelectorAll('.progress__fill');
  var current = 0;
  var elapsed = 0;        // ms elapsed in current slide
  var last = null;        // last rAF timestamp
  var paused = isStatic;  // paused by lamp interaction (or test mode)

  function goTo(index) {
    var next = (index + slides.length) % slides.length;
    if (next === current) { elapsed = 0; return; }
    var prev = slides[current];
    var incoming = slides[next];

    // start the incoming slide slightly zoomed-in, then let it ease back to 1
    incoming.classList.add('is-entering');
    void incoming.offsetWidth; // flush styles
    prev.classList.remove('is-active');
    incoming.classList.add('is-active');
    incoming.classList.remove('is-entering');

    segs[current].setAttribute('aria-selected', 'false');
    segs[next].setAttribute('aria-selected', 'true');
    fills[current].style.transform = 'scaleX(0)';
    current = next;
    elapsed = 0;
    hero.classList.toggle('on-lamps', current === 0);
  }

  function tick(t) {
    if (last === null) last = t;
    var dt = t - last;
    last = t;
    if (!paused) elapsed += dt;
    var p = isStatic ? 1 : Math.min(elapsed / DELAY, 1); // test mode = state from the design
    fills[current].style.transform = 'scaleX(' + p + ')';
    if (elapsed >= DELAY) goTo(current + 1);
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  hero.querySelector('.hero__arrow--prev').addEventListener('click', function () { goTo(current - 1); });
  hero.querySelector('.hero__arrow--next').addEventListener('click', function () { goTo(current + 1); });
  segs.forEach(function (seg, i) { seg.addEventListener('click', function () { goTo(i); }); });

  document.addEventListener('visibilitychange', function () { last = null; });

  // swipe on touch devices
  var touchX = null;
  hero.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
  hero.addEventListener('touchend', function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) goTo(current + (dx < 0 ? 1 : -1));
    touchX = null;
  });

  /* ------------------------------------------------------------------------
     Lamps — parallax on cursor move + click to switch the light on
     ---------------------------------------------------------------------- */
  var lamps = Array.prototype.slice.call(hero.querySelectorAll('.lamp'));
  var target = { x: 0, y: 0 };
  var pos = { x: 0, y: 0 };
  var MAX = 28; // px of travel for depth = 1

  hero.addEventListener('pointermove', function (e) {
    if (e.pointerType === 'touch') return;
    var r = hero.getBoundingClientRect();
    target.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
    target.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
  });
  hero.addEventListener('pointerleave', function () { target.x = 0; target.y = 0; });

  function parallax() {
    pos.x += (target.x - pos.x) * 0.06;
    pos.y += (target.y - pos.y) * 0.06;
    for (var i = 0; i < lamps.length; i++) {
      var d = parseFloat(lamps[i].dataset.depth);
      lamps[i].style.setProperty('--px', (-pos.x * MAX * d).toFixed(2) + 'px');
      lamps[i].style.setProperty('--py', (-pos.y * MAX * d * 0.7).toFixed(2) + 'px');
      lamps[i].style.setProperty('--pr', (pos.x * 3 * d).toFixed(2) + 'deg');
    }
    requestAnimationFrame(parallax);
  }
  if (!reduceMotion) requestAnimationFrame(parallax);

  function updateLit() {
    var lit = lamps.filter(function (l) { return l.classList.contains('is-on'); }).length;
    hero.dataset.lit = String(lit);
  }

  lamps.forEach(function (lamp) {
    var btn = lamp.querySelector('.lamp__hit');
    var name = btn.getAttribute('aria-label').replace('Włącz ', '');
    btn.addEventListener('click', function () {
      var on = lamp.classList.toggle('is-on');
      btn.setAttribute('aria-pressed', String(on));
      btn.setAttribute('aria-label', (on ? 'Wyłącz ' : 'Włącz ') + name);
      if (on && !reduceMotion) {
        lamp.classList.remove('is-flicker');
        void lamp.offsetWidth;
        lamp.classList.add('is-flicker');
      }
      updateLit();
      elapsed = 0; // give the user time to enjoy the light
    });
    // autoplay waits while the user is playing with a lamp
    btn.addEventListener('pointerenter', function () { paused = true; hero.classList.add('show-hint'); });
    btn.addEventListener('pointerleave', function () { paused = isStatic; hero.classList.remove('show-hint'); });
    btn.addEventListener('focus', function () { paused = true; });
    btn.addEventListener('blur', function () { paused = isStatic; });
  });
})();
