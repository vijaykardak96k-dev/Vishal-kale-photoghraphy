/* ============================================================
   Vishal Kale Photography — JavaScript
   ============================================================ */

'use strict';

/* ---- Sticky Nav ---- */
const header = document.getElementById('site-header');

function onScroll() {
  if (window.scrollY > 60) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---- Mobile Nav Toggle ---- */
const navToggle = document.getElementById('nav-toggle');
const navLinks  = document.getElementById('nav-links');

navToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  navToggle.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', open);
});

// Close nav when a link is clicked
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', false);
  });
});

/* ---- Smooth Scroll for anchors ---- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = header.offsetHeight + 16;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ---- Scroll Reveal ---- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

function initReveal() {
  const elements = document.querySelectorAll(
    '.about-grid, .service-card, .gallery-item, .testimonial-card, .contact-card, .contact-location, .section-header'
  );

  elements.forEach((el, i) => {
    el.classList.add('reveal');
    // Stagger children within a grid
    if (el.parentElement && el.parentElement.children.length > 1) {
      el.style.transitionDelay = (i % 3) * 0.1 + 's';
    }
    revealObserver.observe(el);
  });
}

initReveal();

/* ---- Portfolio Filter ---- */
const filterBtns   = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    galleryItems.forEach((item, idx) => {
      const cat = item.dataset.category;
      const show = filter === 'all' || cat === filter;

      if (show) {
        item.classList.remove('hidden');
        item.style.animationDelay = (idx % 3) * 0.07 + 's';
      } else {
        item.classList.add('hidden');
      }
    });
  });
});

/* ---- Lightbox ---- */
const lightbox     = document.getElementById('lightbox');
const lightboxImg  = document.getElementById('lightbox-img');
const lightboxCtr  = document.getElementById('lightbox-counter');
const btnClose     = document.getElementById('lightbox-close');
const btnPrev      = document.getElementById('lightbox-prev');
const btnNext      = document.getElementById('lightbox-next');

let currentIndex = 0;
let visibleItems = [];

function getVisibleItems() {
  return Array.from(galleryItems).filter(item => !item.classList.contains('hidden'));
}

function openLightbox(index) {
  visibleItems = getVisibleItems();
  currentIndex = index;
  updateLightboxImage();
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
}

function updateLightboxImage() {
  const item = visibleItems[currentIndex];
  if (!item) return;
  const img = item.querySelector('img');
  lightboxImg.src   = img.src;
  lightboxImg.alt   = img.alt;
  lightboxCtr.textContent = `${currentIndex + 1} / ${visibleItems.length}`;
}

function showPrev() {
  currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
  updateLightboxImage();
}

function showNext() {
  currentIndex = (currentIndex + 1) % visibleItems.length;
  updateLightboxImage();
}

galleryItems.forEach((item) => {
  item.addEventListener('click', () => {
    visibleItems = getVisibleItems();
    const visIdx = visibleItems.indexOf(item);
    if (visIdx !== -1) openLightbox(visIdx);
  });
});

btnClose.addEventListener('click', closeLightbox);
btnPrev.addEventListener('click', showPrev);
btnNext.addEventListener('click', showNext);

// Close on overlay click
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

// Keyboard nav
document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('active')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') showPrev();
  if (e.key === 'ArrowRight') showNext();
});

// Touch/swipe support for lightbox
let touchStartX = 0;

lightbox.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].clientX;
}, { passive: true });

lightbox.addEventListener('touchend', (e) => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 40) {
    if (dx < 0) showNext();
    else showPrev();
  }
}, { passive: true });

/* ---- Active nav link on scroll ---- */
const sections    = document.querySelectorAll('section[id]');
const navLinkList = document.querySelectorAll('.nav-link');

const activeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navLinkList.forEach(link => {
        link.classList.toggle('active-nav', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { threshold: 0.45 });

sections.forEach(sec => activeObserver.observe(sec));
