(function () {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  const sections = document.querySelectorAll('section[id], footer[id]');
  const copyBtn = document.getElementById('copy-email-btn');
  const copyLabel = document.getElementById('copy-email-label');
  const copyIconDefault = document.getElementById('copy-icon-default');
  const copyIconDone = document.getElementById('copy-icon-done');
  const EMAIL = 'dhruvjoshi2607@gmail.com';

  // Sticky navbar elevation state
  function handleScroll() {
    if (window.scrollY > 16) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Mobile menu toggle
  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', function () {
      const isOpen = mobileMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
        mobileMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.focus();
      }
    });
  }

  // Active nav link highlight on scroll
  if ('IntersectionObserver' in window && sections.length) {
    const activeObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach(function (link) {
              const target = link.getAttribute('href');
              link.classList.toggle('active', target === '#' + id);
            });
          }
        });
      },
      { rootMargin: '-32% 0px -56% 0px', threshold: 0 }
    );

    sections.forEach(function (sec) {
      activeObserver.observe(sec);
    });
  }

  // Subtle scroll reveal
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealItems.length) {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );

    revealItems.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealItems.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  // Copy email button with reliable fallback
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(textarea);
        if (ok) resolve();
        else reject(new Error('Copy command failed'));
      } catch (err) {
        reject(err);
      }
    });
  }

  let resetTimer = null;
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      copyText(EMAIL)
        .then(function () {
          copyBtn.classList.add('copied');
          if (copyLabel) copyLabel.textContent = 'Email Copied';
          if (copyIconDefault) copyIconDefault.style.display = 'none';
          if (copyIconDone) copyIconDone.style.display = 'block';
          if (resetTimer) clearTimeout(resetTimer);
          resetTimer = setTimeout(function () {
            copyBtn.classList.remove('copied');
            if (copyLabel) copyLabel.textContent = 'Copy Email';
            if (copyIconDefault) copyIconDefault.style.display = 'block';
            if (copyIconDone) copyIconDone.style.display = 'none';
          }, 2200);
        })
        .catch(function () {
          if (copyLabel) copyLabel.textContent = 'Press Ctrl+C';
          setTimeout(function () {
            if (copyLabel) copyLabel.textContent = 'Copy Email';
          }, 2000);
        });
    });
  }
})();
