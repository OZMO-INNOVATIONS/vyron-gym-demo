/* ==========================================================================
   VYRON FITNESS — MAIN INITIALIZATION (RESPONSIVE SMOOTH SCROLL & NAV)
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.getElementById('site-header');
  const progressBar = document.getElementById('scroll-progress-bar');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  let lenisInstance = null;

  /* ------------------------------------------------------------------------
     1. SNAPPY LENIS SMOOTH SCROLL + GSAP SYNC
     ------------------------------------------------------------------------ */
  function initSmoothScroll() {
    if (prefersReducedMotion || typeof window.Lenis === 'undefined') {
      return;
    }

    lenisInstance = new window.Lenis({
      lerp: 0.22,
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.15,
      touchMultiplier: 1.5,
    });

    if (typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined') {
      window.gsap.registerPlugin(window.ScrollTrigger);
      lenisInstance.on('scroll', window.ScrollTrigger.update);

      window.gsap.ticker.add(function (time) {
        lenisInstance.raf(time * 1000);
      });
      window.gsap.ticker.lagSmoothing(0);
    } else {
      function raf(time) {
        lenisInstance.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    }

    window.vyronLenis = lenisInstance;
  }

  /* ------------------------------------------------------------------------
     2. SCROLL PROGRESS & STICKY HEADER (ZERO LAYOUT THRASHING)
     ------------------------------------------------------------------------ */
  let cachedMaxScroll = 1;
  let lastScrolledState = false;

  function recalcScrollBounds() {
    cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  }

  function updateScrollUI(scrollTopOverride) {
    const scrollTop = typeof scrollTopOverride === 'number'
      ? scrollTopOverride
      : (window.scrollY || document.documentElement.scrollTop);
    const progress = Math.min(1, Math.max(0, scrollTop / cachedMaxScroll));

    if (progressBar) {
      progressBar.style.transform = 'scaleX(' + progress.toFixed(4) + ')';
    }

    const shouldBeScrolled = scrollTop > 40;
    if (header && shouldBeScrolled !== lastScrolledState) {
      lastScrolledState = shouldBeScrolled;
      header.classList.toggle('is-scrolled', shouldBeScrolled);
    }
  }

  /* ------------------------------------------------------------------------
     3. MOBILE NAVIGATION DRAWER
     ------------------------------------------------------------------------ */
  function setMobileMenu(open) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';

    if (lenisInstance) {
      if (open) lenisInstance.stop();
      else lenisInstance.start();
    }
  }

  function initNavigation() {
    if (menuToggle && mobileDrawer) {
      menuToggle.addEventListener('click', function () {
        const isOpen = mobileDrawer.classList.contains('is-open');
        setMobileMenu(!isOpen);
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
          setMobileMenu(false);
          menuToggle.focus();
        }
      });
    }

    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        const href = anchor.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (!target) return;

        e.preventDefault();
        if (mobileDrawer && mobileDrawer.classList.contains('is-open')) {
          setMobileMenu(false);
        }

        if (lenisInstance) {
          lenisInstance.scrollTo(target, { offset: -76 });
        } else {
          target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        }
      });
    });

    const navLinks = document.querySelectorAll('.desktop-nav .nav-link');
    const sections = Array.from(navLinks)
      .map(function (link) {
        const id = link.getAttribute('href');
        return id ? document.querySelector(id) : null;
      })
      .filter(Boolean);

    if ('IntersectionObserver' in window && sections.length) {
      const observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              const activeHref = '#' + entry.target.id;
              navLinks.forEach(function (link) {
                link.classList.toggle('is-active', link.getAttribute('href') === activeHref);
              });
            }
          });
        },
        { rootMargin: '-40% 0px -50% 0px' }
      );

      sections.forEach(function (section) {
        observer.observe(section);
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initSmoothScroll();
    initNavigation();
    recalcScrollBounds();
    updateScrollUI();

    window.addEventListener('resize', recalcScrollBounds, { passive: true });
    window.addEventListener('load', recalcScrollBounds, { passive: true });

    if (lenisInstance) {
      lenisInstance.on('scroll', function (e) {
        updateScrollUI(e.scroll);
      });
    } else {
      window.addEventListener('scroll', function () { updateScrollUI(); }, { passive: true });
    }
  });
})();
