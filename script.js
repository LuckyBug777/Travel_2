/* ═══════════════════════════════════════════════════
   VQuint Expeditions — Script
   ═══════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  /* ── 1. Navbar: Scroll Effect ────────────────── */
  const navbar = document.getElementById('navbar');

  const handleNavScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  };

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  /* ── 2. Mobile Nav Toggle ────────────────────── */
  const mobileToggle = document.getElementById('mobileToggle');

  mobileToggle.addEventListener('click', () => {
    navbar.classList.toggle('nav-open');
  });

  // Close mobile nav when clicking a link
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navbar.classList.remove('nav-open');
    });
  });

  /* ── 3. Scroll Reveal Animations ─────────────── */
  const revealElements = () => {
    // Tag elements that should animate in
    const targets = [
      ...document.querySelectorAll('.section-header'),
      ...document.querySelectorAll('.dest-card'),
      ...document.querySelectorAll('.exp-card'),
      ...document.querySelectorAll('.inquire-image'),
      ...document.querySelectorAll('.inquire-form'),
    ];

    targets.forEach(el => {
      if (!el.classList.contains('reveal')) {
        el.classList.add('reveal');
      }
    });

    // Add stagger class to grids
    document.querySelectorAll('.dest-grid').forEach(grid => {
      grid.classList.add('reveal-stagger');
    });
  };

  revealElements();

  const observerOptions = {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px',
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.reveal').forEach(el => {
    revealObserver.observe(el);
  });

  /* ── 4. Experiences: Click-and-Drag Scroll ───── */
  const expTrack = document.getElementById('expTrack');

  let isDragging = false;
  let startX = 0;
  let scrollLeft = 0;

  const onPointerDown = (e) => {
    isDragging = true;
    expTrack.parentElement.style.cursor = 'grabbing';
    startX = e.pageX || e.touches[0].pageX;
    scrollLeft = expTrack.parentElement.scrollLeft;
    e.preventDefault();
  };

  const onPointerMove = (e) => {
    if (!isDragging) return;
    const x = e.pageX || (e.touches && e.touches[0].pageX);
    if (x === undefined) return;
    const walk = (x - startX) * 1.5;
    expTrack.parentElement.scrollLeft = scrollLeft - walk;
  };

  const onPointerUp = () => {
    isDragging = false;
    expTrack.parentElement.style.cursor = 'grab';
  };

  // Make the wrapper scrollable horizontally
  const wrapper = expTrack.parentElement;
  wrapper.style.overflowX = 'auto';
  wrapper.style.scrollbarWidth = 'none'; // Firefox
  wrapper.style.msOverflowStyle = 'none'; // IE
  // Add a style for webkit scrollbar hide
  const styleSheet = document.createElement('style');
  styleSheet.textContent = '.exp-track-wrapper::-webkit-scrollbar { display: none; }';
  document.head.appendChild(styleSheet);

  // Mouse events
  wrapper.addEventListener('mousedown', onPointerDown);
  window.addEventListener('mousemove', onPointerMove);
  window.addEventListener('mouseup', onPointerUp);

  // Touch events
  wrapper.addEventListener('touchstart', onPointerDown, { passive: false });
  window.addEventListener('touchmove', onPointerMove, { passive: true });
  window.addEventListener('touchend', onPointerUp);

  /* ── 5. Form Submission ──────────────────────── */
  const inquireForm = document.getElementById('inquireForm');

  inquireForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(inquireForm);
    const data = Object.fromEntries(formData.entries());
    console.log('Inquiry submitted:', data);

    // Success feedback
    const btn = inquireForm.querySelector('.form-submit');
    const originalText = btn.textContent;
    btn.textContent = '✓ Inquiry Sent!';
    btn.style.background = '#4CAF82';
    btn.style.boxShadow = '0 6px 24px rgba(76, 175, 130, 0.3)';

    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.background = '';
      btn.style.boxShadow = '';
      inquireForm.reset();
    }, 2500);
  });

  /* ── 6. Smooth Scroll for Anchor Links ───────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const offset = 100;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ── 7. Parallax-lite on Hero Image ──────────── */
  const heroBg = document.querySelector('.hero-bg img');

  if (heroBg) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      if (scrolled < window.innerHeight) {
        heroBg.style.transform = `translateY(${scrolled * 0.15}px) scale(1.02)`;
      }
    }, { passive: true });
  }
});
