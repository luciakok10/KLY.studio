// ============================================
// KLY. studio — 共用 JS
// ============================================

// Mobile menu
function setupMobileMenu() {
  const trigger = document.querySelector('.nav-mobile-trigger');
  const menu = document.querySelector('.mobile-menu');
  const close = document.querySelector('.mobile-menu-close');

  if (!trigger || !menu) return;

  trigger.addEventListener('click', () => menu.classList.add('open'));
  if (close) close.addEventListener('click', () => menu.classList.remove('open'));

  menu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => menu.classList.remove('open'));
  });
}

// Reveal on scroll
function setupReveal() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
  document.querySelectorAll('section > .container, section > *:not(.container)').forEach(el => {
    if (!el.classList.contains('reveal')) {
      el.classList.add('reveal');
      io.observe(el);
    }
  });
}

// Highlight active nav link based on current page
function setActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === path) link.classList.add('active');
    if (path === '' && href === 'index.html') link.classList.add('active');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  setupMobileMenu();
  setupReveal();
  setActiveNav();
});
