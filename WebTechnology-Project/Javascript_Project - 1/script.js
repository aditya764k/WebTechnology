/* ============================================
   City Inn – Main JavaScript
   All interactions, animations & functionality
   ============================================ */

'use strict';

/* ---- Helpers ---- */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const on = (el, ev, fn, opts) => el && el.addEventListener(ev, fn, opts);

/* ============================================================
   1. PRELOADER
   ============================================================ */
function initPreloader() {
  const preloader = $('#preloader');
  if (!preloader) return;
  window.addEventListener('load', () => {
    setTimeout(() => preloader.classList.add('hidden'), 600);
  });
}

/* ============================================================
   2. NAVBAR – scroll effect + active section highlighting
   ============================================================ */
function initNavbar() {
  const navbar  = $('#navbar');
  const navLinks = $$('.nav-link');
  const toggle  = $('#mobile-toggle');
  const navMenu = $('#nav-links');
  if (!navbar) return;

  /* Scroll effect */
  const handleScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    updateActiveLink();
    toggleBackToTop();
  };
  window.addEventListener('scroll', handleScroll, { passive: true });

  /* Mobile toggle */
  on(toggle, 'click', () => {
    toggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
  });

  /* Close menu on link click */
  navLinks.forEach(link => {
    on(link, 'click', () => {
      toggle.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  /* Close menu on outside click */
  on(document, 'click', (e) => {
    if (navMenu.classList.contains('active') &&
        !navMenu.contains(e.target) &&
        !toggle.contains(e.target)) {
      toggle.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
}

/* Active nav link based on scroll position */
function updateActiveLink() {
  const sections = $$('section[id]');
  const navLinks = $$('.nav-link');
  const scrollY  = window.scrollY + 120;

  let current = '';
  sections.forEach(sec => {
    if (sec.offsetTop <= scrollY) current = sec.id;
  });

  navLinks.forEach(link => {
    link.classList.toggle('active', link.dataset.section === current);
  });
}

/* ============================================================
   3. BACK TO TOP
   ============================================================ */
function toggleBackToTop() {
  const btn = $('#back-to-top');
  if (!btn) return;
  btn.classList.toggle('visible', window.scrollY > 400);
}

function initBackToTop() {
  const btn = $('#back-to-top');
  on(btn, 'click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ============================================================
   4. SCROLL REVEAL – Intersection Observer
   ============================================================ */
function initScrollReveal() {
  const revealEls = $$('.reveal, .reveal-left, .reveal-right');
  if (!revealEls.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // stagger children if they share same parent  
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => entry.target.classList.add('revealed'), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach((el, i) => {
    // Add stagger to sibling cards  
    el.dataset.delay = (i % 4) * 80;
    observer.observe(el);
  });
}

/* Auto-add reveal classes to key elements if not set in HTML */
function addRevealClasses() {
  const selectors = [
    { sel: '.about-card',     cls: 'reveal' },
    { sel: '.menu-card',      cls: 'reveal' },
    { sel: '.review-card',    cls: 'reveal' },
    { sel: '.contact-card',   cls: 'reveal' },
    { sel: '.section-header', cls: 'reveal' },
    { sel: '.stats-bar',      cls: 'reveal' },
    { sel: '.review-summary', cls: 'reveal' },
    { sel: '.review-highlight',cls:'reveal' },
    { sel: '.times-container',cls: 'reveal' },
    { sel: '.contact-map',    cls: 'reveal-right' },
    { sel: '.contact-info-cards', cls: 'reveal-left' },
  ];
  selectors.forEach(({ sel, cls }) => {
    $$(sel).forEach(el => {
      if (!el.classList.contains('reveal') &&
          !el.classList.contains('reveal-left') &&
          !el.classList.contains('reveal-right')) {
        el.classList.add(cls);
      }
    });
  });
}

/* ============================================================
   5. COUNTER ANIMATION – Stats bar numbers
   ============================================================ */
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1800;
  const step     = 16;
  const steps    = Math.ceil(duration / step);
  let count      = 0;
  const suffix   = target === 4 ? ' ★' : target > 100 ? '+' : target === 15 ? '+' : '+';

  const timer = setInterval(() => {
    count += Math.ceil(target / steps);
    if (count >= target) {
      count = target;
      clearInterval(timer);
    }
    el.textContent = count.toLocaleString('en-IN') + suffix;
  }, step);
}

function initCounters() {
  const counters  = $$('.stat-number[data-target]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

/* ============================================================
   6. MENU FILTER
   ============================================================ */
function initMenuFilter() {
  const filterBtns = $$('.filter-btn');
  const menuCards  = $$('.menu-card');
  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    on(btn, 'click', () => {
      // Update active filter
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      menuCards.forEach((card, i) => {
        const cats = card.dataset.category || '';
        const show = filter === 'all' || cats.includes(filter);

        if (show) {
          card.classList.remove('hidden');
          card.style.animationDelay = `${i * 60}ms`;
          // Re-trigger fade-in
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          requestAnimationFrame(() => {
            setTimeout(() => {
              card.style.transition = 'opacity .4s ease, transform .4s ease';
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            }, i * 60);
          });
        } else {
          card.classList.add('hidden');
          card.style.opacity = '';
          card.style.transform = '';
          card.style.transition = '';
        }
      });
    });
  });
}

/* ============================================================
   7. POPULAR TIMES CHART
   ============================================================ */
const timesData = {
  mon: [10, 20, 55, 30, 40, 80, 70, 40, 30],
  tue: [15, 25, 60, 35, 45, 75, 65, 38, 20],
  wed: [12, 22, 50, 28, 38, 70, 60, 35, 18],
  thu: [18, 30, 65, 40, 50, 85, 75, 50, 25],
  fri: [20, 35, 70, 45, 65, 95, 88, 60, 30],
  sat: [25, 45, 80, 60, 75, 90, 95, 70, 40],
  sun: [30, 50, 85, 65, 70, 85, 80, 55, 35],
};

const timeLabels = [
  '6 AM','8 AM','10 AM','12 PM','2 PM','4 PM','6 PM','8 PM','10 PM'
];

const liveMessages = {
  mon: 'Live: Usually not too busy',
  tue: 'Live: As busy as usual',
  wed: 'Live: A little busy',
  thu: 'Live: Usually a little busy',
  fri: 'Live: Less busy than usual',
  sat: 'Live: As busy as usual',
  sun: 'Live: Usually busy',
};

function getBarColor(value) {
  if (value >= 80) return 'linear-gradient(180deg,#f97316,#ea580c)';   // very busy – orange
  if (value >= 60) return 'linear-gradient(180deg,#fbbf24,#f59e0b)';   // busy – amber
  if (value >= 35) return 'linear-gradient(180deg,#fde68a,#fcd34d)';   // moderate – yellow
  return 'linear-gradient(180deg,#d6d3d1,#a8a29e)';                    // quiet – grey
}

function renderChart(day) {
  const chart    = $('#times-chart');
  const liveEl   = $('#times-live');
  if (!chart) return;

  const data = timesData[day] || timesData.fri;
  chart.innerHTML = '';

  data.forEach((val, i) => {
    const bar = document.createElement('div');
    bar.className = 'chart-bar';
    bar.style.cssText = `height:${val}%;background:${getBarColor(val)};`;

    const tip = document.createElement('span');
    tip.className = 'bar-tooltip';
    tip.textContent = val >= 80 ? 'Very Busy' : val >= 60 ? 'Busy' : val >= 35 ? 'Moderate' : 'Not Busy';

    bar.appendChild(tip);
    bar.setAttribute('title', `${timeLabels[i]}: ${tip.textContent}`);
    chart.appendChild(bar);
  });

  // Animate bars in
  $$('.chart-bar').forEach((bar, i) => {
    bar.style.transform   = 'scaleY(0)';
    bar.style.transformOrigin = 'bottom';
    bar.style.transition  = `transform .4s cubic-bezier(0.34,1.56,0.64,1) ${i * 40}ms`;
    requestAnimationFrame(() => {
      setTimeout(() => bar.style.transform = 'scaleY(1)', 20);
    });
  });

  // Live message
  if (liveEl) {
    const span = liveEl.querySelector('span');
    if (span) span.textContent = liveMessages[day] || liveMessages.fri;
  }
}

function initPopularTimes() {
  const dayBtns = $$('.day-btn');
  if (!dayBtns.length) return;

  // Initial render
  const active = $('.day-btn.active');
  renderChart(active ? active.dataset.day : 'fri');

  dayBtns.forEach(btn => {
    on(btn, 'click', () => {
      dayBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderChart(btn.dataset.day);
    });
  });
}

/* ============================================================
   8. REVIEW BAR ANIMATION
   ============================================================ */
function initReviewBars() {
  const bars = $$('.bar-fill');
  if (!bars.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Width is set via inline style in HTML; just trigger transition
        const target = entry.target;
        const w = target.style.width;
        target.style.width = '0';
        requestAnimationFrame(() => {
          setTimeout(() => target.style.width = w, 100);
        });
        observer.unobserve(target);
      }
    });
  }, { threshold: 0.5 });

  bars.forEach(b => observer.observe(b));
}

/* ============================================================
   9. REVIEW ACTIONS – Like & Share buttons
   ============================================================ */
function initReviewActions() {
  $$('.review-action-btn').forEach(btn => {
    on(btn, 'click', () => {
      const isLike = btn.id && btn.id.startsWith('like');
      if (isLike) {
        const icon = btn.querySelector('i');
        if (icon.classList.contains('far')) {
          icon.classList.replace('far', 'fas');
          btn.style.color = '#d97706';
          showToast('Marked as helpful!');
        } else {
          icon.classList.replace('fas', 'far');
          btn.style.color = '';
        }
      } else {
        // Share
        if (navigator.share) {
          navigator.share({
            title: 'City Inn – Review',
            url: window.location.href,
          }).catch(() => {});
        } else {
          showToast('Link copied to clipboard!');
          navigator.clipboard.writeText(window.location.href).catch(() => {});
        }
      }
    });
  });
}

/* ============================================================
   10. TOAST NOTIFICATION
   ============================================================ */
let toastEl = null;
let toastTimer = null;

function createToast() {
  if (toastEl) return;
  toastEl = document.createElement('div');
  toastEl.className = 'toast';
  toastEl.innerHTML = '<i class="fas fa-check-circle"></i><span></span>';
  document.body.appendChild(toastEl);
}

function showToast(message, duration = 3000) {
  createToast();
  toastEl.querySelector('span').textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), duration);
}

/* ============================================================
   11. SMOOTH SCROLL for all anchor links
   ============================================================ */
function initSmoothScroll() {
  $$('a[href^="#"]').forEach(link => {
    on(link, 'click', (e) => {
      const target = $(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top    = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

/* ============================================================
   12. MENU CARD HOVER RIPPLE
   ============================================================ */
function initMenuRipple() {
  $$('.menu-card').forEach(card => {
    on(card, 'mousemove', (e) => {
      const rect  = card.getBoundingClientRect();
      const x     = ((e.clientX - rect.left) / rect.width  * 100).toFixed(1);
      const y     = ((e.clientY - rect.top)  / rect.height * 100).toFixed(1);
      card.style.background = `radial-gradient(circle at ${x}% ${y}%, #fffbeb 0%, #ffffff 65%)`;
    });
    on(card, 'mouseleave', () => {
      card.style.background = '';
    });
  });
}

/* ============================================================
   13. REVIEW TAG FILTER (cosmetic highlight)
   ============================================================ */
function initReviewTags() {
  const tags = $$('.review-tag');
  tags.forEach(tag => {
    on(tag, 'click', () => {
      tags.forEach(t => t.style.background = '');
      tag.style.background = 'var(--primary-100)';
      showToast(`Showing reviews about "${tag.textContent.split(' ')[0]}"`);
    });
  });
}

/* ============================================================
   14. MOBILE NAV LINK ANIMATIONS (stagger)
   ============================================================ */
function initMobileMenuStagger() {
  const toggle  = $('#mobile-toggle');
  const navMenu = $('#nav-links');
  const links   = $$('.nav-link', navMenu);

  on(toggle, 'click', () => {
    const isOpen = navMenu.classList.contains('active');
    links.forEach((link, i) => {
      link.style.transition = isOpen
        ? `opacity .3s ease ${i * 60}ms, transform .3s ease ${i * 60}ms`
        : '';
      link.style.opacity = isOpen ? '0' : '';
      link.style.transform = isOpen ? 'translateY(-10px)' : '';
      if (isOpen) {
        setTimeout(() => {
          link.style.opacity = '1';
          link.style.transform = 'translateY(0)';
        }, 50 + i * 60);
      }
    });
  });
}

/* ============================================================
   15. HERO PARALLAX on scroll
   ============================================================ */
function initHeroParallax() {
  const heroBg = $('.hero-bg-img');
  if (!heroBg) return;
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    if (scrolled < window.innerHeight) {
      heroBg.style.transform = `scale(1.05) translateY(${scrolled * 0.18}px)`;
    }
  }, { passive: true });
}

/* ============================================================
   16. CONTACT CARD – click to call / directions
   ============================================================ */
function initContactCards() {
  const phoneCard = $('#contact-phone');
  if (phoneCard) {
    on(phoneCard, 'click', () => {
      window.location.href = 'tel:02302420878';
    });
    phoneCard.style.cursor = 'pointer';
  }
  const addrCard = $('#contact-address');
  if (addrCard) {
    on(addrCard, 'click', () => {
      window.open('https://maps.google.com/?q=City+Inn+Station+Road+Ichalkaranji+Maharashtra', '_blank', 'noopener');
    });
    addrCard.style.cursor = 'pointer';
  }
}

/* ============================================================
   17. NAVBAR CTA – Call pulse animation
   ============================================================ */
function initCallPulse() {
  const navCta = $('.nav-cta');
  if (!navCta) return;
  setInterval(() => {
    navCta.style.transform = 'translateY(-3px) scale(1.04)';
    setTimeout(() => navCta.style.transform = '', 200);
  }, 4000);
}

/* ============================================================
   18. CURRENT DAY HIGHLIGHT in Popular Times
   ============================================================ */
function highlightCurrentDay() {
  const days = ['sun','mon','tue','wed','thu','fri','sat'];
  const today = days[new Date().getDay()];
  const btn = $(`.day-btn[data-day="${today}"]`);
  if (btn) {
    $$('.day-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderChart(today);
  }
}

/* ============================================================
   19. DYNAMIC YEAR in footer
   ============================================================ */
function setYear() {
  $$('.footer-bottom p').forEach(p => {
    p.innerHTML = p.innerHTML.replace(/\d{4}/, new Date().getFullYear());
  });
}

/* ============================================================
   20. PHOTO GALLERY – Lightbox (images section click-to-zoom)
   ============================================================ */
function initLightbox() {
  const imgs = $$('.menu-card-image img');
  if (!imgs.length) return;

  // Create lightbox
  const lb = document.createElement('div');
  lb.id    = 'lightbox';
  lb.style.cssText = [
    'position:fixed','inset:0','z-index:9999',
    'background:rgba(0,0,0,.92)','display:none',
    'align-items:center','justify-content:center',
    'cursor:zoom-out','backdrop-filter:blur(8px)',
  ].join(';');

  const lbImg = document.createElement('img');
  lbImg.style.cssText = 'max-width:88vw;max-height:88vh;border-radius:16px;object-fit:contain;box-shadow:0 32px 80px rgba(0,0,0,.5);';
  lb.appendChild(lbImg);

  const lbClose = document.createElement('button');
  lbClose.textContent = '×';
  lbClose.setAttribute('aria-label', 'Close');
  lbClose.style.cssText = 'position:absolute;top:20px;right:28px;font-size:2.5rem;color:white;background:none;border:none;cursor:pointer;line-height:1;opacity:.7;';
  lb.appendChild(lbClose);

  document.body.appendChild(lb);

  const openLb = (src, alt) => {
    lbImg.src = src;
    lbImg.alt = alt || '';
    lb.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    setTimeout(() => lb.style.opacity = '1', 10);
  };
  const closeLb = () => {
    lb.style.display = 'none';
    document.body.style.overflow = '';
  };

  imgs.forEach(img => {
    img.style.cursor = 'zoom-in';
    on(img, 'click', () => openLb(img.src, img.alt));
  });
  on(lb, 'click', closeLb);
  on(lbClose, 'click', (e) => { e.stopPropagation(); closeLb(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLb();
  });
}

/* ============================================================
   INITIALISE ALL
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initNavbar();
  initBackToTop();
  addRevealClasses();
  initScrollReveal();
  initCounters();
  initMenuFilter();
  initPopularTimes();
  initReviewBars();
  initReviewActions();
  initSmoothScroll();
  initMenuRipple();
  initReviewTags();
  initMobileMenuStagger();
  initHeroParallax();
  initContactCards();
  initCallPulse();
  highlightCurrentDay();
  setYear();
  initLightbox();

  // Initial active link
  updateActiveLink();
});
