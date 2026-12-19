/* ==========================================================================
   VYRON — INTERACTIVE UI MODULES
   Trainers | Weekly Schedule | Facilities | Slider | Lightbox | Forms
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. PERSONAL TRAINER SHOWCASE DATA & SELECTION
     ------------------------------------------------------------------------ */
  const TRAINERS_DATA = [
    {
      name: 'Arjun Nair',
      spec: 'Strength & Conditioning',
      exp: 'Experience Placeholder: 9+ Years Coaching',
      bio: 'Specializes in foundational barbell strength, athletic power output, and structured periodization designed to help members lift safely and progress consistently.',
      expertise: ['Barbell Mechanics', 'Athletic Periodization', 'Injury-Resilient Strength'],
      photo: 'https://images.unsplash.com/photo-1739430548350-192a111a907d?auto=format&fit=crop&w=1000&q=85',
    },
    {
      name: 'Kavya Menon',
      spec: 'Weight Loss Coaching',
      exp: 'Experience Placeholder: 7+ Years Coaching',
      bio: 'Guides sustainable body recomposition through resistance preservation, metabolic conditioning blocks, and realistic daily habit systems.',
      expertise: ['Metabolic Conditioning', 'Body Recomposition', 'Habit Accountability'],
      photo: 'https://images.pexels.com/photos/7231719/pexels-photo-7231719.jpeg?auto=compress&cs=tinysrgb&w=1000',
    },
    {
      name: 'Rohan Kapoor',
      spec: 'Muscle Development',
      exp: 'Experience Placeholder: 10+ Years Coaching',
      bio: 'Focuses on hypertrophy biomechanics, controlled eccentric tempo, and balanced muscular symmetry for intermediate and advanced lifters.',
      expertise: ['Hypertrophy Splits', 'Mechanical Tension', 'Symmetry & Tempo'],
      photo: 'https://images.pexels.com/photos/5221029/pexels-photo-5221029.jpeg?auto=compress&cs=tinysrgb&w=1000',
    },
    {
      name: 'Ananya Sharma',
      spec: 'Functional Fitness',
      exp: 'Experience Placeholder: 8+ Years Coaching',
      bio: 'Integrates multi-planar kettlebell work, turf conditioning, and joint mobility protocols to build athletic capability that translates outside the club.',
      expertise: ['Joint Mobility', 'Kettlebell & Turf Systems', 'Core Stability'],
      photo: 'https://images.pexels.com/photos/7262791/pexels-photo-7262791.jpeg?auto=compress&cs=tinysrgb&w=1000',
    },
    {
      name: 'Vikram Rathore',
      spec: 'General Fitness Coaching',
      exp: 'Experience Placeholder: 6+ Years Coaching',
      bio: 'Dedicated to foundational onboarding, confident movement mechanics, and building consistent long-term energy for busy professionals and beginners.',
      expertise: ['Foundational Movement', 'Energy & Longevity', 'Beginner Progression'],
      photo: 'https://images.pexels.com/photos/23939733/pexels-photo-23939733.jpeg?auto=compress&cs=tinysrgb&w=1000',
    },
  ];

  function initTrainerShowcase() {
    const thumbs = document.querySelectorAll('.trainer-thumb');
    const photoEl = document.getElementById('trainer-photo');
    const specEl = document.getElementById('trainer-spec');
    const expEl = document.getElementById('trainer-exp');
    const nameEl = document.getElementById('trainer-name');
    const bioEl = document.getElementById('trainer-bio');
    const expertiseEl = document.getElementById('trainer-expertise');
    const bookBtn = document.getElementById('trainer-book-btn');

    if (!thumbs.length || !photoEl) return;

    thumbs.forEach(function (thumb) {
      thumb.addEventListener('click', function () {
        const idx = Number(thumb.getAttribute('data-trainer-index'));
        const data = TRAINERS_DATA[idx];
        if (!data) return;

        thumbs.forEach(function (btn) {
          btn.classList.remove('is-active');
          btn.setAttribute('aria-selected', 'false');
        });
        thumb.classList.add('is-active');
        thumb.setAttribute('aria-selected', 'true');

        photoEl.style.opacity = '0.35';
        window.setTimeout(function () {
          photoEl.src = data.photo;
          photoEl.alt = 'Portrait of VYRON FITNESS Coach ' + data.name;
          photoEl.style.opacity = '1';
        }, 120);

        if (specEl) specEl.textContent = data.spec;
        if (expEl) expEl.textContent = data.exp;
        if (nameEl) nameEl.textContent = data.name;
        if (bioEl) bioEl.textContent = data.bio;

        if (expertiseEl) {
          expertiseEl.innerHTML = '';
          data.expertise.forEach(function (item) {
            const li = document.createElement('li');
            li.textContent = item;
            expertiseEl.appendChild(li);
          });
        }

        if (bookBtn) {
          bookBtn.setAttribute('data-program-select', 'Personal Fitness Training');
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. WEEKLY FITNESS SESSIONS (EDITABLE SAMPLE CONFIG)
     ------------------------------------------------------------------------ */
  const WEEKLY_SESSIONS = {
    monday: {
      day: 'MONDAY',
      title: 'Strength & Conditioning',
      time: '06:30 AM & 06:30 PM',
      location: 'Main Strength Floor // Bay A',
      desc: 'Progressive compound barbell lifts paired with structured conditioning blocks designed to open the week with maximal strength output.',
      img: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=1200&q=85',
    },
    tuesday: {
      day: 'TUESDAY',
      title: 'Functional Fitness',
      time: '07:00 AM & 07:00 PM',
      location: 'Functional Turf Zone',
      desc: 'Multi-planar kettlebell complexes, carries, rotational core work, and explosive rig conditioning to elevate movement quality.',
      img: 'https://images.pexels.com/photos/14158102/pexels-photo-14158102.jpeg?auto=compress&cs=tinysrgb&w=1200',
    },
    wednesday: {
      day: 'WEDNESDAY',
      title: 'Cardio & Endurance',
      time: '06:30 AM & 06:00 PM',
      location: 'Cardio & Treadmill Lab',
      desc: 'Threshold pacing blocks across treadmills and ergometers calibrated to build aerobic capacity and heart-rate recovery.',
      img: 'https://images.pexels.com/photos/5411023/pexels-photo-5411023.jpeg?auto=compress&cs=tinysrgb&w=1200',
    },
    thursday: {
      day: 'THURSDAY',
      title: 'Group Training',
      time: '07:00 AM & 06:30 PM',
      location: 'Group Performance Studio',
      desc: 'Coach-led small-group circuit blending dumbbell hypertrophy, partner intervals, and structured core finishers.',
      img: 'https://images.pexels.com/photos/4853720/pexels-photo-4853720.jpeg?auto=compress&cs=tinysrgb&w=1200',
    },
    friday: {
      day: 'FRIDAY',
      title: 'Strength & Performance',
      time: '06:30 AM & 05:30 PM',
      location: 'Power & Dumbbell Floor',
      desc: 'Heavy upper/lower power output, accessory hypertrophy, and explosive finish blocks before the weekend recovery window.',
      img: 'https://images.pexels.com/photos/5221029/pexels-photo-5221029.jpeg?auto=compress&cs=tinysrgb&w=1200',
    },
    saturday: {
      day: 'SATURDAY',
      title: 'Outdoor Fitness Activities',
      time: '06:30 AM – 08:00 AM',
      location: 'Partner Outdoor Turf Grounds',
      desc: 'High-energy team turf conditioning, sprint relays, agility drills, and friendly community challenges in the open air.',
      img: 'https://images.pexels.com/photos/32944991/pexels-photo-32944991.jpeg?auto=compress&cs=tinysrgb&w=1200',
    },
    sunday: {
      day: 'SUNDAY',
      title: 'Community Fitness / Special Sessions',
      time: '08:00 AM – 09:30 AM',
      location: 'Studio & Recovery Floor',
      desc: 'Guided joint mobility, breathwork decompression, and low-impact community conditioning to restore readiness for Monday.',
      img: 'https://images.pexels.com/photos/4384679/pexels-photo-4384679.jpeg?auto=compress&cs=tinysrgb&w=1200',
    },
  };

  function initWeeklySchedule() {
    const dayBtns = document.querySelectorAll('.day-btn');
    const indicator = document.getElementById('day-active-indicator');
    const imgEl = document.getElementById('session-img');
    const badgeEl = document.getElementById('session-day-badge');
    const titleEl = document.getElementById('session-title');
    const timeEl = document.getElementById('session-time');
    const locEl = document.getElementById('session-location');
    const descEl = document.getElementById('session-desc');

    if (!dayBtns.length) return;

    function moveIndicator(activeBtn) {
      if (!indicator || !activeBtn) return;
      indicator.style.width = activeBtn.offsetWidth + 'px';
      indicator.style.transform = 'translateX(' + activeBtn.offsetLeft + 'px)';
    }

    const initialActive = document.querySelector('.day-btn.is-active');
    if (initialActive) {
      moveIndicator(initialActive);
    }
    window.addEventListener('resize', function () {
      const current = document.querySelector('.day-btn.is-active');
      if (current) moveIndicator(current);
    });

    dayBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const key = btn.getAttribute('data-day');
        const session = WEEKLY_SESSIONS[key];
        if (!session) return;

        dayBtns.forEach(function (b) {
          b.classList.remove('is-active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-selected', 'true');
        moveIndicator(btn);

        if (imgEl) {
          imgEl.src = session.img;
          imgEl.alt = session.day + ' ' + session.title + ' at VYRON';
        }
        if (badgeEl) badgeEl.textContent = session.day;
        if (titleEl) titleEl.textContent = session.title;
        if (timeEl) timeEl.textContent = session.time;
        if (locEl) locEl.textContent = session.location;
        if (descEl) descEl.textContent = session.desc;
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. GYM FACILITIES INTERACTIVE TABS
     ------------------------------------------------------------------------ */
  const FACILITY_ZONES = [
    {
      label: 'ZONE 01 // STRENGTH',
      title: 'Strength Training Area',
      desc: 'Heavy-duty power racks, Olympic lifting platforms, specialty bars, and calibrated steel plates engineered for maximum stability.',
      img: 'https://images.unsplash.com/photo-1623874106686-5be2b325c8f1?auto=format&fit=crop&w=1400&q=80',
    },
    {
      label: 'ZONE 02 // HARDWARE',
      title: 'Modern Gym Equipment',
      desc: 'Biomechanically aligned plate-loaded and selectorized resistance machines crafted for smooth resistance curves.',
      img: 'https://images.pexels.com/photos/9545914/pexels-photo-9545914.jpeg?auto=compress&cs=tinysrgb&w=1400',
    },
    {
      label: 'ZONE 03 // FREE WEIGHTS',
      title: 'Dumbbell Zone',
      desc: 'Full commercial dumbbell progression paired with adjustable competition benches and clean floor spacing.',
      img: 'https://images.pexels.com/photos/19025674/pexels-photo-19025674.jpeg?auto=compress&cs=tinysrgb&w=1400',
    },
    {
      label: 'ZONE 04 // ENGINE',
      title: 'Cardio Equipment',
      desc: 'Modern commercial treadmills, rowing ergometers, and upright conditioning bikes built for stamina and interval training.',
      img: 'https://images.pexels.com/photos/5411023/pexels-photo-5411023.jpeg?auto=compress&cs=tinysrgb&w=1400',
    },
    {
      label: 'ZONE 05 // TURF & RIG',
      title: 'Functional Training Area',
      desc: 'Dedicated indoor sprint lane, prowler sleds, kettlebell bays, and multi-station bodyweight rigs.',
      img: 'https://images.unsplash.com/photo-1541600383005-565c949cf777?auto=format&fit=crop&w=1400&q=80',
    },
    {
      label: 'ZONE 06 // COACHING',
      title: 'Personal Training Studio',
      desc: 'Semi-private assessment and coaching floor tailored for uninterrupted one-on-one progression.',
      img: 'https://images.unsplash.com/photo-1570829460005-c840387bb1ca?auto=format&fit=crop&w=1400&q=80',
    },
    {
      label: 'ZONE 07 // STUDIO',
      title: 'Group Training Area',
      desc: 'Spacious training floor built for coached small-group conditioning, circuits, and community fitness sessions.',
      img: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1400&q=80',
    },
  ];

  function initFacilitiesTabs() {
    const tabs = document.querySelectorAll('.facility-tab');
    const imgEl = document.getElementById('facility-img');
    const labelEl = document.getElementById('facility-label');
    const titleEl = document.getElementById('facility-title');
    const descEl = document.getElementById('facility-desc');

    if (!tabs.length) return;

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        const idx = Number(tab.getAttribute('data-facility'));
        const zone = FACILITY_ZONES[idx];
        if (!zone) return;

        tabs.forEach(function (t) {
          t.classList.remove('is-active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('is-active');
        tab.setAttribute('aria-selected', 'true');

        if (imgEl) {
          imgEl.src = zone.img;
          imgEl.alt = zone.title;
        }
        if (labelEl) labelEl.textContent = zone.label;
        if (titleEl) titleEl.textContent = zone.title;
        if (descEl) descEl.textContent = zone.desc;
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. TESTIMONIAL SLIDER
     ------------------------------------------------------------------------ */
  function initTestimonialSlider() {
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.slider-dot');
    const prevBtn = document.getElementById('slider-prev');
    const nextBtn = document.getElementById('slider-next');

    if (!slides.length) return;
    let current = 0;

    function goToSlide(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach(function (slide, i) {
        slide.classList.toggle('is-active', i === current);
      });
      dots.forEach(function (dot, i) {
        dot.classList.toggle('is-active', i === current);
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        goToSlide(current - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        goToSlide(current + 1);
      });
    }

    dots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        const targetIndex = Number(dot.getAttribute('data-slide'));
        goToSlide(targetIndex);
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. GALLERY LIGHTBOX MODAL
     ------------------------------------------------------------------------ */
  function initLightbox() {
    const triggers = document.querySelectorAll('[data-lightbox-index]');
    const lightbox = document.getElementById('lightbox');
    const lbImg = document.getElementById('lightbox-img');
    const lbCap = document.getElementById('lightbox-caption');
    const closeBtn = document.getElementById('lightbox-close');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');

    if (!triggers.length || !lightbox || !lbImg) return;

    const items = Array.from(triggers).map(function (btn) {
      const img = btn.querySelector('img');
      return {
        src: img ? img.src : '',
        alt: img ? img.alt : '',
        caption: btn.getAttribute('data-caption') || '',
      };
    });

    let activeIndex = 0;

    function showImage(index) {
      activeIndex = (index + items.length) % items.length;
      const item = items[activeIndex];
      lbImg.src = item.src;
      lbImg.alt = item.alt;
      if (lbCap) lbCap.textContent = item.caption;
    }

    function openLightbox(index) {
      showImage(index);
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (window.vyronLenis) window.vyronLenis.stop();
    }

    function closeLightbox() {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (window.vyronLenis) window.vyronLenis.start();
    }

    triggers.forEach(function (btn) {
      btn.addEventListener('click', function () {
        openLightbox(Number(btn.getAttribute('data-lightbox-index')));
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) prevBtn.addEventListener('click', function () { showImage(activeIndex - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { showImage(activeIndex + 1); });

    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showImage(activeIndex - 1);
      if (e.key === 'ArrowRight') showImage(activeIndex + 1);
    });
  }

  /* ------------------------------------------------------------------------
     6. PROGRAM / MEMBERSHIP QUICK-SELECT & FORM VALIDATION
     ------------------------------------------------------------------------ */
  function initQuickSelectLinks() {
    const selectEl = document.getElementById('enq-membership');
    if (!selectEl) return;

    document.querySelectorAll('[data-program-select], [data-membership-select]').forEach(function (link) {
      link.addEventListener('click', function () {
        const val = link.getAttribute('data-program-select') || link.getAttribute('data-membership-select');
        if (!val) return;
        Array.from(selectEl.options).forEach(function (opt) {
          if (opt.value === val) {
            selectEl.value = val;
          }
        });
      });
    });
  }

  function validateForm(formEl, statusEl, successMessage) {
    if (!formEl || !statusEl) return;

    formEl.addEventListener('submit', function (e) {
      e.preventDefault();
      let isValid = true;
      const fields = formEl.querySelectorAll('input[required], select[required], textarea[required]');

      fields.forEach(function (field) {
        field.classList.remove('is-invalid');
        const val = field.value.trim();
        let fieldOk = Boolean(val);

        if (fieldOk && field.type === 'email') {
          fieldOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
        }
        if (fieldOk && field.type === 'tel') {
          fieldOk = val.replace(/\D/g, '').length >= 7;
        }

        if (!fieldOk) {
          field.classList.add('is-invalid');
          isValid = false;
        }
      });

      if (!isValid) {
        statusEl.textContent = 'Please complete all highlighted fields with valid details.';
        statusEl.className = 'form-status is-error';
        return;
      }

      statusEl.textContent = successMessage;
      statusEl.className = 'form-status is-success';
      formEl.reset();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initTrainerShowcase();
    initWeeklySchedule();
    initFacilitiesTabs();
    initTestimonialSlider();
    initLightbox();
    initQuickSelectLinks();

    validateForm(
      document.getElementById('feedback-form'),
      document.getElementById('feedback-status'),
      'Feedback captured in frontend preview. Connect your backend endpoint to store verified submissions.'
    );
    validateForm(
      document.getElementById('enquiry-form'),
      document.getElementById('enquiry-status'),
      'Enquiry validated on frontend. Connect your CRM or backend API endpoint to dispatch live requests.'
    );
  });
})();
