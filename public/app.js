// Practice area tabs
(function () {
  const tabs = document.querySelectorAll('.area-tab');
  const panels = document.querySelectorAll('.area-panel');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('is-active'));
      panels.forEach((p) => p.classList.remove('is-active'));
      tab.classList.add('is-active');
      const panel = document.querySelector(`.area-panel[data-panel="${tab.dataset.area}"]`);
      if (panel) panel.classList.add('is-active');
    });
  });
})();

// Scroll-triggered reveal
(function () {
  const revealEls = document.querySelectorAll('.reveal, .reveal-item');
  if (!revealEls.length) return;
  if (!('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
  revealEls.forEach((el) => observer.observe(el));

  const groups = document.querySelectorAll('.q-grid, .case-grid, .trust-grid, .team-grid, .faq-list');
  groups.forEach((group) => {
    const items = group.querySelectorAll('.reveal-item');
    items.forEach((item, i) => { item.style.transitionDelay = (i * 80) + 'ms'; });
  });
})();
