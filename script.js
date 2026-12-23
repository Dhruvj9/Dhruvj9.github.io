(function () {
  const navbar = document.getElementById('navbar');
  const scrollProgress = document.getElementById('scroll-progress');
  const navToggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  const sections = document.querySelectorAll('section[id], footer[id]');
  const filterTabs = document.querySelectorAll('.filter-tab');
  const skillGroups = document.querySelectorAll('.skill-group');
  const skillsContainer = document.getElementById('skills-groups');
  const copyBtn = document.getElementById('copy-email-btn');
  const copyLabel = document.getElementById('copy-email-label');
  const copyIconDefault = document.getElementById('copy-icon-default');
  const copyIconDone = document.getElementById('copy-icon-done');
  const toast = document.getElementById('toast');
  const modalBackdrop = document.getElementById('case-study-modal');
  const modalClose = document.getElementById('modal-close');
  const modalEyebrow = document.getElementById('modal-eyebrow');
  const modalTitle = document.getElementById('modal-title');
  const modalOverview = document.getElementById('modal-overview');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalStack = document.getElementById('modal-stack');
  const modalRepoLink = document.getElementById('modal-repo-link');

  const EMAIL = 'dhruvjoshi2607@gmail.com';
  let toastTimer = null;
  let lastFocused = null;

  const CASE_STUDIES = {
    eduquery: {
      eyebrow: 'Featured · AI / RAG / Python',
      title: 'EduQuery AI',
      overview:
        'An end-to-end Retrieval-Augmented Generation (RAG) adaptive learning assistant designed to handle student and admission queries accurately 24/7. Built with local open-weights inference via Ollama and Google Gemma 2 paired with LangChain and ChromaDB.',
      highlights: [
        'Grounded responses using vector retrieval over ChromaDB to keep answers tied to source knowledge.',
        'Systematically tested prompts and edge cases to reduce hallucinations on tricky student queries.',
        'Orchestrated retrieval, prompt assembly, and chat delivery inside a responsive Streamlit interface.'
      ],
      stack: ['Python', 'Google Gemma 2', 'LangChain', 'ChromaDB', 'Ollama', 'Streamlit'],
      repoUrl: 'https://github.com/Dhruvj9/EduQuery-AI'
    },
    ims: {
      eyebrow: 'Full-Stack Web',
      title: 'College Information Management System (IMS)',
      overview:
        'A centralized Continuous Internal Evaluation (CIE) tracking system built for managing student records, subjects, and internal marks behind authenticated access.',
      highlights: [
        'Structured relational storage in MySQL for student profiles, subject mappings, and internal mark records.',
        'RESTful backend API powered by Node.js and Express.js serving a React.js frontend.',
        'Integrated Firebase Auth to keep student evaluation workflows protected with secure sign-in.'
      ],
      stack: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'Firebase Auth'],
      repoUrl: 'https://github.com/Dhruvj9/College-IMS'
    }
  };

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('show');
    }, 2400);
  }

  // Navbar scrolled state & reading progress hairline
  function handleScroll() {
    const scrollTop = window.scrollY;
    navbar.classList.toggle('scrolled', scrollTop > 16);
    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      scrollProgress.style.width = pct.toFixed(1) + '%';
    }
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Mobile navigation drawer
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
  }

  // Active nav section tracking
  if ('IntersectionObserver' in window && sections.length) {
    const activeObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach(function (link) {
              link.classList.toggle('active', link.getAttribute('href') === '#' + id);
            });
          }
        });
      },
      { rootMargin: '-30% 0px -58% 0px', threshold: 0 }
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
      { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
    );

    revealItems.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealItems.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  // Interactive Skills Category Filter
  filterTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      const target = tab.getAttribute('data-filter');
      filterTabs.forEach(function (t) {
        t.classList.toggle('active', t === tab);
        t.setAttribute('aria-pressed', String(t === tab));
      });

      let visibleCount = 0;
      skillGroups.forEach(function (group) {
        const category = group.getAttribute('data-category');
        const show = target === 'all' || category === target;
        group.classList.toggle('hidden', !show);
        if (show) visibleCount += 1;
      });

      if (skillsContainer) {
        skillsContainer.classList.toggle('filtered-single', visibleCount === 1);
      }
    });
  });

  // Case study modal dialog
  function openModal(key) {
    const data = CASE_STUDIES[key];
    if (!data || !modalBackdrop) return;
    lastFocused = document.activeElement;
    modalEyebrow.textContent = data.eyebrow;
    modalTitle.textContent = data.title;
    modalOverview.textContent = data.overview;

    modalHighlights.innerHTML = '';
    data.highlights.forEach(function (point) {
      const li = document.createElement('li');
      li.textContent = point;
      modalHighlights.appendChild(li);
    });

    modalStack.innerHTML = '';
    data.stack.forEach(function (tech) {
      const span = document.createElement('span');
      span.className = 'tag-subtle';
      span.textContent = tech;
      modalStack.appendChild(span);
    });

    modalRepoLink.setAttribute('href', data.repoUrl);
    modalBackdrop.classList.add('open');
    document.body.classList.add('modal-open');
    if (modalClose) modalClose.focus();
  }

  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove('open');
    document.body.classList.remove('modal-open');
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  document.querySelectorAll('[data-case-study]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openModal(btn.getAttribute('data-case-study'));
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', function (e) {
      if (e.target === modalBackdrop) closeModal();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (modalBackdrop && modalBackdrop.classList.contains('open')) {
        closeModal();
      } else if (mobileMenu && mobileMenu.classList.contains('open')) {
        mobileMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.focus();
      }
    }
  });

  // Clipboard copy with reliable fallback
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(ta);
        ok ? resolve() : reject(new Error('copy failed'));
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
          showToast('Copied ' + EMAIL);
          if (resetTimer) clearTimeout(resetTimer);
          resetTimer = setTimeout(function () {
            copyBtn.classList.remove('copied');
            if (copyLabel) copyLabel.textContent = 'Copy Email';
            if (copyIconDefault) copyIconDefault.style.display = 'block';
            if (copyIconDone) copyIconDone.style.display = 'none';
          }, 2200);
        })
        .catch(function () {
          showToast('Email: ' + EMAIL);
        });
    });
  }
})();
