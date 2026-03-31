// ============================================================
// THRONE FRISEUR BERLIN — script.js
// GSAP ScrollTrigger + Swiper + Stats Counter + Trust Loop
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  // ── Register GSAP plugins ──
  gsap.registerPlugin(ScrollTrigger);

  // ════════════════════════════════════
  // NAVBAR
  // ════════════════════════════════════
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 80);
  }, { passive: true });

  hamburger.addEventListener('click', () => {
    const isOpen = navbar.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen);
    hamburger.setAttribute('aria-label', isOpen ? 'Menü schließen' : 'Menü öffnen');
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navbar.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  // Active nav on scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  const sectionObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('active'));
        const a = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        if (a) a.classList.add('active');
      }
    });
  }, { threshold: 0.3 });
  sections.forEach(s => sectionObs.observe(s));

  // ════════════════════════════════════
  // GSAP — Hero split layout entrance
  // ════════════════════════════════════
  const heroSplitTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  heroSplitTl
    .fromTo('.hero-split-title',
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1 })
    .fromTo('.hero-split-desc',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: .7 }, '-=.5')
    .fromTo('.hero-split-est',
      { opacity: 0 },
      { opacity: 1, duration: .5 }, '-=.3')
    .fromTo('.hero-video-bottom',
      { opacity: 0, scale: .98 },
      { opacity: 1, scale: 1, duration: .9 }, '-=.4')
    .fromTo('.hero-video-top',
      { opacity: 0, scale: .98 },
      { opacity: 1, scale: 1, duration: .9 }, '-=.7')
    .fromTo('.hero-review-card',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: .6 }, '-=.5')
    .fromTo('.hero-booking-card',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: .6 }, '-=.4');

  // ════════════════════════════════════
  // GSAP — Trust Strip INFINITE LOOP
  // ════════════════════════════════════
  const trustTrack = document.getElementById('trustTrack');
  if (trustTrack) {
    const getTrackWidth = () => trustTrack.scrollWidth / 3;
    let trustAnim;

    const initTrustLoop = () => {
      const trackWidth = getTrackWidth();
      if (trustAnim) trustAnim.kill();
      trustAnim = gsap.to(trustTrack, {
        x: -trackWidth,
        duration: 28,
        ease: 'none',
        repeat: -1,
        modifiers: {
          x: gsap.utils.unitize(x => parseFloat(x) % trackWidth)
        }
      });
    };

    setTimeout(initTrustLoop, 300);

    const stripEl = document.getElementById('trust-strip');
    if (stripEl) {
      stripEl.addEventListener('mouseenter', () => trustAnim && trustAnim.pause());
      stripEl.addEventListener('mouseleave', () => trustAnim && trustAnim.resume());
    }
  }

  // ════════════════════════════════════
  // GSAP — Scroll reveal helpers
  // ════════════════════════════════════
  function revealUp(el, delay = 0) {
    gsap.fromTo(el,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0,
        duration: .85, delay, ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          toggleActions: 'play none none none'
        }
      }
    );
  }

  function revealLeft(el, delay = 0) {
    gsap.fromTo(el,
      { opacity: 0, x: -50 },
      {
        opacity: 1, x: 0,
        duration: .9, delay, ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );
  }

  function revealRight(el, delay = 0) {
    gsap.fromTo(el,
      { opacity: 0, x: 50 },
      {
        opacity: 1, x: 0,
        duration: .9, delay, ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );
  }

  // Apply class-based reveals
  document.querySelectorAll('.gsap-reveal-up').forEach(el => revealUp(el));
  document.querySelectorAll('.gsap-reveal-left').forEach(el => revealLeft(el));
  document.querySelectorAll('.gsap-reveal-right').forEach(el => revealRight(el));

  // ════════════════════════════════════
  // GSAP — General stagger items
  // ════════════════════════════════════

  // Stats items
  gsap.fromTo('.stat-item',
    { opacity: 0, y: 30 },
    {
      opacity: 1, y: 0,
      duration: .7,
      stagger: .12,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.stats-grid',
        start: 'top 80%'
      }
    }
  );

  // Experience list items
  gsap.fromTo('.exp-item',
    { opacity: 0, x: 30 },
    {
      opacity: 1, x: 0,
      duration: .65,
      stagger: .12,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.exp-list',
        start: 'top 80%'
      }
    }
  );

  // ════════════════════════════════════
  // ABOUT — parallax on image
  // ════════════════════════════════════
  gsap.to('.about-img', {
    yPercent: -6,
    ease: 'none',
    scrollTrigger: {
      trigger: '.section-about',
      start: 'top bottom',
      end: 'bottom top',
      scrub: true
    }
  });

  // ════════════════════════════════════
  // STATS COUNTER ANIMATION
  // — picks up both .stat-number and .ff-number
  // ════════════════════════════════════
  const counterEls = document.querySelectorAll(
    '.stat-number[data-target], .ff-number[data-target]'
  );

  counterEls.forEach(el => {
    const target = parseInt(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    const format = el.dataset.format || '';
    const obj    = { val: 0 };

    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to(obj, {
          val: target,
          duration: 2.2,
          ease: 'power2.out',
          onUpdate: () => {
            let display;
            if (format === 'k' && obj.val >= 1000) {
              display = (obj.val / 1000).toFixed(1) + 'K';
            } else {
              display = Math.round(obj.val).toLocaleString('de-DE');
            }
            el.textContent = display + suffix;
          },
          onComplete: () => {
            if (format === 'k') {
              el.textContent = (target / 1000).toFixed(1) + 'K' + suffix;
            } else {
              el.textContent = target.toLocaleString('de-DE') + suffix;
            }
          }
        });
      }
    });
  });

  // ════════════════════════════════════
  // SWIPER — Reviews
  // ════════════════════════════════════
  const reviewsSwiper = new Swiper('#reviewsSwiper', {
    slidesPerView: 1,
    loop: true,
    speed: 800,
    autoplay: {
      delay: 5500,
      disableOnInteraction: false,
      pauseOnMouseEnter: true
    },
    effect: 'fade',
    fadeEffect: { crossFade: true },
    pagination: {
      el: '.reviews-pagination',
      clickable: true
    }
  });

  // ════════════════════════════════════
  // SWIPER — Gallery (mobile)
  // ════════════════════════════════════
  const gallerySwiper = new Swiper('#gallerySwiper', {
    slidesPerView: 1.15,
    spaceBetween: 16,
    grabCursor: true,
    loop: true,
    speed: 500,
    pagination: {
      el: '.gallery-pagination',
      clickable: true
    },
    breakpoints: {
      480: { slidesPerView: 1.6 },
      640: { slidesPerView: 2.1 }
    }
  });

  // ════════════════════════════════════
  // OPENING HOURS — highlight today
  // ════════════════════════════════════
  const day = new Date().getDay(); // 0=Sun, 1-5=Mon-Fri, 6=Sat
  if (day >= 1 && day <= 5) {
    const row = document.getElementById('hours-mo-fr');
    if (row) row.classList.add('today');
  } else if (day === 6) {
    const row = document.getElementById('hours-sa');
    if (row) row.classList.add('today');
  }

  // ════════════════════════════════════
  // CTA section entrance
  // ════════════════════════════════════
  gsap.fromTo('.cta-crown',
    { opacity: 0, scale: .6, rotation: -10 },
    {
      opacity: 1, scale: 1, rotation: 0,
      duration: .9, ease: 'back.out(1.5)',
      scrollTrigger: { trigger: '.section-cta', start: 'top 80%' }
    }
  );
  gsap.fromTo('.cta-h2',
    { opacity: 0, y: 30 },
    {
      opacity: 1, y: 0, duration: .85, ease: 'power3.out',
      scrollTrigger: { trigger: '.section-cta', start: 'top 78%' }
    }
  );
  gsap.fromTo('.cta-sub',
    { opacity: 0, y: 20 },
    {
      opacity: 1, y: 0, duration: .7, ease: 'power3.out', delay: .1,
      scrollTrigger: { trigger: '.section-cta', start: 'top 78%' }
    }
  );
  gsap.fromTo('.section-cta .btn-gold',
    { opacity: 0, y: 20, scale: .95 },
    {
      opacity: 1, y: 0, scale: 1, duration: .7, ease: 'power3.out', delay: .2,
      scrollTrigger: { trigger: '.section-cta', start: 'top 78%' }
    }
  );

  // ════════════════════════════════════
  // Footer entrance
  // ════════════════════════════════════
  gsap.fromTo('footer',
    { opacity: 0, y: 24 },
    {
      opacity: 1, y: 0, duration: .8, ease: 'power2.out',
      scrollTrigger: { trigger: 'footer', start: 'top 90%' }
    }
  );

  // ════════════════════════════════════
  // SCROLL ANIMATIONS
  // 1. Services   — "Was wir für dich tun"
  // 2. Funfacts   — "BERLINS ROYAL BARBERSHOP"
  // 3. Difference — "Was macht uns anders?"
  // 4. Gallery    — "Transformationen"
  // ════════════════════════════════════

  // ── 1. SERVICES ──────────────────────

  // Eyebrow + heading slide up together
  gsap.fromTo(
    '#services .eyebrow, #services .section-h2-services',
    { opacity: 0, y: 40 },
    {
      opacity: 1, y: 0,
      duration: .85,
      stagger: .15,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#services',
        start: 'top 80%',
        toggleActions: 'play none none none'
      }
    }
  );

  // Service cards cascade up with stagger
  gsap.fromTo('#services .svc-card-new',
    { opacity: 0, y: 60 },
    {
      opacity: 1, y: 0,
      duration: .75,
      stagger: .1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#services .services-grid-new',
        start: 'top 82%',
        toggleActions: 'play none none none'
      }
    }
  );

  // CTA button fades in last
  gsap.fromTo('#services .services-cta',
    { opacity: 0, y: 20 },
    {
      opacity: 1, y: 0,
      duration: .6,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '#services .services-cta',
        start: 'top 90%',
        toggleActions: 'play none none none'
      }
    }
  );

  // ── 2. FUNFACTS ──────────────────────

  // Header drops in from above
  gsap.fromTo('#funfacts .funfacts-header',
    { opacity: 0, y: -30 },
    {
      opacity: 1, y: 0,
      duration: .8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#funfacts',
        start: 'top 82%',
        toggleActions: 'play none none none'
      }
    }
  );

  // Cells alternate left/right matching asymmetric grid
  gsap.fromTo('#funfacts .ff-cell:nth-child(1)',
    { opacity: 0, x: -50 },
    {
      opacity: 1, x: 0, duration: .85, ease: 'power3.out',
      scrollTrigger: {
        trigger: '#funfacts .funfacts-grid',
        start: 'top 80%',
        toggleActions: 'play none none none'
      }
    }
  );

  gsap.fromTo('#funfacts .ff-cell:nth-child(2)',
    { opacity: 0, x: 50 },
    {
      opacity: 1, x: 0, duration: .85, delay: .1, ease: 'power3.out',
      scrollTrigger: {
        trigger: '#funfacts .funfacts-grid',
        start: 'top 80%',
        toggleActions: 'play none none none'
      }
    }
  );

  gsap.fromTo('#funfacts .ff-cell:nth-child(3)',
    { opacity: 0, x: -50 },
    {
      opacity: 1, x: 0, duration: .85, delay: .2, ease: 'power3.out',
      scrollTrigger: {
        trigger: '#funfacts .funfacts-grid',
        start: 'top 80%',
        toggleActions: 'play none none none'
      }
    }
  );

  gsap.fromTo('#funfacts .ff-cell:nth-child(4)',
    { opacity: 0, x: 50 },
    {
      opacity: 1, x: 0, duration: .85, delay: .3, ease: 'power3.out',
      scrollTrigger: {
        trigger: '#funfacts .funfacts-grid',
        start: 'top 80%',
        toggleActions: 'play none none none'
      }
    }
  );

  // ── 3. DIFFERENCE ────────────────────

  // Left column slides from left
  gsap.fromTo('#difference .difference-left',
    { opacity: 0, x: -60 },
    {
      opacity: 1, x: 0,
      duration: .9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#difference',
        start: 'top 78%',
        toggleActions: 'play none none none'
      }
    }
  );

  // Cards stagger up with subtle scale
  gsap.fromTo('#difference .diff-card',
    { opacity: 0, y: 50, scale: .97 },
    {
      opacity: 1, y: 0, scale: 1,
      duration: .7,
      stagger: { amount: .6, from: 'start' },
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '#difference .difference-grid',
        start: 'top 80%',
        toggleActions: 'play none none none'
      }
    }
  );

  // ── 4. GALLERY ───────────────────────

  // Eyebrow + heading fade up
  gsap.fromTo(
    '#gallery .eyebrow, #gallery .section-h2',
    { opacity: 0, y: 30 },
    {
      opacity: 1, y: 0,
      duration: .8,
      stagger: .12,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#gallery',
        start: 'top 82%',
        toggleActions: 'play none none none'
      }
    }
  );

  // Small image cards scale in with stagger
  gsap.fromTo('#gallery .gb-card--sm',
    { opacity: 0, scale: .93 },
    {
      opacity: 1, scale: 1,
      duration: .65,
      stagger: .08,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '#gallery .gallery-bento',
        start: 'top 80%',
        toggleActions: 'play none none none'
      }
    }
  );

  // Center video card springs in with back ease
  gsap.fromTo('#gallery .gb-card--tall',
    { opacity: 0, scale: .9 },
    {
      opacity: 1, scale: 1,
      duration: .9,
      delay: .3,
      ease: 'back.out(1.2)',
      scrollTrigger: {
        trigger: '#gallery .gallery-bento',
        start: 'top 75%',
        toggleActions: 'play none none none'
      }
    }
  );

  // ════════════════════════════════════
  // Reduced motion — kill all animations
  // ════════════════════════════════════
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    gsap.globalTimeline.pause();
    ScrollTrigger.getAll().forEach(t => t.kill());
    document.querySelectorAll(
      '.gsap-reveal-up, .gsap-reveal-left, .gsap-reveal-right, ' +
      '.gsap-stagger, .stat-item, .exp-item, ' +
      '#services .eyebrow, #services .section-h2-services, ' +
      '#services .svc-card-new, #services .services-cta, ' +
      '#funfacts .funfacts-header, #funfacts .ff-cell, ' +
      '#difference .difference-left, #difference .diff-card, ' +
      '#gallery .eyebrow, #gallery .section-h2, ' +
      '#gallery .gb-card--sm, #gallery .gb-card--tall'
    ).forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
  }

});