/* ================================================
   3S CHAMBERS — Team Page JavaScript
   Features: Filter tabs, mobile nav, scroll reveal,
             navbar scroll effect, staggered animations
================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ─── 1. MOBILE NAV TOGGLE ─────────────────── */
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks  = document.querySelector('.nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      navToggle.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.textContent = '☰';
      });
    });
  }

  /* ─── 2. NAVBAR SCROLL EFFECT ───────────────── */
  const nav = document.querySelector('.nav');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const current = window.scrollY;

    if (current > 80) {
      nav.style.background = 'rgba(6,6,6,0.97)';
      nav.style.height = '62px';
    } else {
      nav.style.background = 'rgba(10,10,10,0.92)';
      nav.style.height = '72px';
    }

    lastScroll = current;
  }, { passive: true });

  /* ─── 3. FILTER TABS ────────────────────────── */
  const tabs  = document.querySelectorAll('.tab');
  const cards = document.querySelectorAll('.team-card');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {

      // Update active tab
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.dataset.filter;

      // Animate cards out, then filter, then animate back in
      cards.forEach((card, i) => {
        card.style.animation = 'none';
        card.style.opacity   = '0';
        card.style.transform = 'translateY(12px)';

        setTimeout(() => {
          if (filter === 'all' || card.dataset.category === filter) {
            card.classList.remove('hidden');
            // Stagger the reveal
            setTimeout(() => {
              card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
              card.style.opacity    = '1';
              card.style.transform  = 'translateY(0)';
            }, i * 60);
          } else {
            card.classList.add('hidden');
          }
        }, 50);
      });
    });
  });

  /* ─── 4. SCROLL REVEAL (Intersection Observer) ─ */
  const observerOptions = {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Apply reveal to cards (staggered via CSS delay)
  cards.forEach((card, i) => {
    card.style.opacity     = '0';
    card.style.transform   = 'translateY(24px)';
    card.style.transition  = `opacity 0.6s ease ${i * 0.08}s, transform 0.6s ease ${i * 0.08}s`;
    revealObserver.observe(card);
  });

  // Apply reveal to other sections
  document.querySelectorAll('.intro-strip, .contact-banner').forEach(el => {
    el.style.opacity    = '0';
    el.style.transform  = 'translateY(16px)';
    el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
    revealObserver.observe(el);
  });

  /* ─── 5. ADD .revealed CLASS VIA CSS ───────────── */
  const style = document.createElement('style');
  style.textContent = `
    .revealed {
      opacity: 1 !important;
      transform: translateY(0) !important;
    }
  `;
  document.head.appendChild(style);

  /* ─── 6. CARD HOVER — PHOTO GLOW ────────────── */
  cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      const placeholder = card.querySelector('.photo-placeholder');
      if (placeholder) {
        placeholder.style.boxShadow = '0 0 20px rgba(184,150,78,0.4)';
      }
    });
    card.addEventListener('mouseleave', () => {
      const placeholder = card.querySelector('.photo-placeholder');
      if (placeholder) {
        placeholder.style.boxShadow = 'none';
      }
    });
  });

  /* ─── 7. CONTACT LINKS — COPY TO CLIPBOARD ──── */
  document.querySelectorAll('.card-contact').forEach(link => {
    if (link.href.startsWith('mailto:')) {
      link.title = 'Click to copy email address';
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const email = link.href.replace('mailto:', '');
        navigator.clipboard.writeText(email).then(() => {
          showToast(`Copied: ${email}`);
        }).catch(() => {
          // Fallback — just open the mail client
          window.location.href = link.href;
        });
      });
    }
  });

  /* ─── 8. TOAST NOTIFICATION ──────────────────── */
  function showToast(message) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toast.style.cssText = `
      position: fixed;
      bottom: 2rem;
      right: 2rem;
      background: #b8964e;
      color: #0e0e0e;
      font-family: 'Montserrat', sans-serif;
      font-size: 0.75rem;
      font-weight: 600;
      letter-spacing: 0.1em;
      padding: 0.8rem 1.6rem;
      border-radius: 2px;
      z-index: 9999;
      box-shadow: 0 8px 30px rgba(0,0,0,0.4);
      opacity: 0;
      transform: translateY(12px);
      transition: opacity 0.3s ease, transform 0.3s ease;
    `;
    document.body.appendChild(toast);

    requestAnimationFrame(() => {
      toast.style.opacity   = '1';
      toast.style.transform = 'translateY(0)';
    });

    setTimeout(() => {
      toast.style.opacity   = '0';
      toast.style.transform = 'translateY(12px)';
      setTimeout(() => toast.remove(), 300);
    }, 2800);
  }

  /* ─── 9. ACTIVE NAV LINK HIGHLIGHT ──────────── */
  const currentPath = window.location.pathname;
  document.querySelectorAll('.nav-links a').forEach(link => {
    if (link.getAttribute('href') === currentPath) {
      link.classList.add('active');
    }
  });

});
