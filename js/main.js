/**
 * Shafiqul Islam — Portfolio
 * Main JavaScript File | v2.0
 * Pure Vanilla JS + jQuery (for Bootstrap compatibility)
 */

/* ===================================================
   PAGE LOADER — Reliable across navigation, refresh & bfcache
=================================================== */
(function initPageLoader() {
  let loaderDismissed = false;

  function hideLoader() {
    if (loaderDismissed) return;
    loaderDismissed = true;

    const loader = document.getElementById('page-loader');
    if (!loader) return;

    loader.classList.add('hidden', 'loaded');
    setTimeout(function () {
      if (loader.parentNode) loader.remove();
    }, 500);
  }

  function scheduleHide(delay) {
    if (loaderDismissed) return;
    setTimeout(hideLoader, delay);
  }

  if (document.readyState === 'complete') {
    // window.load already fired (e.g., cached refresh or deferred script)
    scheduleHide(350);
  } else {
    window.addEventListener('load', function () {
      scheduleHide(400);
    }, { once: true });

    if (document.readyState === 'interactive') {
      scheduleHide(900);
    } else {
      document.addEventListener('DOMContentLoaded', function () {
        scheduleHide(900);
      }, { once: true });
    }
  }

  // Failsafe so slow/failed external assets never leave the loader stuck
  setTimeout(hideLoader, 1800);

  // Dismiss immediately if restored from browser back-forward cache
  window.addEventListener('pageshow', function (event) {
    if (event.persisted) {
      hideLoader();
    }
  });
})();

if (window.jQuery) {
$(function () {

  /* ===================================================
     AOS — Animate On Scroll
  =================================================== */
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 850,
      easing: 'ease-out-cubic',
      once: true,
      offset: 55,
      disable: window.matchMedia('(prefers-reduced-motion: reduce)').matches
    });
  }

  /* ===================================================
     NAVBAR — Scroll Behaviour & Active State
  =================================================== */
  const $nav = $('#mainNav');

  function updateNav() {
    const st = $(window).scrollTop();
    if (st > 60) {
      $nav.addClass('scrolled');
    } else {
      $nav.removeClass('scrolled');
    }

    // Back to top visibility
    if (st > 300) {
      $('#backToTop').addClass('visible');
    } else {
      $('#backToTop').removeClass('visible');
    }

    // Active nav link (single-page scroll)
    const scrollPos = st + 90;
    $('section[id]').each(function () {
      const top = $(this).offset().top;
      const bottom = top + $(this).outerHeight();
      if (scrollPos >= top && scrollPos < bottom) {
        const id = $(this).attr('id');
        $('.nav-link').removeClass('active');
        $(`.nav-link[href="#${id}"]`).addClass('active');
      }
    });
  }

  $(window).on('scroll', updateNav);
  updateNav(); // init

  /* ===================================================
     BACK TO TOP
  =================================================== */
  $('#backToTop').on('click', function () {
    $('html, body').animate({ scrollTop: 0 }, 650, 'swing');
  });

  /* ===================================================
     SMOOTH SCROLL — Single-page anchors only
  =================================================== */
  $(document).on('click', 'a[href^="#"]', function (e) {
    const target = $(this.hash);
    if (target.length) {
      e.preventDefault();
      const offset = target.offset().top - 75;
      $('html, body').animate({ scrollTop: offset }, 720, 'swing');
      // close mobile menu
      const bsCollapse = document.getElementById('navMenu');
      if (bsCollapse && bsCollapse.classList.contains('show') && typeof bootstrap !== 'undefined') {
        const collapse = bootstrap.Collapse.getInstance(bsCollapse);
        if (collapse) collapse.hide();
      }
    }
  });

  /* ===================================================
     TYPED TEXT EFFECT
  =================================================== */
  const typedEl = document.getElementById('typedText');
  if (typedEl) {
    const words = [
      'Software Developer',
      'PHP Specialist',
      'Laravel Expert',
      'API Architect',
      'Full-Stack Developer',
      'Backend Engineer'
    ];
    let wordIdx  = 0;
    let charIdx  = 0;
    let deleting = false;
    let speed    = 100;

    function typeLoop() {
      const word = words[wordIdx];
      if (deleting) {
        typedEl.textContent = word.substring(0, --charIdx);
        speed = 55;
      } else {
        typedEl.textContent = word.substring(0, ++charIdx);
        speed = 100;
      }
      if (!deleting && charIdx === word.length) {
        speed = 2000;
        deleting = true;
      } else if (deleting && charIdx === 0) {
        deleting = false;
        wordIdx = (wordIdx + 1) % words.length;
        speed = 400;
      }
      setTimeout(typeLoop, speed);
    }
    typeLoop();
  }

  /* ===================================================
     SKILL BARS — Animate on scroll
  =================================================== */
  let skillsAnimated = false;

  function animateSkillBars() {
    $('.skill-progress').each(function () {
      const w = $(this).data('width');
      $(this).css('width', w + '%');
    });
    // legacy support
    $('.skill-fill').each(function () {
      const w = $(this).data('width');
      $(this).css('width', w + '%');
    });
  }

  function checkSkills() {
    if (skillsAnimated) return;
    const $section = $('#skills, .section-skills').first();
    if (!$section.length) return;
    const top = $section.offset().top - $(window).height() + 150;
    if ($(window).scrollTop() >= top) {
      skillsAnimated = true;
      animateSkillBars();
    }
  }

  $(window).on('scroll', checkSkills);
  checkSkills();

  /* ===================================================
     COUNTER ANIMATION
  =================================================== */
  let countersStarted = false;

  function animateCounter($el) {
    const target   = parseInt($el.data('target'));
    const duration = 2200;
    const step     = target / (duration / 16);
    let current    = 0;
    const timer    = setInterval(function () {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      $el.text(Math.floor(current).toLocaleString());
    }, 16);
  }

  function checkCounters() {
    if (countersStarted) return;
    const $sec = $('.section-stats');
    if (!$sec.length) return;
    const top = $sec.offset().top - $(window).height() + 100;
    if ($(window).scrollTop() >= top) {
      countersStarted = true;
      $('.counter').each(function () { animateCounter($(this)); });
    }
  }

  $(window).on('scroll', checkCounters);
  checkCounters();

  /* ===================================================
     PROJECT FILTER
  =================================================== */
  $(document).on('click', '.filter-btn', function () {
    $('.filter-btn').removeClass('active');
    $(this).addClass('active');
    const filter = $(this).data('filter');

    if (filter === 'all') {
      $('.project-item').show().css('opacity', 1);
    } else {
      $('.project-item').each(function () {
        const cats = ($(this).data('category') || '').split(' ');
        if (cats.indexOf(filter) !== -1) {
          $(this).show().css('opacity', 1);
        } else {
          $(this).hide();
        }
      });
    }
  });

  /* ===================================================
     GALLERY SWIPER
  =================================================== */
  if (typeof Swiper !== 'undefined' && document.querySelector('.gallerySwiper')) {
    new Swiper('.gallerySwiper', {
      slidesPerView: 1,
      spaceBetween: 20,
      loop: true,
      autoplay: { delay: 3800, disableOnInteraction: false },
      pagination: { el: '.swiper-pagination', clickable: true },
      navigation: { nextEl: '.gal-next', prevEl: '.gal-prev' },
      breakpoints: {
        576: { slidesPerView: 2 },
        992: { slidesPerView: 3 }
      }
    });
  }

  /* ===================================================
     LIGHTBOX (GLightbox)
  =================================================== */
  if (window.GLightbox) {
    GLightbox({ selector: '.glightbox', touchNavigation: true });
  }

  /* ===================================================
     CONTACT FORM — Frontend simulation
  =================================================== */
  $('#contactForm').on('submit', function (e) {
    e.preventDefault();

    const name    = $('#fullName').val().trim();
    const email   = $('#email').val().trim();
    const subject = $('#subject').val().trim();
    const message = $('#message').val().trim();

    if (!name || !email || !subject || !message) {
      showFormError('Please fill in all required fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showFormError('Please enter a valid email address.');
      return;
    }

    const $btn    = $(this).find('[type="submit"]');
    const $loader = $btn.find('.submit-loader');
    $btn.prop('disabled', true).addClass('opacity-75');
    $loader.removeClass('d-none');

    setTimeout(function () {
      $btn.prop('disabled', false).removeClass('opacity-75');
      $loader.addClass('d-none');
      $('#contactForm')[0].reset();
      $('#formSuccess').slideDown(400);
      setTimeout(function () { $('#formSuccess').slideUp(400); }, 6000);
    }, 2000);
  });

  function showFormError(msg) {
    const $err = $('<div class="form-error-msg" style="color:#B91C1C;font-size:0.88rem;font-weight:600;margin-top:10px;padding:12px 16px;background:rgba(254,226,226,0.85);border:1px solid rgba(220,38,38,0.35);border-radius:10px;">' +
      '<i class="fas fa-exclamation-circle me-2"></i>' + msg + '</div>');
    $('#contactForm').find('.form-error-msg').remove();
    $('#contactForm').append($err);
    setTimeout(function () { $err.fadeOut(400, function () { $(this).remove(); }); }, 4000);
  }

  /* ===================================================
     NEWSLETTER FORM
  =================================================== */
  $(document).on('click', '.footer-newsletter-form button, .newsletter-btn', function () {
    const $input = $(this).siblings('input[type="email"]');
    const email  = $input.val().trim();
    if (email && /\S+@\S+\.\S+/.test(email)) {
      $input.val('');
      showToast('Thank you for subscribing!', 'success');
    } else {
      showToast('Please enter a valid email address.', 'error');
    }
  });

  /* ===================================================
     TOAST NOTIFICATION
  =================================================== */
  function showToast(msg, type) {
    const color = type === 'success' ? '#047857' : '#B91C1C';
    const border = type === 'success' ? 'rgba(4, 120, 87, 0.35)' : 'rgba(185, 28, 28, 0.35)';
    const icon  = type === 'success' ? 'fa-check-circle' : 'fa-times-circle';
    const $toast = $(`<div style="
      position:fixed; bottom:28px; left:50%; transform:translateX(-50%);
      background:rgba(255,255,255,0.96); border:1px solid ${border};
      border-radius:50px; padding:12px 24px;
      display:flex; align-items:center; gap:10px;
      color:${color}; font-size:0.9rem; font-weight:700;
      box-shadow:0 16px 36px -8px rgba(11,31,58,0.22);
      z-index:9999; backdrop-filter:blur(18px);
      animation: fadeSlideUp 0.4s ease;">
      <i class="fas ${icon}"></i> ${msg}
    </div>`);
    $('body').append($toast);
    setTimeout(function () {
      $toast.css('opacity', 0);
      setTimeout(function () { $toast.remove(); }, 400);
    }, 3500);
  }

  /* ===================================================
     NAVBAR — Active class for multi-page navigation
  =================================================== */
  (function setActiveNavLink() {
    const path = window.location.pathname;
    const page = path.split('/').pop() || 'index.html';
    $('.nav-link').each(function () {
      const href = $(this).attr('href') || '';
      if (page === href || (page === '' && href === 'index.html') ||
          (page === 'index.html' && href === 'index.html')) {
        $(this).addClass('active');
      } else if (href.includes('#')) {
        // skip anchor links in multi-page mode
      }
    });
  })();

  /* ===================================================
     MOBILE MENU — Close on nav link click
  =================================================== */
  $('#navMenu .nav-link').on('click', function () {
    const $menu = $('#navMenu');
    if ($menu.hasClass('show') && typeof bootstrap !== 'undefined') {
      const bs = bootstrap.Collapse.getInstance(document.getElementById('navMenu'));
      if (bs) bs.hide();
    }
  });

  /* ===================================================
     SKILLS SECTION — Trigger on visibility
  =================================================== */
  // Also check on page load for pages where skills are already visible
  setTimeout(function () {
    checkSkills();
    checkCounters();
  }, 500);

  /* ===================================================
     SCROLL PROGRESS INDICATOR
  =================================================== */
  const $progressBar = $('#scroll-progress');
  if ($progressBar.length) {
    $(window).on('scroll', function () {
      const scrollTop = $(window).scrollTop();
      const docHeight = $(document).height() - $(window).height();
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      $progressBar.css('width', pct + '%');
    });
  }

  /* ===================================================
     SMOOTH HOVER EFFECTS — Skill tags
  =================================================== */
  $(document).on('mouseenter', '.skill-tag', function () {
    $(this).siblings().css('opacity', '0.6');
  }).on('mouseleave', '.skill-tag', function () {
    $(this).siblings().css('opacity', '1');
  });

  /* ===================================================
     ANIMATE ELEMENTS in view on page load
  =================================================== */
  function checkVisible() {
    $('.skill-progress, .skill-fill').each(function () {
      const rect = this.getBoundingClientRect();
      if (rect.top < window.innerHeight && !$(this).hasClass('animated')) {
        $(this).addClass('animated');
        const w = $(this).data('width');
        if (w) $(this).css('width', w + '%');
      }
    });
  }
  $(window).on('scroll', checkVisible);
  setTimeout(checkVisible, 800);

  /* ===================================================
     SUBTLE 3D CARD MICRO-TILT (Desktop, Reduced-Motion Safe)
  =================================================== */
  if (window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) {
    const tiltSelector = '.project-card, .service-card, .skill-category-card, .blog-card, .achievement-card, .cert-card, .lang-card, .ref-card, .process-step, .spec-box, .about-mini-card, .soft-skill-card, .interest-card';
    document.querySelectorAll(tiltSelector).forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        const rotateX = (-y * 4.5).toFixed(2);
        const rotateY = (x * 4.5).toFixed(2);
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
      });
      card.addEventListener('mouseleave', function () {
        card.style.transform = '';
      });
    });
  }

});
}

/* ===================================================
   CSS Animation for Toast
=================================================== */
const toastStyle = document.createElement('style');
toastStyle.textContent = `
  @keyframes fadeSlideUp {
    from { opacity:0; transform:translateX(-50%) translateY(20px); }
    to   { opacity:1; transform:translateX(-50%) translateY(0); }
  }
`;
document.head.appendChild(toastStyle);

/* ===================================================
   MOBILE APP BOTTOM DOCK & OUTSIDE-TAP MENU DISMISS
=================================================== */
(function initMobileAppExperience() {
  function setup() {
    if (!document.body || document.querySelector('.mobile-app-dock')) return;

    const path = window.location.pathname;
    const currentPage = path.split('/').pop() || 'index.html';

    const tabs = [
      { href: 'index.html',    icon: 'fa-house',       label: 'Home',     match: ['index.html', ''] },
      { href: 'about.html',    icon: 'fa-user',        label: 'About',    match: ['about.html'] },
      { href: 'projects.html', icon: 'fa-layer-group', label: 'Projects', match: ['projects.html', 'project-details.html'] },
      { href: 'skills.html',   icon: 'fa-code',        label: 'Skills',   match: ['skills.html'] },
      { href: 'contact.html',  icon: 'fa-paper-plane', label: 'Contact',  match: ['contact.html'] }
    ];

    const dock = document.createElement('nav');
    dock.className = 'mobile-app-dock';
    dock.setAttribute('aria-label', 'Mobile Quick Navigation');

    tabs.forEach(function (tab) {
      const a = document.createElement('a');
      a.className = 'mobile-dock-item';
      a.href = tab.href;

      if (tab.match.indexOf(currentPage) !== -1) {
        a.classList.add('active');
        a.setAttribute('aria-current', 'page');
      }

      const ic = document.createElement('i');
      ic.className = 'fas ' + tab.icon;
      ic.setAttribute('aria-hidden', 'true');

      const lbl = document.createElement('span');
      lbl.textContent = tab.label;

      a.appendChild(ic);
      a.appendChild(lbl);
      dock.appendChild(a);
    });

    document.body.appendChild(dock);

    // Close mobile navbar sheet when tapping outside the navbar
    document.addEventListener('click', function (e) {
      const nav = document.getElementById('mainNav');
      const menu = document.getElementById('navMenu');
      if (!nav || !menu || !menu.classList.contains('show')) return;
      if (!nav.contains(e.target) && typeof bootstrap !== 'undefined') {
        const bs = bootstrap.Collapse.getInstance(menu);
        if (bs) bs.hide();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setup, { once: true });
  } else {
    setup();
  }
})();
