/* ========================================
   Portfolio JS - Lahiru Priyadarshana
   Interactive Features & Animations
   ======================================== */

// ── Navbar Scroll Effect ──
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.scrollY;
  if (currentScroll > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  lastScroll = currentScroll;
});

// ── Active Nav Link ──
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navbar__links a');

function setActiveLink() {
  const scrollY = window.scrollY + 100;
  sections.forEach(section => {
    const top = section.offsetTop - 100;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    if (scrollY >= top && scrollY < top + height) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', setActiveLink);

// ── Mobile Menu ──
const hamburger = document.getElementById('hamburger');
const navLinksEl = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinksEl.classList.toggle('open');
});

// Close menu when link clicked
navLinksEl.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinksEl.classList.remove('open');
  });
});

// ── Scroll Reveal (Intersection Observer) ──
const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .scale-in');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

// ── Language Bar Animation ──
const langBars = document.querySelectorAll('.lang-card__bar-fill');

const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate');
    }
  });
}, { threshold: 0.5 });

langBars.forEach(bar => barObserver.observe(bar));

// ── Typing Animation ──
const typingEl = document.getElementById('typingText');
const titles = [
  'Sales Representative',
  'IT Support Specialist',
  'CISCO Certified Professional',
  'Hardware Technician'
];
let titleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 80;

function typeText() {
  const currentTitle = titles[titleIndex];

  if (isDeleting) {
    typingEl.textContent = currentTitle.substring(0, charIndex - 1);
    charIndex--;
    typingSpeed = 40;
  } else {
    typingEl.textContent = currentTitle.substring(0, charIndex + 1);
    charIndex++;
    typingSpeed = 80;
  }

  if (!isDeleting && charIndex === currentTitle.length) {
    typingSpeed = 2000; // Pause at end
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    titleIndex = (titleIndex + 1) % titles.length;
    typingSpeed = 400; // Pause before next word
  }

  setTimeout(typeText, typingSpeed);
}

// Start typing animation
setTimeout(typeText, 1000);

// ── Floating Particles ──
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  const count = 15;

  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    particle.style.left = Math.random() * 100 + '%';
    particle.style.setProperty('--duration', (8 + Math.random() * 12) + 's');
    particle.style.setProperty('--drift', (Math.random() * 100 - 50) + 'px');
    particle.style.animationDelay = Math.random() * 10 + 's';
    particle.style.width = (2 + Math.random() * 4) + 'px';
    particle.style.height = particle.style.width;
    container.appendChild(particle);
  }
}

createParticles();

// ── Smooth Scroll for Nav ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ── Stagger Result Items ──
const resultItems = document.querySelectorAll('.result-item.scale-in');
resultItems.forEach((item, index) => {
  item.style.transitionDelay = `${index * 0.08}s`;
});

// ── Skill Tag Hover Sound-like Micro Interaction ──
const skillTags = document.querySelectorAll('.skill-tag');
skillTags.forEach(tag => {
  tag.addEventListener('mouseenter', () => {
    tag.style.transform = 'translateY(-2px) scale(1.03)';
  });
  tag.addEventListener('mouseleave', () => {
    tag.style.transform = 'translateY(0) scale(1)';
  });
});
