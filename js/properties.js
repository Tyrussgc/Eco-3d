/* properties.js — tarjetas de propiedades físicas (datos en js/data.js) */
const Properties = {
  init() {
    const grid = document.getElementById('props');
    grid.innerHTML = ECO3D.properties.map((p) => {
      const has = p.value !== null && p.value !== undefined;
      const value = has
        ? `<div class="prop-value">${UI.esc(p.value)}<small>${UI.esc(p.unit)}</small></div>`
        : `<div class="prop-value is-pending">Por medir<small>${UI.esc(p.unit)}</small></div>`;
      const pct = has && p.max ? Math.min(100, (p.value / p.max) * 100) : 0;
      return `
        <article class="prop reveal" tabindex="0" aria-label="${UI.esc(p.name)}">
          <div><div class="prop-name">${UI.esc(p.name)}</div></div>
          <div>${value}${has && p.max ? `<div class="meter" style="margin-top:12px"><i data-w="${pct}"></i></div>` : ''}</div>
          <div class="prop-std">Norma: ${UI.esc(p.standard)}</div>
          <div class="prop-more"><strong>¿Qué significa?</strong><span>${UI.esc(p.why)}</span><span class="prop-std" style="color:inherit;opacity:.8">Ensayo: ${UI.esc(p.standard)}</span></div>
        </article>`;
    }).join('');

    UI.initTouchToggle('.prop');
    // Barras de medidor: se llenan cuando la tarjeta aparece en pantalla.
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const bar = e.target.querySelector('.meter > i');
        if (bar) bar.style.width = bar.dataset.w + '%';
        io.unobserve(e.target);
      }), { threshold: 0.4 });
      grid.querySelectorAll('.prop').forEach((c) => io.observe(c));
    } else {
      grid.querySelectorAll('.meter > i').forEach((b) => { b.style.width = b.dataset.w + '%'; });
    }
  }
};
