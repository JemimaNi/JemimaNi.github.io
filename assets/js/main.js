(function () {
  // mobile nav
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { links.classList.remove('open'); });
    });
  }

  // project filters
  var chips = document.querySelectorAll('.chip[data-filter]');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var f = chip.getAttribute('data-filter');
      chips.forEach(function (c) { c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
      document.querySelectorAll('.card[data-cat]').forEach(function (card) {
        var show = f === 'all' || card.getAttribute('data-cat').split(' ').indexOf(f) !== -1;
        card.classList.toggle('hidden', !show);
      });
      document.querySelectorAll('.era-group').forEach(function (g) {
        var any = g.querySelector('.card:not(.hidden)');
        g.style.display = any ? '' : 'none';
      });
    });
  });

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // pause SVG (SMIL) animations when off-screen or when reduced motion is requested
  var svgs = document.querySelectorAll('svg.ill');
  if (reduce) {
    svgs.forEach(function (s) { if (s.pauseAnimations) s.pauseAnimations(); });
  } else if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var s = e.target;
        if (!s.pauseAnimations) return;
        if (e.isIntersecting) s.unpauseAnimations(); else s.pauseAnimations();
      });
    }, { rootMargin: '100px' });
    svgs.forEach(function (s) { io.observe(s); });
  }

  // reveal on scroll
  var rev = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    rev.forEach(function (r) { r.classList.add('in'); });
  } else {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); }
      });
    }, { threshold: 0.08 });
    rev.forEach(function (r) { ro.observe(r); });
  }

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
