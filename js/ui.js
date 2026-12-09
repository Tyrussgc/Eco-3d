/* ui.js — utilidades generales: menú, aparición al hacer scroll,
   contadores animados y formato de números. */
const UI = {
  reduceMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,

  /** Escapa texto para insertarlo de forma segura en HTML. */
  esc(text) {
    return String(text).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  },

  fmt(n) { return Number(n).toLocaleString('es-CO'); },

  /** Anima un número dentro de un elemento. */
  animateNumber(el, to, duration = 900) {
    const from = Number(el.dataset.current || 0);
    el.dataset.current = to;
    if (UI.reduceMotion) { el.textContent = UI.fmt(to); return; }
    const t0 = performance.now();
    const step = (t) => {
      const p = Math.min((t - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = UI.fmt(Math.round(from + (to - from) * eased));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  },

  initNav() {
    const header = document.querySelector('.site-header');
    const toggle = document.querySelector('.nav-toggle');
    const menu = document.getElementById('menu');
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    toggle.addEventListener('click', () => {
      const open = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open);
    });
    menu.addEventListener('click', (e) => {
      if (e.target.closest('a')) { menu.classList.remove('is-open'); toggle.setAttribute('aria-expanded', false); }
    });
  },

  /** Muestra los elementos .reveal al entrar en pantalla. */
  initReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) { items.forEach((i) => i.classList.add('is-visible')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    items.forEach((i) => io.observe(i));
  },

  /** Cuenta de 0 al valor de data-count cuando el elemento aparece. */
  initCounters() {
    const els = document.querySelectorAll('[data-count]');
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        UI.animateNumber(e.target, Number(e.target.dataset.count), 1200);
        io.unobserve(e.target);
      });
    }, { threshold: 0.6 });
    els.forEach((el) => io.observe(el));
  },

  /** En pantallas táctiles no existe “pasar el ratón”: un toque abre/cierra. */
  initTouchToggle(selector) {
    document.querySelectorAll(selector).forEach((el) => {
      el.addEventListener('click', () => {
        const wasOpen = el.classList.contains('is-open');
        document.querySelectorAll(selector).forEach((o) => o.classList.remove('is-open'));
        if (!wasOpen) el.classList.add('is-open');
      });
    });
  }
};
