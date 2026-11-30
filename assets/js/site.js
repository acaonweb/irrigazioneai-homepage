// Irrigazione AI – sito di presentazione
(function () {
  var root = document.documentElement;

  // ----- Lingua -----
  function setLang(l) {
    root.setAttribute('data-lang', l);
    root.setAttribute('lang', l);
    try { localStorage.setItem('lang', l); } catch (e) {}
    document.querySelectorAll('[data-set-lang]').forEach(function (b) {
      b.classList.toggle('on', b.getAttribute('data-set-lang') === l);
    });
    document.title = l === 'it'
      ? "Irrigazione AI – L'irrigazione intelligente per Home Assistant"
      : 'Irrigazione AI – Smart irrigation for Home Assistant';
  }
  document.querySelectorAll('[data-set-lang]').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-set-lang')); });
  });
  setLang(root.getAttribute('data-lang') || 'it');

  // ----- Comparsa allo scorrimento -----
  var reveals = document.querySelectorAll('.reveal, .learn-chart');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  // ----- Card: immagine fissa che cambia con il testo -----
  var steps = document.querySelectorAll('.story .step');
  var imgs = document.querySelectorAll('.story .media img');
  function show(i) {
    steps.forEach(function (s) { s.classList.toggle('on', s.getAttribute('data-i') === i); });
    imgs.forEach(function (im) { im.classList.toggle('on', im.getAttribute('data-i') === i); });
  }
  if (steps.length) {
    show('0');
    if ('IntersectionObserver' in window) {
      var so = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) show(e.target.getAttribute('data-i')); });
      }, { rootMargin: '-45% 0px -45% 0px' });
      steps.forEach(function (s) { so.observe(s); });
    }
  }

  // ----- Hero: la dashboard si raddrizza scorrendo -----
  var shot = document.getElementById('heroShot');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (shot && !reduce) {
    var ticking = false;
    function update() {
      var p = Math.min(Math.max(window.scrollY / (window.innerHeight * 0.6), 0), 1);
      shot.style.setProperty('--tilt', (10 * (1 - p)).toFixed(2) + 'deg');
      shot.style.setProperty('--zoom', (0.92 + 0.08 * p).toFixed(3));
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }
})();
