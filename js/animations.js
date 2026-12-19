/* ==========================================================================
   VYRON FITNESS — CLEAN SCROLL-TRIGGERED MOTION SYSTEM
   Fast GPU-Composited Reveals | No Hero 3D Overhead | Zero Scroll Lag
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initGSAPAnimations() {
    if (prefersReducedMotion || typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') {
      return;
    }

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);
    document.documentElement.classList.add('gsap-ready');

    // Clean GPU-composited card & image reveals
    document.querySelectorAll('.reveal-item').forEach(function (el) {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.65,
        ease: 'power3.out',
        clearProps: 'will-change,transform',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true,
          fastScrollEnd: true,
        },
      });
    });

    // Clean section headline reveal
    document.querySelectorAll('[data-reveal-text]').forEach(function (headline) {
      gsap.from(headline, {
        y: 26,
        opacity: 0,
        duration: 0.72,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: headline,
          start: 'top 90%',
          once: true,
          fastScrollEnd: true,
        },
      });
    });

    // 5-Step Guided Timeline Progress Bar
    const timelineFill = document.getElementById('timeline-progress-fill');
    if (timelineFill) {
      gsap.to(timelineFill, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '#pt-timeline',
          start: 'top 82%',
          end: 'bottom 68%',
          scrub: 0.35,
        },
      });
    }

    gsap.from('.timeline-step', {
      y: 20,
      opacity: 0,
      stagger: 0.08,
      duration: 0.6,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#pt-timeline',
        start: 'top 85%',
        once: true,
        fastScrollEnd: true,
      },
    });

    window.addEventListener('load', function () {
      ScrollTrigger.refresh();
    });
  }

  document.addEventListener('DOMContentLoaded', initGSAPAnimations);
})();
