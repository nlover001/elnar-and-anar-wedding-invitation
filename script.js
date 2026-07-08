/* =========================================================
   ELNAR & ANAR — WEDDING INVITATION
   Vanilla JS: cover opening, live countdown, scroll reveal,
   dot-nav sync, and an RSVP form stub ready for a backend.
========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  initCover();
  initCountdown();
  initScrollReveal();
  initDotNav();
  initRsvpForm();
});

/* ---------------------------------------------------------
   1. COVER / SEAL — locks scrolling until opened
--------------------------------------------------------- */
function initCover() {
  const body = document.body;
  const cover = document.getElementById('cover');
  const openBtn = document.getElementById('openInvitation');
  if (!cover || !openBtn) return;

  body.classList.add('locked');

  const openInvitation = () => {
    cover.classList.add('opening');
    body.classList.remove('locked');

    // Remove the cover from the accessibility tree and DOM flow
    // once its transition finishes, so it can't trap focus/scroll.
    window.setTimeout(() => {
      cover.setAttribute('aria-hidden', 'true');
      cover.style.display = 'none';
    }, 1200);
  };

  openBtn.addEventListener('click', openInvitation);

  // Allow Enter/Space (native for <button>) plus a graceful
  // fallback if someone taps the seal graphic itself.
  const seal = document.getElementById('seal');
  if (seal) seal.addEventListener('click', openInvitation);
}

/* ---------------------------------------------------------
   2. LIVE COUNTDOWN — Days / Hours / Minutes / Seconds
--------------------------------------------------------- */
function initCountdown() {
  // Wedding date & time: 12 September 2026, 19:00 (local time)
  const WEDDING_DATE = new Date('2026-09-12T19:00:00');

  const els = {
    days: document.getElementById('cd-days'),
    hours: document.getElementById('cd-hours'),
    minutes: document.getElementById('cd-minutes'),
    seconds: document.getElementById('cd-seconds'),
  };
  if (!els.days) return;

  const pad = (n) => String(Math.max(n, 0)).padStart(2, '0');

  function tick() {
    const diff = WEDDING_DATE.getTime() - Date.now();

    if (diff <= 0) {
      els.days.textContent = '00';
      els.hours.textContent = '00';
      els.minutes.textContent = '00';
      els.seconds.textContent = '00';
      clearInterval(timer);
      return;
    }

    const day = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hour = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const min = Math.floor((diff / (1000 * 60)) % 60);
    const sec = Math.floor((diff / 1000) % 60);

    els.days.textContent = pad(day);
    els.hours.textContent = pad(hour);
    els.minutes.textContent = pad(min);
    els.seconds.textContent = pad(sec);
  }

  tick();
  const timer = setInterval(tick, 1000);
}

/* ---------------------------------------------------------
   3. SCROLL REVEAL — fade-up elements as they enter view
--------------------------------------------------------- */
function initScrollReveal() {
  const targets = document.querySelectorAll('.fade-up');
  if (!('IntersectionObserver' in window) || targets.length === 0) {
    targets.forEach((el) => el.classList.add('in-view'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  targets.forEach((el) => observer.observe(el));
}

/* ---------------------------------------------------------
   4. DOT NAVIGATION — highlight the section in view
--------------------------------------------------------- */
function initDotNav() {
  const dots = document.querySelectorAll('.dot-nav .dot');
  const sections = Array.from(dots)
    .map((dot) => document.querySelector(dot.getAttribute('href')))
    .filter(Boolean);

  if (dots.length === 0 || sections.length === 0) return;

  const setActive = (id) => {
    dots.forEach((dot) => {
      dot.classList.toggle('active', dot.getAttribute('href') === `#${id}`);
    });
  };

  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { threshold: 0.5 }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ---------------------------------------------------------
   5. RSVP FORM — front-end only, ready for a backend later
--------------------------------------------------------- */
function initRsvpForm() {
  const form = document.getElementById('rsvpForm');
  const status = document.getElementById('formStatus');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    // Basic front-end validation feedback (native constraint API).
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const data = Object.fromEntries(new FormData(form).entries());

    /*
      ---------------------------------------------------------
      TODO (backend integration):
      Replace this stub with a real request, for example:

        fetch('https://your-endpoint.example.com/rsvp', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        })
          .then((res) => { ... })
          .catch((err) => { ... });

      `data` already contains: fullName, phone, attending,
      guests, message — matching the form's `name` attributes.
      ---------------------------------------------------------
    */
    console.log('RSVP submitted (no backend connected):', data);

    status.textContent = `Спасибо, ${data.fullName.split(' ')[0]}! Ваш ответ получен.`;
    form.reset();
  });
}
