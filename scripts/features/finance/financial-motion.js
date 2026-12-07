/* PRATAMA SPACE — Financial page content motion and progressive guide states */
(() => {
  'use strict';
  const page = document.querySelector('.financial-page');
  if (!page) return;

  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealTargets = page.querySelectorAll(
    ':scope > .as-kicker, :scope > .as-title, :scope > .as-lead, :scope > .as-heading, :scope > .as-card'
  );

  if (!reduceMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, instance) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        instance.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -34px 0px' });

    revealTargets.forEach((element) => {
      element.classList.add('finance-reveal');
      observer.observe(element);
    });
  } else {
    revealTargets.forEach((element) => element.classList.add('is-visible'));
  }

  const guide = document.getElementById('smilesTransferGuide');
  if (!guide) return;
  const steps = Array.from(guide.querySelectorAll('details'));
  steps.forEach((step, index) => {
    const summary = step.querySelector('summary');
    if (!summary) return;
    summary.setAttribute('aria-expanded', String(step.open));
    step.addEventListener('toggle', () => {
      summary.setAttribute('aria-expanded', String(step.open));
      step.classList.toggle('is-open', step.open);
    });
    step.classList.toggle('is-open', step.open);
    step.dataset.step = String(index + 1).padStart(2, '0');
  });
})();
