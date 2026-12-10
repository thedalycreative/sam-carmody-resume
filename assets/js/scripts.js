// Shared behaviour for the resume page
document.addEventListener('DOMContentLoaded', () => {
  // Print buttons
  document.querySelectorAll('[data-action="print"]').forEach(btn =>
    btn.addEventListener('click', () => window.print()));

  // Open external links (email, phone and outside sites) in a new tab
  document.querySelectorAll('a[href^="http"]').forEach(a => {
    if (a.host !== location.host) { a.target = '_blank'; a.rel = 'noopener'; }
  });

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isPrint = window.matchMedia('print').matches;

  // Reveal sections as they scroll into view (screen only)
  const sections = document.querySelectorAll('.reveal');
  if (!reduce && !isPrint && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-reveal');
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    sections.forEach(s => io.observe(s));
  }

  // Highlight the current section in the nav
  const links = [...document.querySelectorAll('.section-nav a')];
  if ('IntersectionObserver' in window && links.length) {
    const map = new Map(links.map(l => [l.getAttribute('href').slice(1), l]));
    const spy = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          links.forEach(l => l.classList.remove('active'));
          const l = map.get(en.target.id); if (l) { l.classList.add('active'); l.scrollIntoView({block:'nearest', inline:'center'}); }
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(s => s.id && spy.observe(s));
  }

  // Back-to-top button
  const top = document.querySelector('.to-top');
  if (top) {
    const toggle = () => top.classList.toggle('show', window.scrollY > 600);
    window.addEventListener('scroll', toggle, { passive: true }); toggle();
  }
});

// Make sure everything is visible when printing
window.addEventListener('beforeprint', () => document.querySelectorAll('.reveal').forEach(s => s.classList.add('in')));

// Fixed portrait under the nav: fades and lifts away as you scroll down
(() => {
  const fig = document.querySelector('.hero-figure');
  if (!fig) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fadeOver = () => Math.max(220, window.innerHeight * 0.35);
  const update = () => {
    const p = Math.min(1, window.scrollY / fadeOver());
    fig.style.opacity = String(1 - p);
    fig.style.transform = reduce ? 'none' : `translateY(${-p * 60}px) scale(${1 - p * 0.06})`;
    fig.classList.toggle('gone', p >= 1);
  };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
})();
