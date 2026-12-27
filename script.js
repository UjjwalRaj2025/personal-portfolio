'use strict';


const navbar   = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

function onScroll() {
  if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 30);

  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 100) current = s.id;
  });
  if (sections.length && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
    current = sections[sections.length - 1].id;
  }
  navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${current}`));
}


const burger  = document.getElementById('hamburger');
const navMenu = document.getElementById('navLinks');

function closeMenu() {
  if (!burger || !navMenu) return;
  burger.classList.remove('open');
  navMenu.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
}

if (burger && navMenu) {
  burger.addEventListener('click', () => {
    const open = burger.classList.toggle('open');
    navMenu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
  });
  navMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMenu();
  });
}


document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (!href || href === '#') {
      e.preventDefault();
      return;
    }
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    window.scrollTo({ top: target.offsetTop - 68, behavior: 'smooth' });
  });
});


const roles   = ['an Engineer', 'a Programmer', 'a Frontend Developer'];
const tw      = document.getElementById('typewriter');
let ri = 0, ci = 0, del = false, paused = false;

function type() {
  if (!tw || paused) return;
  const word = roles[ri];
  if (del) {
    tw.textContent = word.slice(0, --ci);
    if (ci === 0) { del = false; ri = (ri + 1) % roles.length; pause(350); return; }
    setTimeout(type, 60);
  } else {
    tw.textContent = word.slice(0, ++ci);
    if (ci === word.length) { pause(2000); del = true; return; }
    setTimeout(type, 95);
  }
}
function pause(ms) { paused = true; setTimeout(() => { paused = false; type(); }, ms); }
if (tw) type();


let barsDone = false;

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  const skillsSec = document.getElementById('skills');
  if (skillsSec) {
    const so = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !barsDone) {
        barsDone = true;
        document.querySelectorAll('.bar-fill').forEach(bar => {
          setTimeout(() => { bar.style.width = bar.dataset.w + '%'; }, 120);
        });
        so.disconnect();
      }
    }, { threshold: 0.2 });
    so.observe(skillsSec);
  }
} else {
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
  document.querySelectorAll('.bar-fill').forEach(bar => {
    bar.style.width = bar.dataset.w + '%';
  });
}


const CONTACT_EMAIL = 'ujjwal2007r@gmail.com';
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

const form    = document.getElementById('contact-form');
const subBtn  = document.getElementById('submit-btn');
const subTxt  = document.getElementById('submit-txt');
const success = document.getElementById('f-success');
const errBox  = document.getElementById('f-error');
let statusTimer = null;

function setErr(id, msg) {
  const el = document.getElementById(id + '-err');
  const inp = document.getElementById(id);
  if (el)  el.textContent = msg;
  if (inp) inp.classList.toggle('err', !!msg);
}
function clearAll() {
  ['name','email','subject','message'].forEach(id => setErr(id, ''));
}
function hideBanners() {
  clearTimeout(statusTimer);
  if (success) {
    success.classList.remove('show');
    success.textContent = '';
  }
  if (errBox) {
    errBox.classList.remove('show');
    errBox.textContent = '';
  }
}
function showSuccess(msg) {
  if (!success) return;
  success.textContent = msg;
  success.classList.add('show');
  statusTimer = setTimeout(() => success.classList.remove('show'), 7000);
}
function showError(msg, mailtoHref) {
  if (!errBox) return;
  errBox.textContent = '';
  const text = document.createElement('span');
  text.textContent = msg;
  errBox.appendChild(text);
  if (mailtoHref) {
    const link = document.createElement('a');
    link.href = mailtoHref;
    link.textContent = `Send via your email app to ${CONTACT_EMAIL}`;
    errBox.appendChild(link);
  }
  errBox.classList.add('show');
}
function buildMailto(name, email, subject, message) {
  const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

if (form && subBtn && subTxt) {
  ['name', 'email', 'subject', 'message'].forEach(id => {
    const inp = document.getElementById(id);
    if (inp) inp.addEventListener('input', () => setErr(id, ''));
  });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    clearAll();
    hideBanners();

    const name    = document.getElementById('name').value.trim();
    const email   = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();
    const honeyEl = document.getElementById('honey');
    const honey   = honeyEl ? honeyEl.value : '';
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    let ok = true;
    if (!name)               { setErr('name',    'Please enter your name.');      ok = false; }
    if (!emailOk)            { setErr('email',   'Enter a valid email address.'); ok = false; }
    if (!subject)            { setErr('subject', 'Please enter a subject.');      ok = false; }
    if (message.length < 10) { setErr('message', 'Message must be at least 10 characters.'); ok = false; }
    if (!ok) return;

    // Honeypot check: quietly ignore likely automated submissions
    if (honey) {
      form.reset();
      showSuccess('Message sent successfully! Thank you for reaching out.');
      return;
    }

    const mailtoHref = buildMailto(name, email, subject, message);

    if (window.location.protocol === 'file:') {
      showError(
        'Direct form sending requires running this site over HTTP/HTTPS (for example, Live Server or GitHub Pages).',
        mailtoHref
      );
      return;
    }

    subBtn.disabled    = true;
    subTxt.textContent = 'Sending…';

    const controller = new AbortController();
    const timeoutId  = setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name,
          email,
          _subject: `Portfolio Contact: ${subject}`,
          subject,
          message,
          _template: 'table',
          _honey: honey
        }),
        signal: controller.signal
      });

      let data = {};
      try {
        data = await response.json();
      } catch (_) {
        data = {};
      }

      const delivered = response.ok && (data.success === 'true' || data.success === true || data.ok === true);
      if (!delivered) {
        const detail = (data.error && data.error.message) || data.message || `Request failed (${response.status}).`;
        throw new Error(detail);
      }

      form.reset();
      showSuccess('Message sent successfully! I will get back to you soon.');
    } catch (err) {
      const msg = err.name === 'AbortError'
        ? 'Request timed out. Please try again or use your email app.'
        : `Could not send message automatically: ${err.message || 'Network error.'}`;
      showError(msg, mailtoHref);
    } finally {
      clearTimeout(timeoutId);
      subBtn.disabled    = false;
      subTxt.textContent = 'Send Message';
    }
  });
}
