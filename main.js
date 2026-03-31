/* ============================================
   THE GEARZONE - MAIN JAVASCRIPT
   Features: Mobile nav, smooth scroll, back-to-top
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ---- 1. MOBILE NAV TOGGLE ---- */
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks  = document.querySelector('.nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      // Toggle open class on button and menu
      navToggle.classList.toggle('open');
      navLinks.classList.toggle('open');

      // Accessibility: update aria-expanded
      const isOpen = navLinks.classList.contains('open');
      navToggle.setAttribute('aria-expanded', isOpen);
    });

    // Close nav when a link is clicked (mobile)
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navToggle.classList.remove('open');
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', false);
      });
    });

    // Close nav on outside click
    document.addEventListener('click', function (e) {
      if (!navToggle.contains(e.target) && !navLinks.contains(e.target)) {
        navToggle.classList.remove('open');
        navLinks.classList.remove('open');
      }
    });
  }

  /* ---- 2. HIGHLIGHT ACTIVE NAV LINK ---- */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(function (link) {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ---- 3. SMOOTH SCROLL for anchor links ---- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ---- 4. BACK TO TOP BUTTON ---- */
  const backToTopBtn = document.getElementById('backToTop');

  if (backToTopBtn) {
    // Show button after scrolling 300px
    window.addEventListener('scroll', function () {
      if (window.scrollY > 300) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    });

    backToTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---- 5. STICKY HEADER SHADOW on scroll ---- */
  const header = document.querySelector('header');
  if (header) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 10) {
        header.style.boxShadow = '0 4px 30px rgba(0,0,0,0.5)';
      } else {
        header.style.boxShadow = 'none';
      }
    });
  }

  /* ---- 6. PRODUCT CARD BUTTON ANIMATIONS ---- */
  // Add ripple effect to all .btn elements
  document.querySelectorAll('.btn').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      // Create ripple span
      const ripple = document.createElement('span');
      ripple.style.cssText = `
        position: absolute;
        width: 12px; height: 12px;
        background: rgba(255,255,255,0.3);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple-anim 0.5s ease-out forwards;
        left: ${e.offsetX - 6}px;
        top:  ${e.offsetY - 6}px;
        pointer-events: none;
      `;
      btn.appendChild(ripple);
      setTimeout(function () { ripple.remove(); }, 600);
    });
  });

  // Inject ripple keyframes once
  if (!document.getElementById('ripple-style')) {
    const style = document.createElement('style');
    style.id = 'ripple-style';
    style.textContent = `
      @keyframes ripple-anim {
        to { transform: scale(8); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }

  /* ---- 7. SCROLL REVEAL ANIMATION ---- */
  // Simple intersection observer to fade-in cards on scroll
  const revealElements = document.querySelectorAll(
    '.product-card, .category-card, .guide-card, .team-card, .contact-item'
  );

  if ('IntersectionObserver' in window && revealElements.length > 0) {
    // Set initial state
    revealElements.forEach(function (el, i) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
      el.style.transition = `opacity 0.5s ease ${i * 0.07}s, transform 0.5s ease ${i * 0.07}s`;
    });

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target); // only animate once
        }
      });
    }, { threshold: 0.1 });

    revealElements.forEach(function (el) { observer.observe(el); });
  }

  /* ---- 8. CONTACT FORM (basic validation + feedback) ---- */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const name    = contactForm.querySelector('#name').value.trim();
      const email   = contactForm.querySelector('#email').value.trim();
      const message = contactForm.querySelector('#message').value.trim();

      if (!name || !email || !message) {
        showFormMsg('Please fill in all required fields.', 'error');
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showFormMsg('Please enter a valid email address.', 'error');
        return;
      }

      // Simulate submission (replace with real endpoint)
      const btn = contactForm.querySelector('button[type="submit"]');
      btn.textContent = 'Sending…';
      btn.disabled = true;

      setTimeout(function () {
        showFormMsg('✓ Message sent! We\'ll reply within 24 hours.', 'success');
        contactForm.reset();
        btn.textContent = 'Send Message';
        btn.disabled = false;
      }, 1200);
    });
  }

  function showFormMsg(text, type) {
    // Remove any existing message
    const existing = document.getElementById('formMsg');
    if (existing) existing.remove();

    const msg = document.createElement('p');
    msg.id = 'formMsg';
    msg.textContent = text;
    msg.style.cssText = `
      padding: 0.75rem 1rem;
      border-radius: 6px;
      font-size: 0.88rem;
      margin-top: 0.75rem;
      background: ${type === 'success' ? 'rgba(0,255,136,0.1)' : 'rgba(255,85,85,0.1)'};
      color: ${type === 'success' ? '#00ff88' : '#ff6b6b'};
      border: 1px solid ${type === 'success' ? 'rgba(0,255,136,0.3)' : 'rgba(255,85,85,0.3)'};
    `;
    document.getElementById('contactForm').appendChild(msg);
    setTimeout(function () { if (msg) msg.remove(); }, 5000);
  }

}); // end DOMContentLoaded
