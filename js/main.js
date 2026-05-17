/* ============================================================
   Nexa AI — Main JavaScript
   ============================================================ */

// ---------- Init AOS ----------
AOS.init({
  duration: 650,
  easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
  once: true,
  offset: 60,
});

// ---------- Sticky Navbar ----------
const nav = document.getElementById('mainNav');
function handleScroll() {
  if (window.scrollY > 30) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
}
window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();

// ---------- Smooth scroll for nav links ----------
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    // Collapse mobile menu
    const bsCollapse = document.getElementById('navMenu');
    if (bsCollapse && bsCollapse.classList.contains('show')) {
      const collapseInstance = bootstrap.Collapse.getInstance(bsCollapse);
      if (collapseInstance) collapseInstance.hide();
    }
    target.scrollIntoView({ behavior: 'smooth' });
  });
});

// ---------- Pricing Toggle ----------
const pricingToggle = document.getElementById('pricingToggle');
let isAnnual = false;

const monthlyPrices = [49, 149, 499];
const annualPrices  = [34, 104, 349];

function updatePrices() {
  const amounts = document.querySelectorAll('.monthly-price');
  amounts.forEach((el, i) => {
    const from = isAnnual ? monthlyPrices[i] : annualPrices[i];
    const to   = isAnnual ? annualPrices[i]  : monthlyPrices[i];
    animateNumber(el, from, to, 400);
  });
}

function animateNumber(el, from, to, duration) {
  const start = performance.now();
  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(from + (to - from) * eased);
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

if (pricingToggle) {
  pricingToggle.addEventListener('click', () => {
    isAnnual = !isAnnual;
    pricingToggle.classList.toggle('annual', isAnnual);
    updatePrices();
  });
}

// ---------- Counter Animation ----------
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 2000;
  const start = performance.now();
  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 4);
    el.textContent = Math.round(target * eased).toLocaleString();
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.stat-number[data-target]').forEach(el => {
  counterObserver.observe(el);
});

// ---------- Chart Bars Grow Animation ----------
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.bar').forEach((bar, i) => {
        const h = bar.parentElement.style.getPropertyValue('--h');
        bar.style.height = '0%';
        setTimeout(() => {
          bar.style.transition = `height 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) ${i * 80}ms`;
          bar.style.height = h;
        }, 200);
      });
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

const chartBars = document.querySelector('.chart-bars');
if (chartBars) barObserver.observe(chartBars);

// ---------- Contact Form ----------
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const btn = this.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status"></span> Submitting...';
    btn.disabled = true;
    setTimeout(() => {
      contactForm.style.display = 'none';
      formSuccess.style.display = 'block';
      showToast('Message sent! We\'ll be in touch soon.');
    }, 1600);
  });
}

// ---------- Newsletter Form ----------
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const input = this.querySelector('input[type="email"]');
    if (!input.value) return;
    const btn = this.querySelector('button[type="submit"]');
    btn.innerHTML = 'Subscribed!';
    btn.disabled = true;
    input.value = '';
    showToast('You\'re subscribed to the AI Operations Brief.');
  });
}

// ---------- Toast ----------
function showToast(message, duration = 4000) {
  const toast = document.getElementById('toast');
  const msg   = document.getElementById('toastMsg');
  if (!toast || !msg) return;
  msg.textContent = message;
  toast.style.display = 'flex';
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => { toast.style.display = 'none'; }, duration);
}

// ---------- Active nav link on scroll ----------
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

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
}, { threshold: 0.3 });

sections.forEach(sec => sectionObserver.observe(sec));

// ---------- Hover tilt on feature cards ----------
document.querySelectorAll('.feature-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const y = ((e.clientY - rect.top)  / rect.height - 0.5) * -8;
    card.style.transform = `translateY(-6px) rotateX(${y}deg) rotateY(${x}deg)`;
    card.style.perspective = '800px';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ---------- Typewriter effect in hero title ----------
(function typewriterHero() {
  const phrases = [
    'Runs Your Business',
    'Automates Your Ops',
    'Predicts Your Growth',
    'Empowers Your Team',
  ];
  let phraseIdx = 0;
  let charIdx   = 0;
  let deleting  = false;

  const gradEl = document.querySelector('.gradient-text');
  if (!gradEl) return;

  function tick() {
    const phrase = phrases[phraseIdx];
    if (deleting) {
      gradEl.textContent = phrase.substring(0, charIdx--);
      if (charIdx < 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        setTimeout(tick, 400);
        return;
      }
    } else {
      gradEl.textContent = phrase.substring(0, charIdx++);
      if (charIdx > phrase.length) {
        deleting = true;
        setTimeout(tick, 2200);
        return;
      }
    }
    setTimeout(tick, deleting ? 55 : 80);
  }

  setTimeout(tick, 1200);
})();
