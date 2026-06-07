/* =========================================
   MATHIS ARJOL — PORTFOLIO JS
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- CUSTOM CURSOR ---- */
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');
  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    follower.style.left = followerX + 'px';
    follower.style.top  = followerY + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // Cursor grow on hover
  const hoverables = document.querySelectorAll('a, button, input, textarea, .timeline-card, .skill-block, .formation-card');
  hoverables.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.width    = '14px';
      cursor.style.height   = '14px';
      follower.style.width  = '44px';
      follower.style.height = '44px';
      follower.style.opacity = '1';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.width    = '8px';
      cursor.style.height   = '8px';
      follower.style.width  = '28px';
      follower.style.height = '28px';
      follower.style.opacity = '0.6';
    });
  });

  /* ---- NAVBAR SCROLL ---- */
  const nav = document.getElementById('nav');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }, { passive: true });

  /* ---- MOBILE HAMBURGER ---- */
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobLinks   = document.querySelectorAll('.mob-link');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });

  mobLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  /* ---- SCROLL REVEAL ---- */
  const reveals = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger by index within parent
        const siblings = entry.target.parentElement.querySelectorAll('.reveal');
        let delay = 0;
        siblings.forEach((sib, idx) => {
          if (sib === entry.target) delay = idx * 80;
        });
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  reveals.forEach(el => revealObserver.observe(el));

  /* ---- SMOOTH ANCHOR SCROLL ---- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ---- ACTIVE NAV LINK ---- */
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-links a');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + entry.target.id) {
            link.classList.add('active');
          }
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(sec => sectionObserver.observe(sec));

  /* ---- CONTACT FORM ---- */
  const form   = document.getElementById('contact-form');
  const notice = document.getElementById('form-notice');

  window.handleSubmit = function(e) {
    e.preventDefault();
    const name    = document.getElementById('name').value.trim();
    const email   = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) return;

    // Build mailto link
    const subject  = encodeURIComponent(`Proposition d'alternance — ${name}`);
    const body     = encodeURIComponent(`Bonjour Mathis,\n\n${message}\n\nCordialement,\n${name}\n${email}`);
    const mailtoURL = `mailto:arjolmathis@gmail.com?subject=${subject}&body=${body}`;

    window.location.href = mailtoURL;

    notice.textContent = '✓ Votre client mail va s\'ouvrir pour envoyer le message.';
    notice.style.color  = '#7de0a0';

    setTimeout(() => {
      form.reset();
      notice.textContent = '';
    }, 5000);
  };

  /* ---- HERO TITLE STAGGER ---- */
  // Trigger hero reveals immediately
  document.querySelectorAll('.hero .reveal').forEach((el, i) => {
    setTimeout(() => {
      el.classList.add('visible');
    }, 300 + i * 150);
  });

  /* ---- PARALLAX GLOW ---- */
  const heroGlow = document.querySelector('.hero-glow');
  if (heroGlow) {
    window.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth  - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 30;
      heroGlow.style.transform = `translate(${x}px, ${y}px) scale(1)`;
    }, { passive: true });
  }

  /* ---- TIMELINE ITEM STAGGER ---- */
  const timelineItems = document.querySelectorAll('.timeline-item.reveal');
  const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const idx = parseInt(entry.target.getAttribute('data-index')) || 0;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, idx * 100);
        timelineObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

  timelineItems.forEach(item => timelineObserver.observe(item));

  /* ---- CONSOLE EASTER EGG ---- */
  console.log(
    '%c👋 Salut recruteur !',
    'font-size:1.5rem; font-weight:bold; color:#ff5c1a;'
  );
  console.log(
    '%cMathis ARJOL — BTS SIO en alternance 2025-2027\narjolmathis@gmail.com | 06.40.84.17.39',
    'font-size:0.9rem; color:#9aa0ad;'
  );

});
