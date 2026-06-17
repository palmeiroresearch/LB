/* ══════════════════════════════════════════════
   LOTUS & BAMBOO — main.js
   Scroll animations · Counter · Slider · Form
══════════════════════════════════════════════ */

'use strict';

/* ─── NAVBAR ─── */
const navbar   = document.getElementById('navbar');
const toggle   = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  updateScrollProgress();
}, { passive: true });

/* iOS-compatible scroll lock: fixes the "menu lost after scroll" bug.
   overflow:hidden on body doesn't prevent scroll in iOS Safari, but
   position:fixed + top:-scrollY does. */
let _menuScrollY = 0;

function openMenu() {
  _menuScrollY = window.scrollY;
  toggle.classList.add('open');
  navLinks.classList.add('open');
  /* backdrop-filter on the navbar turns it into the containing block for
     fixed-position children, which would shrink the overlay to the navbar.
     Neutralise it while the menu is open so the overlay fills the viewport. */
  navbar.classList.add('nav-open');
  toggle.setAttribute('aria-expanded', 'true');
  document.body.style.position   = 'fixed';
  document.body.style.top        = `-${_menuScrollY}px`;
  document.body.style.width      = '100%';
  document.body.style.overflowY  = 'scroll';
}

function closeMenu() {
  toggle.classList.remove('open');
  navLinks.classList.remove('open');
  navbar.classList.remove('nav-open');
  toggle.setAttribute('aria-expanded', 'false');
  document.body.style.position  = '';
  document.body.style.top       = '';
  document.body.style.width     = '';
  document.body.style.overflowY = '';
  window.scrollTo(0, _menuScrollY);
}

toggle.addEventListener('click', () => {
  navLinks.classList.contains('open') ? closeMenu() : openMenu();
});

navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', closeMenu);
});

/* ─── SCROLL PROGRESS BAR ─── */
function updateScrollProgress() {
  const el  = document.getElementById('scrollProgress');
  if (!el) return;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  el.style.width = `${(window.scrollY / max) * 100}%`;
}

/* ─── INTERSECTION OBSERVER (reveal animations) ─── */
const revealTargets = document.querySelectorAll(
  '.reveal-up, .reveal-left, .reveal-right, .reveal-fade'
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
);

revealTargets.forEach(el => revealObserver.observe(el));

/* ─── COUNTER ANIMATION ─── */
function animateCounter(el, target, duration = 1800) {
  const start = performance.now();
  const update = (now) => {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease     = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(ease * target).toLocaleString();
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el     = entry.target;
        const target = parseInt(el.dataset.target, 10);
        animateCounter(el, target);
        counterObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.5 }
);

document.querySelectorAll('.stat-num[data-target]').forEach(el => {
  counterObserver.observe(el);
});

/* ─── TESTIMONIAL SLIDER ─── */
const track    = document.getElementById('testimonialTrack');
const cards    = track ? track.querySelectorAll('.testimonial-card') : [];
const dotsWrap = document.getElementById('sliderDots');
const prevBtn  = document.getElementById('prevBtn');
const nextBtn  = document.getElementById('nextBtn');

let currentSlide = 0;
let autoSlide;

if (cards.length && dotsWrap) {
  cards.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(dot);
  });

  function goTo(index) {
    currentSlide = (index + cards.length) % cards.length;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    dotsWrap.querySelectorAll('.dot').forEach((d, i) => {
      d.classList.toggle('active', i === currentSlide);
    });
  }

  prevBtn?.addEventListener('click', () => { goTo(currentSlide - 1); resetAuto(); });
  nextBtn?.addEventListener('click', () => { goTo(currentSlide + 1); resetAuto(); });

  function startAuto() {
    autoSlide = setInterval(() => goTo(currentSlide + 1), 5000);
  }

  function resetAuto() {
    clearInterval(autoSlide);
    startAuto();
  }

  startAuto();

  /* Touch / swipe support */
  let touchStartX = 0;
  track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) { diff > 0 ? goTo(currentSlide + 1) : goTo(currentSlide - 1); resetAuto(); }
  });
}

/* ─── BOOKING FORM ─── */
const form = document.getElementById('bookingForm');

if (form) {
  /* Set min date to today */
  const dateInput = form.querySelector('#date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const btnText    = form.querySelector('.btn-text');
    const btnSuccess = form.querySelector('.btn-success');
    const submitBtn  = form.querySelector('[type="submit"]');

    submitBtn.disabled = true;
    submitBtn.style.opacity = '.7';

    /* Simulate async send */
    await new Promise(r => setTimeout(r, 1200));

    btnText.classList.add('hidden');
    btnSuccess.classList.remove('hidden');
    submitBtn.style.background = 'linear-gradient(135deg, #3d7a8a 0%, #2c6478 100%)';
    submitBtn.style.opacity    = '1';

    setTimeout(() => {
      btnText.classList.remove('hidden');
      btnSuccess.classList.add('hidden');
      submitBtn.style.background = '';
      submitBtn.disabled         = false;
      form.reset();
    }, 4000);
  });
}

/* ─── SMOOTH ACTIVE NAV LINK ─── */
const sections = document.querySelectorAll('section[id], div[id]');
const links    = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        links.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  },
  { threshold: 0.4 }
);

sections.forEach(s => sectionObserver.observe(s));

/* ─── PARALLAX LOTUS ─── */
const lotus = document.querySelector('.lotus-float');
if (lotus && window.matchMedia('(min-width: 1024px)').matches) {
  window.addEventListener('scroll', () => {
    const y = window.scrollY * 0.15;
    lotus.style.transform = `translateY(calc(-50% - ${y}px))`;
  }, { passive: true });
}

/* ─── SERVICE CARD MAGNETIC HOVER ─── */
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect   = card.getBoundingClientRect();
    const x      = e.clientX - rect.left - rect.width  / 2;
    const y      = e.clientY - rect.top  - rect.height / 2;
    const tiltX  = (y / rect.height) * 6;
    const tiltY  = -(x / rect.width)  * 6;
    card.style.transform = `translateY(-6px) perspective(600px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform .5s ease';
  });

  card.addEventListener('mouseenter', () => {
    card.style.transition = 'transform .1s ease';
  });
});

/* ─── FAQ ACCORDION ─── */
document.querySelectorAll('.faq-item').forEach(item => {
  const q = item.querySelector('.faq-q');
  const a = item.querySelector('.faq-a');
  q.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');
    /* close siblings for a clean single-open accordion */
    document.querySelectorAll('.faq-item.open').forEach(other => {
      if (other !== item) {
        other.classList.remove('open');
        other.querySelector('.faq-a').style.maxHeight = null;
      }
    });
    if (isOpen) {
      item.classList.remove('open');
      a.style.maxHeight = null;
    } else {
      item.classList.add('open');
      a.style.maxHeight = a.scrollHeight + 'px';
    }
  });
});

/* keep open answers correctly sized on resize / language switch */
window.addEventListener('resize', () => {
  document.querySelectorAll('.faq-item.open .faq-a').forEach(a => {
    a.style.maxHeight = a.scrollHeight + 'px';
  });
}, { passive: true });

/* ─── NEWSLETTER ─── */
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const txt     = newsletterForm.querySelector('.news-text');
    const success = newsletterForm.querySelector('.news-success');
    const input   = document.getElementById('newsEmail');
    txt.classList.add('hidden');
    success.classList.remove('hidden');
    input.value = '';
    input.disabled = true;
    setTimeout(() => {
      txt.classList.remove('hidden');
      success.classList.add('hidden');
      input.disabled = false;
    }, 3500);
  });
}

/* ─── BACK TO TOP ─── */
const toTop = document.getElementById('toTop');
if (toTop) {
  window.addEventListener('scroll', () => {
    toTop.classList.toggle('show', window.scrollY > 700);
  }, { passive: true });
  toTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ─── CURSOR GLOW (desktop only) ─── */
if (window.matchMedia('(pointer: fine)').matches) {
  const glow = document.createElement('div');
  glow.style.cssText = [
    'position:fixed', 'pointer-events:none', 'z-index:9998',
    'width:300px', 'height:300px', 'border-radius:50%',
    'background:radial-gradient(circle,rgba(74,124,89,.06) 0%,transparent 70%)',
    'transform:translate(-50%,-50%)',
    'transition:left .15s ease,top .15s ease',
    'left:-300px', 'top:-300px'
  ].join(';');
  document.body.appendChild(glow);

  window.addEventListener('mousemove', e => {
    glow.style.left = `${e.clientX}px`;
    glow.style.top  = `${e.clientY}px`;
  }, { passive: true });
}
