document.addEventListener('DOMContentLoaded', function () {
  const menuBtn = document.querySelector('.menu-btn');
  const navDrawer = document.getElementById('nav-drawer');
  const backToTop = document.getElementById('back-to-top');

  // Menu toggle for mobile
  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      const open = menuBtn.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open);
      if (navDrawer) {
        navDrawer.hidden = !open;
      }
    });
  }

  // Close nav drawer on link click (mobile)
  if (navDrawer) {
    navDrawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        if (menuBtn) menuBtn.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        navDrawer.hidden = true;
      });
    });
  }

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#' || href === null) return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Back to top visibility
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) backToTop.style.display = 'block';
    else backToTop.style.display = 'none';
  });

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Set current year
  const y = new Date().getFullYear();
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = y;
});
