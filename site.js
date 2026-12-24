// Menu button and photo sliders
(function () {
  var root = document.documentElement;
  root.classList.add('js');

  // ---- Menu (small screens)
  var btn = document.querySelector('.menu-btn');
  var menu = document.getElementById('menu');
  if (btn && menu) {
    var setMenu = function (open) {
      menu.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.querySelector('span').textContent = open ? 'Close' : 'Menu';
    };
    btn.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); btn.focus(); }
    });
  }

  // ---- Sliders
  // Photos move on after this many seconds, unless someone is using the slider.
  var SECONDS = 8;
  var PLAY = 'M7 4v16l13-8z';
  var PAUSE = 'M6 4h4v16H6zM14 4h4v16h-4z';
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');

  var sliders = [].map.call(document.querySelectorAll('[data-slider]'), function (box) {
    var label = box.getAttribute('data-slider');
    var track = box.querySelector('[data-track]');
    var toggle = box.querySelector('[data-toggle]');
    var prev = box.querySelector('[data-prev]');
    var next = box.querySelector('[data-next]');
    var s = { track: track, onScreen: false };
    var paused, hover = false, touching = false, idle = 0;

    function setPaused(value) {
      paused = value;
      idle = 0;
      toggle.setAttribute('aria-label', (paused ? 'Play ' : 'Pause ') + label + ' photos');
      toggle.querySelector('path').setAttribute('d', paused ? PLAY : PAUSE);
    }
    function atEnd() { return track.scrollLeft + track.clientWidth > track.scrollWidth - 8; }
    function sync() {
      prev.setAttribute('aria-disabled', String(track.scrollLeft < 8));
      next.setAttribute('aria-disabled', String(atEnd()));
    }
    function go(dir, loop) {
      var x = track.scrollLeft;
      var stops = [].map.call(track.children, function (c) { return c.offsetLeft; });
      var to = dir > 0 ? stops.find(function (p) { return p > x + 8; }) : stops.filter(function (p) { return p < x - 8; }).pop();
      idle = 0;
      if (loop && atEnd()) to = 0;
      if (to === undefined) return;
      track.scrollTo({ left: to, behavior: calm.matches ? 'auto' : 'smooth' });
    }

    toggle.addEventListener('click', function () { setPaused(!paused); });
    prev.addEventListener('click', function () { go(-1); });
    next.addEventListener('click', function () { go(1); });
    track.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    box.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') hover = true; });
    box.addEventListener('pointerleave', function () { hover = false; idle = 0; });
    box.addEventListener('touchstart', function () { touching = true; }, { passive: true });
    ['touchend', 'touchcancel'].forEach(function (n) {
      box.addEventListener(n, function () { touching = false; idle = 0; });
    });

    s.tick = function () {
      var keyboard = box.querySelector(':focus-visible');
      if (paused || !s.onScreen || document.hidden || hover || touching || keyboard) { idle = 0; return; }
      idle += 1;
      if (idle >= SECONDS) go(1, true);
    };
    setPaused(box.hasAttribute('data-paused') || calm.matches);
    sync();
    return s;
  });

  if (sliders.length && 'IntersectionObserver' in window) {
    var watch = new IntersectionObserver(function (seen) {
      seen.forEach(function (v) {
        sliders.forEach(function (s) { if (s.track === v.target) s.onScreen = v.isIntersecting; });
      });
    }, { threshold: 0.5 });
    sliders.forEach(function (s) { watch.observe(s.track); });
    setInterval(function () { sliders.forEach(function (s) { s.tick(); }); }, 1000);
  }
})();
