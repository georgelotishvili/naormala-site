const COPY_TEXT = {
  en: { btn_copy: 'Copy', btn_copied: 'Copied', btn_copy_fail: 'Select email' },
  ka: { btn_copy: 'კოპირება', btn_copied: 'დაკოპირდა', btn_copy_fail: 'მონიშნეთ ელფოსტა' },
};

const currentLang = document.documentElement.lang === 'ka' ? 'ka' : 'en';
let copyTimer = null;

// Support local file:// directory preview and record chosen language safely
document.querySelectorAll('a.lang-btn, a.footer-lang').forEach((link) => {
  if (window.location.protocol === 'file:') {
    link.href = new URL('index.html', link.href).href;
  }
  link.addEventListener('click', () => {
    const lang = link.getAttribute('data-lang') || link.getAttribute('hreflang');
    if (!lang) return;
    try {
      localStorage.setItem('naormala_lang', lang);
    } catch (_) {}
  });
});

// Redirect legacy ?lang=ka / ?lang=en links to the dedicated static localized HTML
let requestedLang = null;
try {
  requestedLang = new URLSearchParams(window.location.search).get('lang');
} catch (_) {}

if ((requestedLang === 'ka' || requestedLang === 'en') && requestedLang !== currentLang) {
  const languageLink = document.querySelector(`a.lang-btn[data-lang="${requestedLang}"]`);
  if (languageLink) {
    const target = new URL(languageLink.href);
    target.search = window.location.search;
    target.searchParams.delete('lang');
    target.hash = window.location.hash;
    window.location.replace(target.href);
  }
}

// Copy email with execCommand + selection fallback
const copyBtn = document.getElementById('copy-email');
const copyStatus = document.getElementById('copy-status');
const emailLink = document.getElementById('email-link');

function showCopyFeedback(key) {
  if (!copyBtn) return;
  const labels = COPY_TEXT[currentLang] || COPY_TEXT.en;
  const text = labels[key] || COPY_TEXT.en[key];
  copyBtn.textContent = text;
  if (copyStatus) copyStatus.textContent = text;
  clearTimeout(copyTimer);
  copyTimer = setTimeout(() => {
    copyBtn.textContent = labels.btn_copy;
    if (copyStatus) copyStatus.textContent = '';
  }, 2000);
}

if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    const value = 'support@naormala.com';
    let ok = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(value);
        ok = true;
      }
    } catch (_) {}

    if (!ok) {
      try {
        const ta = document.createElement('textarea');
        ta.value = value;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch (_) {}
    }

    if (ok) {
      showCopyFeedback('btn_copied');
    } else {
      if (emailLink && window.getSelection) {
        const range = document.createRange();
        range.selectNodeContents(emailLink);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      }
      showCopyFeedback('btn_copy_fail');
    }
  });
}

// Header scroll state
const header = document.getElementById('site-header');
if (header) {
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 12);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// Active nav link on scroll
const navLinks = Array.from(document.querySelectorAll('.nav a[href^="#"]'));
const trackedSections = navLinks
  .map((a) => document.querySelector(a.getAttribute('href')))
  .filter(Boolean);

if ('IntersectionObserver' in window && trackedSections.length) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = '#' + entry.target.id;
          navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === id));
        }
      });
    },
    { rootMargin: '-38% 0px -52% 0px', threshold: 0 }
  );
  trackedSections.forEach((sec) => navObserver.observe(sec));
  window.addEventListener(
    'scroll',
    () => {
      if (window.scrollY < 160) navLinks.forEach((a) => a.classList.remove('active'));
    },
    { passive: true }
  );
}

// Mobile menu drawer (Escape + desktop resize cleanup)
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
if (menuToggle && mobileMenu) {
  const closeMenu = (restoreFocus) => {
    menuToggle.setAttribute('aria-expanded', 'false');
    mobileMenu.hidden = true;
    if (restoreFocus) menuToggle.focus();
  };
  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!open));
    mobileMenu.hidden = open;
  });
  mobileMenu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => closeMenu(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !mobileMenu.hidden) closeMenu(true);
  });
  const desktopMq = window.matchMedia('(min-width: 1025px)');
  const onDesktopChange = (e) => {
    if (e.matches && !mobileMenu.hidden) closeMenu(false);
  };
  if (desktopMq.addEventListener) desktopMq.addEventListener('change', onDesktopChange);
  else if (desktopMq.addListener) desktopMq.addListener(onDesktopChange);
}

// Lightbox for app screenshots (with focus trap & background inert)
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.getElementById('lightbox-close');
const zoomButton = document.getElementById('lightbox-zoom');
const canvas = document.getElementById('lightbox-canvas');
const bgRegions = Array.from(document.querySelectorAll('header, main, footer'));
let lastZoomTrigger = null;

if (lightbox && lightboxImg && lightboxClose && zoomButton && canvas) {
  const setBackgroundInert = (state) => {
    document.body.classList.toggle('lightbox-open', state);
    bgRegions.forEach((el) => {
      try {
        el.inert = state;
      } catch (_) {}
      if (state) el.setAttribute('aria-hidden', 'true');
      else el.removeAttribute('aria-hidden');
    });
  };

  const closeLightbox = () => {
    if (lightbox.hidden) return;
    lightbox.hidden = true;
    lightboxImg.removeAttribute('src');
    setBackgroundInert(false);
    if (lastZoomTrigger) lastZoomTrigger.focus();
    lastZoomTrigger = null;
  };

  // On phones the full page is too small to read. Start on the same
  // detail shown in the preview, with an option to fit the whole screenshot.
  const setZoom = (enlarged) => {
    canvas.classList.toggle('is-zoomed', enlarged);
    const labels = currentLang === 'ka'
      ? ['გადიდება', 'ეკრანზე მორგება']
      : ['Zoom in', 'Fit to screen'];
    zoomButton.textContent = labels[enlarged ? 1 : 0];
    if (enlarged) {
      const focusX = Number(lastZoomTrigger.dataset.focusX);
      const focusY = Number(lastZoomTrigger.dataset.focusY);
      // Keep the left edge of the policy dialog in view on narrow phones.
      const leftEdge = Number(lastZoomTrigger.dataset.leftEdge ?? 1);
      const centered = lightboxImg.clientWidth * focusX - canvas.clientWidth / 2;
      canvas.scrollLeft = lightboxImg.offsetLeft + Math.min(centered, lightboxImg.clientWidth * leftEdge);
      canvas.scrollTop = lightboxImg.offsetTop + lightboxImg.clientHeight * focusY - canvas.clientHeight / 2;
    }
  };

  document.querySelectorAll('.zoom-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const preview = btn.querySelector('img');
      if (!preview || !btn.dataset.zoomSrc) return;
      lastZoomTrigger = btn;
      // Use the declared dimensions to position the image before it decodes.
      lightboxImg.width = Number(preview.getAttribute('width'));
      lightboxImg.height = Number(preview.getAttribute('height'));
      lightboxImg.style.setProperty('--image-width', lightboxImg.width + 'px');
      lightboxImg.src = btn.dataset.zoomSrc;
      lightboxImg.alt = btn.dataset.zoomAlt || '';
      lightbox.hidden = false;
      setBackgroundInert(true);
      setZoom(canvas.clientWidth < 1160 || canvas.clientHeight < 490);
      lightboxClose.focus({ preventScroll: true });
    });
  });

  zoomButton.addEventListener('click', () => setZoom(!canvas.classList.contains('is-zoomed')));
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target === canvas) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') {
      closeLightbox();
    } else if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
      e.preventDefault();
      const horizontal = e.key === 'ArrowLeft' || e.key === 'ArrowRight';
      const step = e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -100 : 100;
      canvas.scrollBy(horizontal ? step : 0, horizontal ? 0 : step);
    } else if (e.key === 'Tab') {
      e.preventDefault();
      (document.activeElement === lightboxClose ? zoomButton : lightboxClose).focus();
    }
  });
}

// Subtle cursor border spotlight on light bento/showcase cards
if (window.matchMedia('(pointer: fine)').matches) {
  document.querySelectorAll('.spotlight').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });
}

// Scroll reveal (progressive enhancement: content stays visible if script.js fails)
const reveals = document.querySelectorAll('.reveal:not(.is-visible)');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const vh = window.innerHeight || 900;
  reveals.forEach((el) => {
    if (el.getBoundingClientRect().top < vh * 0.96) {
      el.classList.add('is-visible');
    }
  });
  document.documentElement.classList.add('js-ready');
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
  );
  document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => io.observe(el));
}
