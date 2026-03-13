/* ── Floating Petals ── */
(function initPetals() {
  const petalBg   = document.getElementById('petalBg');
  const emojis    = ['🌸', '🌺', '🌼', '🌹', '🪷', '✿'];
  const COUNT     = 20;

  for (let i = 0; i < COUNT; i++) {
    const el = document.createElement('div');
    el.style.cssText = [
      'position:absolute',
      `font-size:${Math.random() * 20 + 15}px`,
      `left:${Math.random() * 100}%`,
      `animation:floatPetal ${Math.random() * 15 + 10}s linear ${Math.random() * 10}s infinite`,
      'user-select:none',
      'pointer-events:none',
    ].join(';');
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    petalBg.appendChild(el);
  }
})();

/* ── Scroll Reveal ── */
(function initReveal() {
  const targets = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
    { threshold: 0.1 }
  );
  targets.forEach(el => observer.observe(el));
})();

/* ── Nav shadow on scroll ── */
(function initNavShadow() {
  const nav = document.querySelector('nav');
  window.addEventListener('scroll', () => {
    nav.style.boxShadow = window.scrollY > 50
      ? '0 2px 30px rgba(156, 63, 90, 0.1)'
      : 'none';
  }, { passive: true });
})();

/* ── Smooth-scroll for anchor links ── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    });
  });
})();
