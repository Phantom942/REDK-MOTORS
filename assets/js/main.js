// RED-K MOTORS - Main JavaScript (allégé)

function throttle(fn, delay) {
  let last = 0;
  return function() {
    const now = Date.now();
    if (now - last >= delay) {
      last = now;
      fn.apply(this, arguments);
    }
  };
}

document.addEventListener('DOMContentLoaded', function() {
  const scrollProgress = document.querySelector('.scroll-progress__indicator');
  const backToTop = document.querySelector('.back-to-top');

  const onScroll = throttle(function() {
    const y = window.scrollY || document.documentElement.scrollTop;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgress && h > 0) scrollProgress.style.width = (y / h) * 100 + '%';
    if (backToTop) backToTop.classList.toggle('visible', y > 300);
  }, 16);

  window.addEventListener('scroll', onScroll, { passive: true });
  if (backToTop) backToTop.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Menu latéral (toutes tailles d'écran)
  const navToggle = document.querySelector('.main-nav__toggle');
  const navMenu = document.querySelector('#primary-menu');
  const navBackdrop = document.querySelector('#nav-backdrop');
  const navSubTriggers = document.querySelectorAll('.main-nav__trigger');
  const barSubTriggers = document.querySelectorAll('.main-nav__bar-trigger');
  var navScrollY = 0;
  var navPreviousFocus = null;
  var navFocusTrapHandler = null;

  function closeBarSubmenus() {
    document.querySelectorAll('.main-nav__bar-item--has-sub.is-open').forEach(function(item) {
      item.classList.remove('is-open');
      var trigger = item.querySelector('.main-nav__bar-trigger');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
    });
  }

  function closeNavSubmenus() {
    if (!navMenu) return;
    navMenu.querySelectorAll('.main-nav__item--has-sub.is-open').forEach(function(item) {
      item.classList.remove('is-open');
      var trigger = item.querySelector('.main-nav__trigger');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
    });
  }

  function openActiveNavSubmenus() {
    if (!navMenu) return;
    navMenu.querySelectorAll('.main-nav__item--has-sub.is-active').forEach(function(item) {
      item.classList.add('is-open');
      var trigger = item.querySelector('.main-nav__trigger');
      if (trigger) trigger.setAttribute('aria-expanded', 'true');
    });
  }

  function getNavFocusables() {
    if (!navMenu) return [];
    return Array.from(navMenu.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )).filter(function(el) {
      if (el.hasAttribute('hidden') || el.getAttribute('aria-hidden') === 'true') return false;
      return el.offsetWidth > 0 || el.offsetHeight > 0;
    });
  }

  function setNavMenuOpen(open) {
    if (!navToggle || !navMenu) return;
    var mainEl = document.getElementById('main');
    var isCurrentlyOpen = navMenu.classList.contains('is-open');

    if (open && !isCurrentlyOpen) {
      navScrollY = window.scrollY || document.documentElement.scrollTop;
      navPreviousFocus = document.activeElement;
      document.body.style.top = '-' + navScrollY + 'px';
      document.body.style.setProperty('--nav-scroll-lock', navScrollY + 'px');
    }

    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    navMenu.classList.toggle('is-open', open);
    document.body.classList.toggle('is-nav-open', open);

    if (navBackdrop) {
      navBackdrop.hidden = !open;
      navBackdrop.classList.toggle('is-visible', open);
      navBackdrop.setAttribute('aria-hidden', open ? 'false' : 'true');
    }

    var srLabel = navToggle.querySelector('.sr-only');
    if (srLabel) {
      srLabel.textContent = open ? 'Fermer le menu' : 'Ouvrir le menu';
    }

    if (mainEl) {
      if (open) mainEl.setAttribute('aria-hidden', 'true');
      else mainEl.removeAttribute('aria-hidden');
    }

    if (open) {
      closeBarSubmenus();
      openActiveNavSubmenus();
      var focusables = getNavFocusables();
      if (focusables.length) {
        window.requestAnimationFrame(function() {
          focusables[0].focus();
        });
      }
      if (!navFocusTrapHandler) {
        navFocusTrapHandler = function(e) {
          if (e.key !== 'Tab' || !navMenu.classList.contains('is-open')) return;
          var items = getNavFocusables();
          if (items.length < 2) return;
          var first = items[0];
          var last = items[items.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        };
        document.addEventListener('keydown', navFocusTrapHandler);
      }
    } else {
      closeNavSubmenus();
      if (navFocusTrapHandler) {
        document.removeEventListener('keydown', navFocusTrapHandler);
        navFocusTrapHandler = null;
      }
      if (isCurrentlyOpen) {
        document.body.style.top = '';
        document.body.style.removeProperty('--nav-scroll-lock');
        window.scrollTo(0, navScrollY);
      }
      if (navPreviousFocus && typeof navPreviousFocus.focus === 'function') {
        window.requestAnimationFrame(function() {
          navPreviousFocus.focus();
        });
      }
      navPreviousFocus = null;
    }
  }

  window.REDKMotorsNav = {
    setOpen: setNavMenuOpen,
    isOpen: function() {
      return !!(navMenu && navMenu.classList.contains('is-open'));
    }
  };

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function(e) {
      e.stopPropagation();
      var isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
      setNavMenuOpen(!isExpanded);

      if (!isExpanded) {
        window.setTimeout(function() {
          function closeMenu(e) {
            if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
              setNavMenuOpen(false);
              document.removeEventListener('click', closeMenu);
            }
          }
          document.addEventListener('click', closeMenu);
        }, 0);
      }
    });

    if (navBackdrop) {
      navBackdrop.addEventListener('click', function() {
        setNavMenuOpen(false);
      });
    }

    navMenu.querySelectorAll('a').forEach(function(link) {
      link.addEventListener('click', function() {
        setNavMenuOpen(false);
      });
    });

    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        if (navMenu.classList.contains('is-open')) {
          setNavMenuOpen(false);
        } else {
          closeBarSubmenus();
        }
      }
    });
  }

  barSubTriggers.forEach(function(trigger) {
    trigger.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      var parent = trigger.closest('.main-nav__bar-item--has-sub');
      if (!parent) return;

      var isOpen = parent.classList.contains('is-open');
      closeBarSubmenus();
      if (!isOpen) {
        parent.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  document.addEventListener('click', function(e) {
    if (!e.target.closest('.main-nav__bar-item--has-sub')) {
      closeBarSubmenus();
    }
  });

  navSubTriggers.forEach(function(trigger) {
    trigger.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      var parent = trigger.closest('.main-nav__item--has-sub');
      if (!parent) return;

      var isOpen = parent.classList.contains('is-open');
      navSubTriggers.forEach(function(other) {
        var otherParent = other.closest('.main-nav__item--has-sub');
        if (otherParent && otherParent !== parent) {
          otherParent.classList.remove('is-open');
          other.setAttribute('aria-expanded', 'false');
        }
      });

      parent.classList.toggle('is-open', !isOpen);
      trigger.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  // Scroll Animations
  const animateElements = document.querySelectorAll('[data-animate]');
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  animateElements.forEach(el => observer.observe(el));

  // Accordion FAQ (une seule ouverte, animation fluide)
  const faqQuestions = document.querySelectorAll('.faq__question');
  const FAQ_TRANSITION_MS = 360;

  function setFaqOpen(question, open) {
    const answer = question.nextElementSibling;
    if (!answer || !answer.classList.contains('faq__answer')) return;

    if (open) {
      answer.removeAttribute('hidden');
      answer.classList.add('is-open');
      question.setAttribute('aria-expanded', 'true');
    } else {
      answer.classList.remove('is-open');
      question.setAttribute('aria-expanded', 'false');
      window.setTimeout(function() {
        if (!answer.classList.contains('is-open')) {
          answer.setAttribute('hidden', '');
        }
      }, FAQ_TRANSITION_MS);
    }
  }

  faqQuestions.forEach(function(question, index) {
    const answer = question.nextElementSibling;
    if (answer && answer.classList.contains('faq__answer')) {
      const answerId = answer.id || ('faq-answer-' + index);
      answer.id = answerId;
      if (!question.getAttribute('aria-controls')) {
        question.setAttribute('aria-controls', answerId);
      }
    }

    question.addEventListener('click', function() {
      const isExpanded = this.getAttribute('aria-expanded') === 'true';

      faqQuestions.forEach(function(q) {
        if (q !== question && q.getAttribute('aria-expanded') === 'true') {
          setFaqOpen(q, false);
        }
      });

      setFaqOpen(this, !isExpanded);
    });
  });

  // Tabs
  const tabTriggers = document.querySelectorAll('.tabs__trigger');
  const tabPanels = document.querySelectorAll('.tabs__panel');
  
  tabTriggers.forEach(trigger => {
    trigger.addEventListener('click', function() {
      const targetPanel = this.getAttribute('data-tab-target');
      
      // Remove active state from all
      tabTriggers.forEach(t => {
        t.setAttribute('aria-selected', 'false');
        t.classList.remove('is-active');
      });
      tabPanels.forEach(p => {
        p.classList.remove('is-active');
        p.hidden = true;
      });
      
      // Activate selected
      this.setAttribute('aria-selected', 'true');
      this.classList.add('is-active');
      const panel = document.getElementById(targetPanel);
      if (panel) {
        panel.classList.add('is-active');
        panel.hidden = false;
      }
    });
  });

  // Form validation (ne pas bloquer si FormSubmit.co)
  const forms = document.querySelectorAll('form[action*="formsubmit"]');
  forms.forEach(form => {
    form.addEventListener('submit', function(e) {
      const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
      let valid = true;
      inputs.forEach(input => { if (!validateField(input)) valid = false; });
      const email = form.querySelector('input[type="email"]');
      if (email && email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        showFieldError(email, 'Email invalide');
        valid = false;
      }
      if (!valid) e.preventDefault();
      else {
        const submitBtn = form.querySelector('button[type="submit"], input[type="submit"]');
        if (submitBtn && !submitBtn.disabled) {
          submitBtn.disabled = true;
          submitBtn.setAttribute('aria-busy', 'true');
        }
      }
    });
    form.querySelectorAll('input, select, textarea').forEach(input => {
      input.addEventListener('blur', () => validateField(input));
      input.addEventListener('input', () => clearFieldError(input));
    });
  });

  function validateField(field) {
    const value = field.value.trim();
    const isRequired = field.hasAttribute('required');
    
    if (isRequired && !value) {
      showFieldError(field, 'Ce champ est obligatoire');
      return false;
    }
    
    clearFieldError(field);
    return true;
  }

  function showFieldError(field, message) {
    clearFieldError(field);
    
    const error = document.createElement('span');
    error.className = 'form__error';
    error.textContent = message;
    error.style.color = '#b31217';
    error.style.fontSize = '14px';
    error.style.display = 'block';
    error.style.marginTop = '5px';
    
    field.style.borderColor = '#b31217';
    field.parentNode.appendChild(error);
  }

  function clearFieldError(field) {
    const error = field.parentNode.querySelector('.form__error');
    if (error) {
      error.remove();
    }
    field.style.borderColor = '';
  }

  // Contact form chips
  var chips = document.querySelectorAll('.form__chip');
  var msgField = document.getElementById('message');
  chips.forEach(function(chip) {
    chip.addEventListener('click', function() {
      chips.forEach(function(c) { c.classList.remove('is-active'); });
      this.classList.add('is-active');
      if (msgField) {
        var cur = msgField.value.trim();
        var motif = this.getAttribute('data-chip');
        if (!cur) {
          msgField.value = 'Bonjour, je souhaite un rendez-vous pour : ' + motif + '. ';
        }
        msgField.focus();
      }
    });
  });

  document.querySelectorAll('img[loading="lazy"]').forEach(function(img) {
    function markLoaded() {
      img.classList.add('loaded');
    }
    if (img.complete) markLoaded();
    else {
      img.addEventListener('load', markLoaded, { once: true });
      img.addEventListener('error', markLoaded, { once: true });
    }
  });

  var plateForm = document.querySelector('[data-plate-whatsapp]');
  var plateField = document.getElementById('plate-number');
  var plateLink = document.getElementById('plate-whatsapp');
  var plateWhatsappBase = 'https://wa.me/33648745668';
  var plateWhatsappDefault = plateLink ? plateLink.getAttribute('href') : plateWhatsappBase;
  function plateWhatsappHref(raw) {
    var plate = String(raw || '').trim().toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 10);
    if (!plate) return plateWhatsappDefault;
    return plateWhatsappBase + '?text=' + encodeURIComponent('Bonjour, ma plaque est ' + plate + '. Je souhaite un devis chez RED-K MOTORS.');
  }
  function syncPlateWhatsapp() {
    if (!plateLink) return;
    plateLink.setAttribute('href', plateWhatsappHref(plateField ? plateField.value : ''));
  }
  if (plateField) {
    plateField.addEventListener('input', function () {
      var cleaned = plateField.value.toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 10);
      if (cleaned !== plateField.value) plateField.value = cleaned;
      syncPlateWhatsapp();
    });
    syncPlateWhatsapp();
  }
  if (plateForm) {
    plateForm.addEventListener('submit', function (event) {
      event.preventDefault();
      syncPlateWhatsapp();
      if (plateLink) plateLink.click();
    });
  }

  var plateInput = document.querySelector('[data-contact-plate]');
  var contactMessage = document.getElementById('contact-message');
  var plaqueParam = null;
  try {
    plaqueParam = new URLSearchParams(window.location.search).get('plaque');
  } catch (e) {}
  if (plateInput && plaqueParam) {
    var normalizedPlate = plaqueParam.trim().toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 10);
    if (normalizedPlate) {
      plateInput.value = normalizedPlate;
      if (contactMessage && !contactMessage.value.trim()) {
        contactMessage.value = 'Plaque : ' + normalizedPlate + '. ';
      }
    }
  }
  if (plateInput) {
    plateInput.addEventListener('input', function () {
      var cleaned = plateInput.value.toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 10);
      if (cleaned !== plateInput.value) plateInput.value = cleaned;
    });
  }
  try {
    var pageUrl = new URL(window.location.href);
    if (pageUrl.searchParams.has('plaque')) {
      pageUrl.searchParams.delete('plaque');
      var cleanedSearch = pageUrl.searchParams.toString();
      window.history.replaceState(null, '', pageUrl.pathname + (cleanedSearch ? '?' + cleanedSearch : '') + pageUrl.hash);
    }
  } catch (e) {}

  var mapBox = document.querySelector('[data-map-src]');
  var mapBtn = document.querySelector('[data-map-load]');
  if (mapBox && mapBtn) {
    mapBtn.addEventListener('click', function () {
      var frame = document.createElement('iframe');
      frame.className = 'conversion-map__frame';
      frame.title = mapBox.getAttribute('data-map-title') || 'Plan';
      frame.src = mapBox.getAttribute('data-map-src');
      frame.loading = 'lazy';
      frame.referrerPolicy = 'no-referrer-when-downgrade';
      frame.setAttribute('allowfullscreen', '');
      mapBtn.replaceWith(frame);
    });
  }
});


