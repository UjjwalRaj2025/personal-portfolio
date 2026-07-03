'use strict';


const navbar   = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

function onScroll() {
  navbar.classList.toggle('scrolled', window.scrollY > 30);

  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 100) current = s.id;
  });
  navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${current}`));
}


const burger  = document.getElementById('hamburger');
const navMenu = document.getElementById('navLinks');

burger.addEventListener('click', () => {
  const open = burger.classList.toggle('open');
  navMenu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
});
navMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  burger.classList.remove('open');
  navMenu.classList.remove('open');
  burger.setAttribute('aria-expanded', false);
}));


document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    window.scrollTo({ top: target.offsetTop - 68, behavior: 'smooth' });
  });
});


const roles   = ['an Engineer', 'a Programmer', ' a Frontend Developer'];
const tw      = document.getElementById('typewriter');
let ri = 0, ci = 0, del = false, paused = false;

function type() {
  if (paused) return;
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
type();


function runCounter(el, target) {
  const start = performance.now();
  const tick  = now => {
    const p = Math.min((now - start) / 1400, 1);
    el.textContent = Math.round(p * p * target); // ease-in
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}


let countersDone = false;
let barsDone     = false;

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    observer.unobserve(entry.target);
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));


const statsEl = document.querySelector('.hero-stats');
if (statsEl) {
  const co = new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !countersDone) {
      countersDone = true;
      document.querySelectorAll('.count').forEach(el => runCounter(el, +el.dataset.target));
      co.disconnect();
    }
  }, { threshold: 0.5 });
  co.observe(statsEl);
}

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


const form    = document.getElementById('contact-form');
const subBtn  = document.getElementById('submit-btn');
const subTxt  = document.getElementById('submit-txt');
const success = document.getElementById('f-success');

function setErr(id, msg) {
  const el = document.getElementById(id + '-err');
  const inp = document.getElementById(id);
  if (el)  el.textContent = msg;
  if (inp) inp.classList.toggle('err', !!msg);
}
function clearAll() {
  ['name','email','subject','message'].forEach(id => setErr(id, ''));
}

form.addEventListener('submit', async e => {
  e.preventDefault();
  clearAll();
  success.classList.remove('show');

  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const subject = document.getElementById('subject').value.trim();
  const message = document.getElementById('message').value.trim();
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  let ok = true;
  if (!name)              { setErr('name',    'Please enter your name.');      ok = false; }
  if (!emailOk)           { setErr('email',   'Enter a valid email address.'); ok = false; }
  if (!subject)           { setErr('subject', 'Please enter a subject.');      ok = false; }
  if (message.length < 10){ setErr('message', 'Message is too short.');        ok = false; }
  if (!ok) return;

  subBtn.disabled   = true;
  subTxt.textContent = 'Sending…';

  await new Promise(r => setTimeout(r, 1600));

  subBtn.disabled   = false;
  subTxt.textContent = 'Send Message';
  form.reset();
  success.classList.add('show');
  setTimeout(() => success.classList.remove('show'), 5000);
});
