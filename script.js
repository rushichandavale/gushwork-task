'use strict';

/**
 * MANGALAM HDPE PIPES — script.js
 * Vanilla JS. No frameworks, no external libraries.
 * Uses 'use strict' mode throughout.
 * All major functions are documented with comments above them.
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ============================================================
     1. STICKY HEADER
     Shows after the user scrolls past the first viewport height.
     Hides again when the user scrolls back to the top.
     ============================================================ */

  /**
   * Initialises the sticky header scroll behaviour.
   * Adds/removes the 'visible' CSS class on #sticky-header
   * based on whether the user has scrolled past the fold.
   */
  function initStickyHeader() {
    const stickyHeader = document.getElementById('sticky-header');

    if (!stickyHeader) return;

    window.addEventListener('scroll', () => {
      const currentScrollY = window.scrollY;
      const firstFoldHeight = window.innerHeight;

      if (currentScrollY > firstFoldHeight) {
        stickyHeader.classList.add('visible');
      } else {
        stickyHeader.classList.remove('visible');
      }
    }, { passive: true });
  }


  /* ============================================================
     2. MOBILE NAVIGATION (Hamburger Menu)
     Toggles the 'nav-open' class on <body> to show/hide the
     full-screen mobile menu. Also handles Escape key and
     outside-click to close it.
     ============================================================ */

  /**
   * Sets up the mobile hamburger menu toggle.
   * - Click hamburger → open/close nav
   * - Click outside nav area → close nav
   * - Press Escape → close nav
   */
  function initMobileNav() {
    const hamburgerBtns = document.querySelectorAll('.hamburger');
    const primaryNav = document.getElementById('primary-nav');

    if (!hamburgerBtns.length || !primaryNav) return;

    /** Opens the mobile nav */
    function openNav() {
      document.body.classList.add('nav-open');
      hamburgerBtns.forEach(btn => btn.setAttribute('aria-expanded', 'true'));
    }

    /** Closes the mobile nav */
    function closeNav() {
      document.body.classList.remove('nav-open');
      hamburgerBtns.forEach(btn => btn.setAttribute('aria-expanded', 'false'));
    }

    /** Toggles the mobile nav open/close state */
    function toggleNav() {
      if (document.body.classList.contains('nav-open')) {
        closeNav();
      } else {
        openNav();
      }
    }

    // Button click handler
    hamburgerBtns.forEach(btn => btn.addEventListener('click', toggleNav));

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && document.body.classList.contains('nav-open')) {
        closeNav();
      }
    });

    // Close when a nav link is clicked (single-page navigation)
    primaryNav.querySelectorAll('.nav__link').forEach((link) => {
      link.addEventListener('click', closeNav);
    });

    // Close on outside click: any click that is NOT inside the nav or hamburger
    document.addEventListener('click', (e) => {
      if (!document.body.classList.contains('nav-open')) return;
      if (primaryNav.contains(e.target)) return;

      const isHamburgerClick = Array.from(hamburgerBtns).some(btn => btn.contains(e.target));
      if (!isHamburgerClick) {
        closeNav();
      }
    });
  }


  /**
   * Sets up the tabbed manufacturing process carousel.
   * Handles 8 steps with dynamic content updates for both desktop tabs
   * and mobile Prev/Next navigation.
   */
  function initProcessTabs() {
    const stepsData = [
      {
        index: 1,
        tabTitle: "Raw Material",
        title: "High-Grade Raw Material Selection",
        desc: "Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness and wall thickness uniformity.",
        bullets: ["PE100 grade material", "Optimal molecular weight distribution"],
        image: "./assets/vercatile.png"
      },
      {
        index: 2,
        tabTitle: "Extrusion",
        title: "Precision Extrusion Process",
        desc: "State-of-the-art extruders ensure uniform wall thickness and consistent material flow for high-pressure applications.",
        bullets: ["High-torque extrusion technology", "Homogeneous melt quality"],
        image: "./assets/vercatile.png"
      },
      {
        index: 3,
        tabTitle: "Cooling",
        title: "Controlled Multi-Stage Cooling",
        desc: "Advanced water spray tanks provide uniform cooling to prevent internal stresses and ensure dimensional stability.",
        bullets: ["Variable temperature control", "Anti-vacuum protection"],
        image: "./assets/vercatile.png"
      },
      {
        index: 4,
        tabTitle: "Sizing",
        title: "High-Precision Vacuum Sizing",
        desc: "Vacuum sizing technology ensures perfect roundness and precise outer diameters according to international standards.",
        bullets: ["Electronic diameter monitoring", "High-efficiency vacuum pumps"],
        image: "./assets/vercatile.png"
      },
      {
        index: 5,
        tabTitle: "Quality Control",
        title: "Continuous Ultrasonic Monitoring",
        desc: "Inline ultrasonic sensors monitor wall thickness and detect any internal anomalies in real-time during production.",
        bullets: ["100% material inspection", "Automated defect marking"],
        image: "./assets/vercatile.png"
      },
      {
        index: 6,
        tabTitle: "Marking",
        title: "Permanent Identification Systems",
        desc: "High-definition laser or inkjet marking provides permanent traceability with PN rating, material grade, and production date.",
        bullets: ["Standard ISO coding", "High-contrast visibility"],
        image: "./assets/vercatile.png"
      },
      {
        index: 7,
        tabTitle: "Cutting",
        title: "Automatic Precision Cutting",
        desc: "Synchronized planetary cutters ensure perfectly square ends and smooth edges for easy welding and installation.",
        bullets: ["Burr-free finish", "Length accuracy ±2mm"],
        image: "./assets/vercatile.png"
      },
      {
        index: 8,
        tabTitle: "Packaging",
        title: "Protective Handling & Storage",
        desc: "Pipes are carefully coiled or stacked with protective end-caps to ensure they reach the site in pristine condition.",
        bullets: ["UV-resistant protection", "Secure transport bundling"],
        image: "./assets/vercatile.png"
      }
    ];

    const pills = document.querySelectorAll('.process-pill[data-step]');
    const titleEl = document.getElementById('process-step-title');
    const descEl = document.getElementById('process-step-desc');
    const listEl = document.getElementById('process-step-list');
    const imgEl = document.getElementById('process-step-img');
    const mobileIndicator = document.getElementById('process-mobile-indicator');
    const prevBtn = document.getElementById('process-prev');
    const nextBtn = document.getElementById('process-next');

    if (!pills.length || !titleEl) return;

    let currentStepIndex = 0; // 0-indexed internally

    /**
     * Updates the UI with the content of the selected step.
     * @param {number} idx - Zero-based index of the step.
     */
    function updateStep(idx) {
      if (idx < 0 || idx >= stepsData.length) return;
      currentStepIndex = idx;
      const data = stepsData[idx];

      // Update Desktop Tabs (Pills)
      pills.forEach((pill, i) => {
        pill.classList.toggle('process-pill--active', i === idx);
      });

      // Update Mobile Indicator
      if (mobileIndicator) {
        mobileIndicator.textContent = `Step ${data.index}/8: ${data.tabTitle}`;
      }

      // Update Content with a quick fade
      [titleEl, descEl, listEl, imgEl].forEach(el => {
        if (el) el.style.opacity = '0.3';
      });

      setTimeout(() => {
        titleEl.textContent = data.title;
        descEl.textContent = data.desc;
        imgEl.src = data.image;
        imgEl.alt = `${data.title} in action`;

        // Update Bullets
        if (listEl) {
          listEl.innerHTML = data.bullets.map(bullet => `
            <li>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="var(--color-primary)" stroke="var(--color-primary)" stroke-width="1" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="10" fill="var(--color-primary)"></circle>
                <path d="M8 12.5L10.5 15L16 9" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
              </svg>
              ${bullet}
            </li>
          `).join('');
        }

        [titleEl, descEl, listEl, imgEl].forEach(el => {
          if (el) el.style.opacity = '1';
        });
      }, 150);
    }

    // Tab clicks
    pills.forEach((pill, i) => {
      pill.addEventListener('click', () => updateStep(i));
    });

    // Mobile Nav buttons
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        const nextIdx = (currentStepIndex - 1 + stepsData.length) % stepsData.length;
        updateStep(nextIdx);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        const nextIdx = (currentStepIndex + 1) % stepsData.length;
        updateStep(nextIdx);
      });
    }
  }


  /* ============================================================
     4. IMAGE CAROUSEL
     - Previous / Next arrow buttons scroll by one item width
     - Touch / swipe support using touchstart + touchend
     - Dynamically generated dot indicators that stay in sync
     - Hover zoom overlay is handled via CSS; JS adds a fallback
       class for touch devices (where :hover is unreliable)
     ============================================================ */

  /**
   * Sets up the full-featured image carousel:
   * arrows, dots, touch/swipe, and keyboard support.
   */
  function initCarousel() {
    const track = document.getElementById('carousel-track');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    const dotsEl = document.getElementById('carousel-dots');

    if (!track) return;

    const items = track.querySelectorAll('.carousel-item');
    if (!items.length) return;

    let currentIndex = 0;
    let touchStartX = 0;
    let touchEndX = 0;
    let isDragging = false;

    /** Returns the scroll width of a single carousel item (including gap) */
    function getItemWidth() {
      const item = items[0];
      const style = getComputedStyle(track);
      const gap = parseFloat(style.gap) || 0;
      return item.offsetWidth + gap;
    }

    /**
     * Scrolls the carousel to a specific item index.
     * @param {number} index - The target item index to scroll to.
     */
    function scrollToIndex(index) {
      const total = items.length;

      // Clamp within valid range
      currentIndex = Math.max(0, Math.min(index, total - 1));

      track.scrollTo({
        left: currentIndex * getItemWidth(),
        behavior: 'smooth',
      });

      updateDots();
    }

    /** Moves the carousel to the previous item */
    function prevSlide() {
      scrollToIndex(currentIndex - 1);
    }

    /** Moves the carousel to the next item */
    function nextSlide() {
      scrollToIndex(currentIndex + 1);
    }

    // Arrow button listeners
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);

    /* ---- Touch / Swipe Support ---- */

    /** Records the starting X position of a touch gesture */
    track.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
      isDragging = true;
    }, { passive: true });

    /** On touch end, determine swipe direction and navigate accordingly */
    track.addEventListener('touchend', (e) => {
      if (!isDragging) return;
      touchEndX = e.changedTouches[0].screenX;
      isDragging = false;

      const delta = touchStartX - touchEndX;
      const threshold = 50; // Minimum px to qualify as a swipe

      if (delta > threshold) {
        nextSlide(); // Swipe left → next
      } else if (delta < -threshold) {
        prevSlide(); // Swipe right → previous
      }
    }, { passive: true });

    /* ---- Dot Indicators ---- */

    /** Builds the dot button elements dynamically */
    function buildDots() {
      if (!dotsEl) return;

      items.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.className = 'carousel-dot' + (i === 0 ? ' carousel-dot--active' : '');
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-label', `Go to carousel item ${i + 1}`);
        dot.addEventListener('click', () => scrollToIndex(i));
        dotsEl.appendChild(dot);
      });
    }

    /** Syncs the active dot to match the current scroll index */
    function updateDots() {
      if (!dotsEl) return;
      const dots = dotsEl.querySelectorAll('.carousel-dot');
      dots.forEach((dot, i) => {
        dot.classList.toggle('carousel-dot--active', i === currentIndex);
      });
    }

    buildDots();

    /* ---- Sync currentIndex from Native Scroll (drag/momentum scroll) ---- */

    /**
     * Calculates which item is currently most visible and updates
     * the dot and currentIndex accordingly after native scroll events.
     */
    let scrollTimer = null;
    track.addEventListener('scroll', () => {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        const itemW = getItemWidth();
        currentIndex = Math.round(track.scrollLeft / itemW);
        updateDots();
      }, 80);
    }, { passive: true });

    /* ---- Touch device hover fallback for zoom overlay ---- */

    /**
     * On touch devices, :hover isn't reliable. We toggle an
     * 'is-touched' class on tap so the zoom overlay is visible.
     */
    items.forEach((item) => {
      item.addEventListener('touchstart', () => {
        // Remove from all others first
        items.forEach((el) => el.classList.remove('is-touched'));
        item.classList.add('is-touched');
      }, { passive: true });
    });

    // Dismiss touch-hover on scroll
    track.addEventListener('scroll', () => {
      items.forEach((el) => el.classList.remove('is-touched'));
    }, { passive: true });
  }


  /* ============================================================
     5. CONTACT FORM — basic client-side validation & feedback
     Shows a success message on submit without page reload.
     ============================================================ */

  /**
   * Wires up the contact form with client-side validation and
   * a success/error state that doesn't require a page reload.
   */
  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = form.querySelector('#name');
      const email = form.querySelector('#email');
      let isValid = true;

      // Simple required-field validation
      [name, email].forEach((field) => {
        if (!field.value.trim()) {
          field.style.borderColor = '#EF4444';
          isValid = false;
        } else {
          field.style.borderColor = '';
        }
      });

      if (!isValid) return;

      // Replace form with success message
      const successMsg = document.createElement('p');
      successMsg.textContent = '✅ Thank you! We\'ve received your request and will be in touch within one business day.';
      successMsg.style.cssText = 'color:#FFFFFF; font-size:1.125rem; line-height:1.7; padding:2rem 0;';
      form.replaceWith(successMsg);
    });
  }


  /* ============================================================
     6. SMOOTH SCROLL — anchor links
     Handles anchor navigation accounting for the sticky header height.
     ============================================================ */

  /**
   * Intercepts all in-page anchor link clicks and applies smooth
   * scroll with an offset for the fixed header height.
   */
  function initSmoothScroll() {
    const headerHeight = parseInt(getComputedStyle(document.documentElement)
      .getPropertyValue('--header-h')) || 80;

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (href === '#') return;

        const target = document.querySelector(href);
        if (!target) return;

        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - headerHeight;
        window.scrollTo({ top, behavior: 'smooth' });
      });
    });
  }


  /* ============================================================
     7. HERO GALLERY & PRODUCT ZOOM
     Swaps the main image when thumbnails are clicked and
     initialises the e-commerce style product magnification.
     ============================================================ */

  /**
   * Initialises the image zoom functionality (Amazon/Flipkart style).
   * Creates a lens and result box for magnification.
   */
  function initImageZoom(imgID, resultID) {
    const img = document.getElementById(imgID);
    const result = document.getElementById(resultID);
    if (!img || !result) return;
    const container = img.parentElement;

    // Create lens
    let lens = container.querySelector('.img-zoom-lens');
    if (!lens) {
      lens = document.createElement('div');
      lens.className = 'img-zoom-lens';
      container.insertBefore(lens, img);
    }

    // Temporarily show to get dimensions
    const oldLensDisplay = lens.style.display;
    const oldResultDisplay = result.style.display;
    lens.style.display = 'block';
    result.style.display = 'block';

    /* Calculate the ratio between result DIV and lens: */
    const cx = result.offsetWidth / (lens.offsetWidth || 120);
    const cy = result.offsetHeight / (lens.offsetHeight || 120);

    /* Set background properties for the result DIV: */
    result.style.backgroundImage = "url('" + img.src + "')";
    result.style.backgroundSize = (img.clientWidth * cx) + "px " + (img.clientHeight * cy) + "px";

    // Restore display
    lens.style.display = oldLensDisplay;
    result.style.display = oldResultDisplay;

    /* Execute a function when someone moves the cursor over the image, or the lens: */
    lens.addEventListener("mousemove", moveLens);
    img.addEventListener("mousemove", moveLens);

    /* And also for touch screens: */
    lens.addEventListener("touchmove", moveLens);
    img.addEventListener("touchmove", moveLens);

    // Show/Hide on hover
    container.addEventListener('mouseenter', () => {
      // Don't show on small screens (match CSS break point)
      if (window.innerWidth > 1024) {
        lens.style.display = 'block';
        result.style.display = 'block';
      }
    });

    container.addEventListener('mouseleave', () => {
      lens.style.display = 'none';
      result.style.display = 'none';
    });

    function moveLens(e) {
      let x, y;
      /* Prevent any other actions that may occur when moving over the image: */
      e.preventDefault();
      /* Get the cursor's x and y positions: */
      const pos = getCursorPos(e);
      /* Calculate the position of the lens: */
      x = pos.x - (lens.offsetWidth / 2);
      y = pos.y - (lens.offsetHeight / 2);
      /* Prevent the lens from being positioned outside the image: */
      if (x > img.clientWidth - lens.offsetWidth) { x = img.clientWidth - lens.offsetWidth; }
      if (x < 0) { x = 0; }
      if (y > img.clientHeight - lens.offsetHeight) { y = img.clientHeight - lens.offsetHeight; }
      if (y < 0) { y = 0; }
      /* Set the position of the lens: */
      lens.style.left = x + "px";
      lens.style.top = y + "px";
      /* Display what the lens "sees": */
      result.style.backgroundPosition = "-" + (x * cx) + "px -" + (y * cy) + "px";
    }

    function getCursorPos(e) {
      let a, x = 0, y = 0;
      e = e || window.event;
      /* Get the x and y positions of the image: */
      a = img.getBoundingClientRect();
      /* Calculate the cursor's x and y coordinates, relative to the image: */
      x = e.pageX - a.left;
      y = e.pageY - a.top;
      /* Consider any page scrolling: */
      x = x - window.pageXOffset;
      y = y - window.pageYOffset;
      return { x: x, y: y };
    }
  }

  /**
   * Initialises the hero gallery interactions.
   */
  function initHeroGallery() {
    const mainImg = document.getElementById('hero-main-img');
    const thumbs = document.querySelectorAll('.hero__thumb');

    if (!mainImg || !thumbs.length) return;

    let currentIndex = 0;

    // Initialise zoom for the first time
    // Use a small timeout to ensure image dimensions are populated
    setTimeout(() => {
      initImageZoom('hero-main-img', 'zoom-result');
    }, 500);

    function updateGallery(index) {
      currentIndex = index;

      // Update active thumbnail
      thumbs.forEach((thumb, i) => {
        thumb.classList.toggle('hero__thumb--active', i === currentIndex);
      });

      // Update main image
      const clickedImgSrc = thumbs[currentIndex].querySelector('img').src;

      // Fast fade effect
      mainImg.style.opacity = '0.5';
      mainImg.style.transition = 'opacity 0.15s ease';
      
      mainImg.src = clickedImgSrc;
      
      mainImg.onload = () => {
        mainImg.style.opacity = '1';
        // Re-call zoom init to update background image and calculations
        initImageZoom('hero-main-img', 'zoom-result');
      };
    }

    thumbs.forEach((thumb, index) => {
      thumb.addEventListener('click', () => updateGallery(index));
    });
  }


  /* ============================================================
     8. INTERSECTION OBSERVER — subtle entrance animations
     Adds 'is-visible' class when sections enter the viewport,
     triggering CSS fade-in-up transitions.
     ============================================================ */

  /**
   * Observes animatable elements and adds 'is-visible' when
   * they enter the viewport so CSS transitions play.
   */
  function initScrollAnimations() {
    const targets = document.querySelectorAll(
      '.feature-card, .testimonial-card, .process-panel__text, .hero__content, .hero__gallery'
    );

    if (!('IntersectionObserver' in window) || !targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target); // Only animate once
          }
        });
      },
      { threshold: 0.12 }
    );

    targets.forEach((el) => observer.observe(el));
  }

  /**
   * Initialises the modal popups (Datasheet & Quote).
   */
  function initModals() {
    const datasheetBtn = document.getElementById('btn-datasheet');
    const quoteBtn = document.getElementById('btn-quote');
    const datasheetModal = document.getElementById('modal-datasheet');
    const quoteModal = document.getElementById('modal-quote');
    const closeButtons = document.querySelectorAll('.modal-close');
    const overlays = document.querySelectorAll('.modal-overlay');

    if (!datasheetModal || !quoteModal) return;

    function openModal(modal) {
      modal.classList.add('is-active');
      document.body.style.overflow = 'hidden'; // Prevent scroll
    }

    function closeModal() {
      overlays.forEach(m => m.classList.remove('is-active'));
      document.body.style.overflow = ''; // Restore scroll
    }

    if (datasheetBtn) {
      datasheetBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openModal(datasheetModal);
      });
    }

    if (quoteBtn) {
      quoteBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openModal(quoteModal);
      });
    }

    closeButtons.forEach(btn => {
      btn.addEventListener('click', closeModal);
    });

    overlays.forEach(overlay => {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal();
      });
    });

    // Close on ESC key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });
  }



  /* ============================================================
     INITIALISE EVERYTHING
     ============================================================ */
  initStickyHeader();
  initMobileNav();
  initProcessTabs();
  initCarousel();
  initContactForm();
  initSmoothScroll();
  initHeroGallery();
  initScrollAnimations();
  initModals();

}); // end DOMContentLoaded
