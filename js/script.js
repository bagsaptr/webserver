(() => {
  // ============================================
  // THEME: Light / Dark / Auto (time-based)
  // ============================================
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');

  // Determine automatic theme based on local time (you can tweak thresholds)
  function getAutoTheme() {
    const hour = new Date().getHours();
    // Light between 7:00 - 18:59, otherwise dark
    return (hour >= 7 && hour < 19) ? 'light' : 'dark';
  }

  // Apply a resolved theme ('light' or 'dark') with a smooth transition
  function applyResolvedTheme(resolved) {
    document.body.style.opacity = '0.96';
    setTimeout(() => {
      document.documentElement.setAttribute('data-theme', resolved);
      document.body.style.opacity = '1';
    }, 140);
  }

  // Set theme mode: 'light' | 'dark' | 'auto'
  function setThemeMode(mode, save = true) {
    // mode may be 'auto' which resolves to a concrete theme
    let resolved = mode;
    if (mode === 'auto') resolved = getAutoTheme();

    applyResolvedTheme(resolved);

    // Update toggle UI (icon): light -> sun, dark -> moon, auto -> loop
    if (mode === 'auto') {
      themeToggle.textContent = '🔁';
      themeToggle.setAttribute('title', 'Theme: Auto (time-based)');
    } else if (mode === 'light') {
      themeToggle.textContent = '☀️';
      themeToggle.setAttribute('title', 'Theme: Light');
    } else {
      themeToggle.textContent = '🌙';
      themeToggle.setAttribute('title', 'Theme: Dark');
    }

    themeToggle.setAttribute('aria-pressed', String(mode === 'light'));

    if (save) localStorage.setItem('theme', mode);
  }

  // Cycle order: light -> dark -> auto -> light
  function nextThemeMode(currentMode) {
    if (currentMode === 'light') return 'dark';
    if (currentMode === 'dark') return 'auto';
    return 'light';
  }

  // Load saved preference (light|dark|auto), otherwise default to 'auto'
  let savedMode = localStorage.getItem('theme') || 'auto';

  // If saved value looks like a resolved theme (legacy), normalize to that mode
  if (savedMode !== 'light' && savedMode !== 'dark' && savedMode !== 'auto') {
    savedMode = (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
  }

  // Initialize
  setThemeMode(savedMode, false);

  // If auto mode, periodically re-evaluate (every 15 minutes) to adapt at sunrise/sunset
  let autoInterval = null;
  function ensureAutoInterval(enabled) {
    if (enabled && !autoInterval) {
      autoInterval = setInterval(() => {
        const currentMode = localStorage.getItem('theme') || 'auto';
        if (currentMode === 'auto') setThemeMode('auto', false);
      }, 15 * 60 * 1000); // 15 minutes
    }
    if (!enabled && autoInterval) {
      clearInterval(autoInterval);
      autoInterval = null;
    }
  }
  ensureAutoInterval(savedMode === 'auto');

  themeToggle.addEventListener('click', () => {
    const currentMode = localStorage.getItem('theme') || savedMode || 'auto';
    const next = nextThemeMode(currentMode);

    // small spin animation for feedback
    themeToggle.style.animation = 'spin 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
    setTimeout(() => { themeToggle.style.animation = ''; }, 600);

    setThemeMode(next, true);
    ensureAutoInterval(next === 'auto');
  });

  // ============================================
  // MOBILE NAVIGATION TOGGLE
  // ============================================
  const navToggle = document.querySelector('.nav-toggle');
  const navList = document.querySelector('.nav-list');

  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    navList.classList.toggle('show');
  });

  // Close nav when clicking on a link
  document.querySelectorAll('.nav-list a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.setAttribute('aria-expanded', 'false');
      navList.classList.remove('show');
    });
  });

  // ============================================
  // SCROLL REVEAL & ANIMATIONS
  // ============================================
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

  reveals.forEach(el => revealObserver.observe(el));

  // ============================================
  // SKILL PROGRESS BAR ANIMATION
  // ============================================
  const skillsSection = document.getElementById('skills');
  if (skillsSection) {
    const skillObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bars = entry.target.querySelectorAll('.progress-bar');
          bars.forEach(bar => {
            const value = bar.parentElement.getAttribute('data-value');
            requestAnimationFrame(() => {
              bar.style.width = value + '%';
            });
          });
          skillObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    skillObserver.observe(skillsSection);
  }

  // ============================================
  // PROJECT MODAL
  // ============================================
  const modal = document.getElementById('modal');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalImg = document.getElementById('modal-img');
  const modalClose = modal.querySelector('.modal-close');

  function openModal(title, desc, img) {
    modalTitle.textContent = title;
    modalDesc.textContent = desc;
    if (img && img !== '/assets/undefined.png') {
      modalImg.src = img;
      modalImg.style.display = 'block';
    } else {
      modalImg.style.display = 'none';
    }
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeModal() {
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Project button listeners
  document.querySelectorAll('.view-project').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const title = btn.dataset.title;
      const desc = btn.dataset.desc;
      const img = btn.dataset.img;
      openModal(title, desc, img);
    });
  });

  // Modal close listeners
  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') {
      closeModal();
    }
  });

  // ============================================
  // CONTACT FORM HANDLING
  // ============================================
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm) {
    const validateEmail = (email) => {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    const validateForm = () => {
      let isValid = true;
      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const subject = document.getElementById('subject');
      const message = document.getElementById('message');

      // Clear previous errors
      ['name', 'email', 'subject', 'message'].forEach(id => {
        document.getElementById(id + '-error').textContent = '';
      });

      // Validate name
      if (!name.value.trim()) {
        document.getElementById('name-error').textContent = 'Nama harus diisi';
        isValid = false;
      } else if (name.value.trim().length < 2) {
        document.getElementById('name-error').textContent = 'Nama minimal 2 karakter';
        isValid = false;
      }

      // Validate email
      if (!email.value.trim()) {
        document.getElementById('email-error').textContent = 'Email harus diisi';
        isValid = false;
      } else if (!validateEmail(email.value.trim())) {
        document.getElementById('email-error').textContent = 'Format email tidak valid';
        isValid = false;
      }

      // Validate subject
      if (!subject.value.trim()) {
        document.getElementById('subject-error').textContent = 'Subject harus diisi';
        isValid = false;
      } else if (subject.value.trim().length < 3) {
        document.getElementById('subject-error').textContent = 'Subject minimal 3 karakter';
        isValid = false;
      }

      // Validate message
      if (!message.value.trim()) {
        document.getElementById('message-error').textContent = 'Pesan harus diisi';
        isValid = false;
      } else if (message.value.trim().length < 10) {
        document.getElementById('message-error').textContent = 'Pesan minimal 10 karakter';
        isValid = false;
      }

      return isValid;
    };

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (!validateForm()) {
        return;
      }

      const btn = contactForm.querySelector('button[type="submit"]');
      const formData = new FormData(contactForm);

      try {
        btn.setAttribute('aria-busy', 'true');
        btn.disabled = true;
        formStatus.textContent = 'Mengirim...';
        formStatus.className = '';

        // Simulate form submission
        // In production, replace with actual API endpoint
        await new Promise(resolve => setTimeout(resolve, 1500));

        formStatus.className = 'form-status success';
        formStatus.textContent = '✓ Pesan terkirim! Terima kasih, saya akan segera menghubungi Anda.';

        contactForm.reset();
        ['name', 'email', 'subject', 'message'].forEach(id => {
          document.getElementById(id + '-error').textContent = '';
        });

        setTimeout(() => {
          formStatus.textContent = '';
          formStatus.className = '';
        }, 5000);
      } catch (error) {
        formStatus.className = 'form-status error';
        formStatus.textContent = '✗ Terjadi kesalahan. Silakan coba lagi.';
      } finally {
        btn.setAttribute('aria-busy', 'false');
        btn.disabled = false;
      }
    });

    // Real-time validation on blur
    ['name', 'email', 'subject', 'message'].forEach(id => {
      const field = document.getElementById(id);
      if (field) {
        field.addEventListener('blur', validateForm);
      }
    });
  }

  // ============================================
  // UTILITY: Set current year in footer
  // ============================================
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ============================================
  // SMOOTH SCROLL for anchor links
  // ============================================
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ============================================
  // PERFORMANCE: Lazy loading for images (if needed)
  // ============================================
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
          }
          observer.unobserve(img);
        }
      });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
      imageObserver.observe(img);
    });
  }

})();
