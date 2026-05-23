/* =============================================
   PORTFOLIO — script.js
   Student : Sree Krishnan
   Features:
     1. Dark / Light Mode Toggle
     2. Navbar scroll effect + active link
     3. Mobile hamburger menu
     4. Typing / typewriter animation
     5. Scroll reveal animations
     6. Skill bar fill animations
     7. Contact form validation
     8. Back-to-top button
============================================= */

// ── 1. Dark / Light Mode Toggle ──────────────
const themeToggle = document.getElementById('themeToggle');
const html        = document.documentElement;

// Load saved preference (default: dark)
const savedTheme = localStorage.getItem('sk-theme') || 'dark';
html.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next    = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('sk-theme', next);
});


// ── 2. Navbar: scroll effect + active link ───
const navbar   = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');
const backTop  = document.getElementById('backTop');

window.addEventListener('scroll', () => {
  // Sticky solid background after 60px
  navbar.classList.toggle('scrolled', window.scrollY > 60);

  // Show / hide back-to-top button
  backTop.classList.toggle('show', window.scrollY > 400);

  // Highlight active nav link based on scroll position
  let currentId = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 130) {
      currentId = sec.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
  });
});


// ── 3. Mobile Hamburger Menu ─────────────────
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navMenu.classList.toggle('open');
  // Prevent body scroll when menu is open
  document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
});

// Close menu when any nav link is clicked
navMenu.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});


// ── 4. Typing / Typewriter Animation ─────────
const typedEl  = document.getElementById('typed');
const words    = [
  'Web Developer.',
  'Problem Solver.',
  'AI Enthusiast.',
  'CSE Student.'
];
let wordIdx    = 0;
let charIdx    = 0;
let isDeleting = false;
const TYPE_SPEED = 95;    // ms per character while typing
const DEL_SPEED  = 55;    // ms per character while deleting
const PAUSE_MS   = 1800;  // pause after full word is typed

function typeWriter() {
  const word    = words[wordIdx];
  const current = isDeleting
    ? word.substring(0, charIdx - 1)
    : word.substring(0, charIdx + 1);

  typedEl.textContent = current;

  if (!isDeleting && current === word) {
    // Word complete — wait then start deleting
    setTimeout(() => { isDeleting = true; typeWriter(); }, PAUSE_MS);
    return;
  }

  if (isDeleting && current === '') {
    // Deletion complete — move to next word
    isDeleting = false;
    wordIdx    = (wordIdx + 1) % words.length;
    charIdx    = 0;
    setTimeout(typeWriter, 350);
    return;
  }

  charIdx = isDeleting ? charIdx - 1 : charIdx + 1;
  setTimeout(typeWriter, isDeleting ? DEL_SPEED : TYPE_SPEED);
}

// Start typing animation on page load
typeWriter();


// ── 5. Scroll Reveal Animations ──────────────
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, idx) => {
    if (entry.isIntersecting) {
      // Stagger each element slightly for a cascade effect
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, idx * 90);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));


// ── 6. Skill Bar Fill Animations ─────────────
const skillFills = document.querySelectorAll('.skill-fill');

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill  = entry.target;
      const width = fill.getAttribute('data-w');
      // Animate width from 0 to the target percentage
      fill.style.width = `${width}%`;
      skillObserver.unobserve(fill);
    }
  });
}, { threshold: 0.3 });

skillFills.forEach(fill => skillObserver.observe(fill));


// ── 7. Contact Form Validation ────────────────
const form        = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

// Helper: show or clear an error message for a field
function setError(fieldId, errId, message) {
  const field = document.getElementById(fieldId);
  const err   = document.getElementById(errId);
  if (message) {
    field.classList.add('error');
    err.textContent = message;
    return false; // validation failed
  } else {
    field.classList.remove('error');
    err.textContent = '';
    return true;  // validation passed
  }
}

// Simple email format check
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

form.addEventListener('submit', (e) => {
  e.preventDefault();

  // Read field values
  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const subject = document.getElementById('subject').value.trim();
  const message = document.getElementById('message').value.trim();

  // Validate each field
  const v1 = setError('name',    'nameErr',    name    ? '' : 'Please enter your name.');
  const v2 = setError('email',   'emailErr',   emailRegex.test(email) ? '' : 'Enter a valid email address.');
  const v3 = setError('subject', 'subjectErr', subject ? '' : 'Please enter a subject.');
  const v4 = setError('message', 'msgErr',     message.length >= 10   ? '' : 'Message must be at least 10 characters.');

  // All fields valid → simulate form submission
  if (v1 && v2 && v3 && v4) {
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled    = true;
    btn.textContent = 'Sending…';

    // Simulate async API call (replace with real fetch() in production)
    setTimeout(() => {
      form.reset();
      formSuccess.classList.add('show');
      btn.disabled  = false;
      btn.innerHTML = 'Send Message <i class="bx bx-send"></i>';
      // Hide success message after 5 seconds
      setTimeout(() => formSuccess.classList.remove('show'), 5000);
    }, 1200);
  }
});

// Live validation — clear error as user types in each field
['name', 'email', 'subject', 'message'].forEach(id => {
  document.getElementById(id).addEventListener('input', () => {
    document.getElementById(id).classList.remove('error');
    const errMap = { name:'nameErr', email:'emailErr', subject:'subjectErr', message:'msgErr' };
    const errEl  = document.getElementById(errMap[id]);
    if (errEl) errEl.textContent = '';
  });
});