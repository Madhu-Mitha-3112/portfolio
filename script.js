/* ==========================================================================
   MADHU MITHA N — PORTFOLIO SCRIPT
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------
     NAVBAR: scroll state, active link, mobile toggle
  ------------------------------------------------------------------ */
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinksWrap = document.getElementById('navLinks');
  const navLinkEls = document.querySelectorAll('.nav-link');
  const scrollProgress = document.getElementById('scrollProgress');
  const backToTop = document.getElementById('backToTop');

  function onScroll() {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 40);
    backToTop.classList.toggle('visible', y > 600);

    const doc = document.documentElement;
    const scrollable = doc.scrollHeight - doc.clientHeight;
    const pct = scrollable > 0 ? (y / scrollable) * 100 : 0;
    scrollProgress.style.width = pct + '%';
  }
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  navToggle.addEventListener('click', () => {
    const isOpen = navbar.classList.toggle('mobile-open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinksWrap.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navbar.classList.remove('mobile-open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });

  // Active link highlighting via IntersectionObserver
  const sections = document.querySelectorAll('main section[id]');
  const navMap = new Map();
  navLinkEls.forEach(a => navMap.set(a.getAttribute('href').slice(1), a));

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const id = entry.target.id;
      const link = navMap.get(id);
      if (!link) return;
      if (entry.isIntersecting) {
        navLinkEls.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });

  sections.forEach(s => sectionObserver.observe(s));

  /* ------------------------------------------------------------------
     REVEAL ON SCROLL
  ------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-in');

  if (prefersReducedMotion) {
    revealEls.forEach(el => el.classList.add('in-view'));
  } else {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    revealEls.forEach(el => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------
     HERO TYPING EFFECT
  ------------------------------------------------------------------ */
  const typedRoleEl = document.getElementById('typedRole');
  const roles = [
    'Java Full Stack Developer',
    'Spring Boot Engineer',
    'REST API Builder',
    'Graduate Engineer Trainee'
  ];

  function typeLoop() {
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function tick() {
      const current = roles[roleIndex];

      if (!deleting) {
        charIndex++;
        typedRoleEl.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
          deleting = true;
          setTimeout(tick, 1600);
          return;
        }
      } else {
        charIndex--;
        typedRoleEl.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      }
      setTimeout(tick, deleting ? 32 : 62);
    }
    tick();
  }

  if (typedRoleEl) {
    if (prefersReducedMotion) {
      typedRoleEl.textContent = roles[0];
    } else {
      typeLoop();
    }
  }

  /* ------------------------------------------------------------------
     FLOATING CODE SYMBOLS BACKGROUND
  ------------------------------------------------------------------ */
  const codeSymbolsWrap = document.getElementById('code-symbols');
  const symbolPool = ['</>', '{}', '()', 'SELECT *', 'Java', 'Spring Boot', 'REST API', 'Git', 'MySQL', 'HTML', 'CSS', 'JavaScript'];

  function spawnSymbols() {
    const count = window.innerWidth < 720 ? 10 : 20;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      el.textContent = symbolPool[i % symbolPool.length];
      el.style.left = Math.random() * 100 + '%';
      el.style.top = 100 + Math.random() * 40 + '%';
      el.style.fontSize = (12 + Math.random() * 14) + 'px';
      const duration = 22 + Math.random() * 22;
      el.style.animationDuration = duration + 's';
      el.style.animationDelay = (-Math.random() * duration) + 's';
      frag.appendChild(el);
    }
    codeSymbolsWrap.appendChild(frag);
  }
  spawnSymbols();

  /* ------------------------------------------------------------------
     SUBTLE PARTICLE CANVAS
  ------------------------------------------------------------------ */
  const canvas = document.getElementById('particle-canvas');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let width, height;

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const PARTICLE_COUNT = window.innerWidth < 720 ? 26 : 55;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.6 + Math.random() * 1.4,
        vx: (Math.random() - 0.5) * 0.15,
        vy: -0.1 - Math.random() * 0.2,
        alpha: 0.15 + Math.random() * 0.25
      });
    }

    const colors = ['59,130,246', '6,182,212', '124,58,237'];

    function draw() {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) { p.y = height + 10; p.x = Math.random() * width; }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${colors[idx % colors.length]}, ${p.alpha})`;
        ctx.fill();
      });
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  /* ------------------------------------------------------------------
     PROJECT CARD 3D TILT
  ------------------------------------------------------------------ */
  if (!prefersReducedMotion && window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('[data-tilt]').forEach(card => {
      let rafId = null;

      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;

        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          card.style.transform = `perspective(900px) rotateY(${px * 8}deg) rotateX(${-py * 8}deg) translateY(-6px)`;
        });
      });

      card.addEventListener('mouseleave', () => {
        if (rafId) cancelAnimationFrame(rafId);
        card.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg) translateY(0)';
      });
    });
  }

})();