/* ===================================================
   JANE CHAPPELL — AUTHOR WEBSITE
   Main JavaScript
   =================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileNav();
  initCookieBanner();
  initScrollAnimations();
  initBackToTop();
  initForms();
});

/* --- Header scroll effect --- */
function initHeader() {
  const header = document.querySelector('.header');
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle('header--scrolled', window.scrollY > 50);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* --- Mobile Navigation --- */
function initMobileNav() {
  const hamburger = document.querySelector('.hamburger');
  const nav = document.querySelector('.nav');
  const overlay = document.querySelector('.nav-overlay');
  if (!hamburger || !nav) return;

  const toggle = () => {
    hamburger.classList.toggle('active');
    nav.classList.toggle('open');
    overlay?.classList.toggle('active');
    document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
  };

  hamburger.addEventListener('click', toggle);
  overlay?.addEventListener('click', toggle);

  // Close on nav link click
  nav.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      if (nav.classList.contains('open')) toggle();
    });
  });
}

/* --- Cookie Consent Banner --- */
function initCookieBanner() {
  const banner = document.querySelector('.cookie-banner');
  const modal = document.querySelector('.cookie-modal');
  if (!banner) return;

  // Check if consent already given
  const consent = localStorage.getItem('cookie-consent');
  if (!consent) {
    setTimeout(() => banner.classList.add('visible'), 1000);
  }

  // Accept all
  banner.querySelector('[data-cookie-accept]')?.addEventListener('click', () => {
    setCookieConsent({ necessary: true, analytics: true, marketing: true });
    banner.classList.remove('visible');
  });

  // Reject all
  banner.querySelector('[data-cookie-reject]')?.addEventListener('click', () => {
    setCookieConsent({ necessary: true, analytics: false, marketing: false });
    banner.classList.remove('visible');
  });

  // Manage preferences
  banner.querySelector('[data-cookie-manage]')?.addEventListener('click', () => {
    modal?.classList.add('visible');
  });

  // Modal save
  modal?.querySelector('[data-cookie-save]')?.addEventListener('click', () => {
    const analytics = modal.querySelector('#cookie-analytics')?.checked || false;
    const marketing = modal.querySelector('#cookie-marketing')?.checked || false;
    setCookieConsent({ necessary: true, analytics, marketing });
    modal.classList.remove('visible');
    banner.classList.remove('visible');
  });

  // Modal close
  modal?.querySelector('[data-cookie-close]')?.addEventListener('click', () => {
    modal.classList.remove('visible');
  });

  // Also close modal when clicking backdrop
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('visible');
  });
}

function setCookieConsent(preferences) {
  const consent = {
    ...preferences,
    timestamp: new Date().toISOString()
  };
  localStorage.setItem('cookie-consent', JSON.stringify(consent));
}

function getCookieConsent() {
  const consent = localStorage.getItem('cookie-consent');
  return consent ? JSON.parse(consent) : null;
}

/* --- Scroll Animations --- */
function initScrollAnimations() {
  const elements = document.querySelectorAll('.animate-on-scroll');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
  );

  elements.forEach(el => observer.observe(el));
}

/* --- Back to Top Button --- */
function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* --- Form Validation & Submission --- */
function initForms() {
  document.querySelectorAll('[data-form]').forEach(form => {
    form.addEventListener('submit', handleFormSubmit);
  });
}

function handleFormSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const formType = form.dataset.form;

  // Clear previous errors
  form.querySelectorAll('.form-error').forEach(el => el.remove());
  let isValid = true;

  // Validate required fields
  form.querySelectorAll('[required]').forEach(field => {
    if (field.type === 'checkbox' && !field.checked) {
      showFieldError(field, 'This field is required');
      isValid = false;
    } else if (field.type === 'email' && !isValidEmail(field.value)) {
      showFieldError(field, 'Please enter a valid email address');
      isValid = false;
    } else if (field.type !== 'checkbox' && field.value.trim().length < (field.minLength || 1)) {
      const minLen = field.minLength || 1;
      showFieldError(field, `Please enter at least ${minLen} characters`);
      isValid = false;
    }
  });

  if (!isValid) return;

  // Simulate form submission (replace with actual endpoint)
  const submitBtn = form.querySelector('[type="submit"]');
  const originalText = submitBtn.textContent;
  submitBtn.textContent = 'Sending...';
  submitBtn.disabled = true;

  setTimeout(() => {
    // Show success message
    const msg = document.createElement('div');
    msg.className = 'form-success';
    msg.textContent = getSuccessMessage(formType);
    form.reset();
    form.parentNode.insertBefore(msg, form);
    form.style.display = 'none';

    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
  }, 1200);
}

function showFieldError(field, message) {
  const error = document.createElement('div');
  error.className = 'form-error';
  error.textContent = message;

  if (field.type === 'checkbox') {
    field.closest('.form-checkbox')?.appendChild(error);
  } else {
    field.parentNode.appendChild(error);
  }
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function getSuccessMessage(formType) {
  const messages = {
    contact: 'Thank you for your message! Jane will get back to you soon.',
    event: 'Thank you for your event enquiry! Jane will review and respond shortly.',
    newsletter: 'Thank you for subscribing! Please check your email to confirm your subscription.'
  };
  return messages[formType] || 'Thank you! Your submission has been received.';
}

/* --- Set active nav link based on current page --- */
(function setActiveNav() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === 'index.html' && href === 'index.html')) {
      link.classList.add('nav__link--active');
    }
  });
})();
