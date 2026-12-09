/* impact.js — pasos del proceso, explorador de proyección y ventajas */
const Impact = {
  init() {
    this.renderSteps();
    this.renderExplorer();
    this.renderAdvantages();
  },

  renderSteps() {
    const wrap = document.getElementById('steps');
    wrap.innerHTML = ECO3D.process.map((s) =>
      `<button type="button" class="step"><strong>${UI.esc(s.title)}</strong><span>${UI.esc(s.text)}</span></button>`
    ).join('');
    UI.initTouchToggle('.step');
  },

  renderExplorer() {
    const { years, rubberShare } = ECO3D.projection;
    const tabs = document.getElementById('year-tabs');
    const maxKg = Math.max(...years.map((y) => y.kg));
    const outKg = document.getElementById('out-kg');
    const outNfu = document.getElementById('out-nfu');
    const outSpools = document.getElementById('out-spools');
    const bar = document.getElementById('out-bar');

    const select = (year) => {
      const y = years.find((v) => v.year === year);
      tabs.querySelectorAll('.tab').forEach((t) => t.setAttribute('aria-selected', Number(t.dataset.year) === year));
      UI.animateNumber(outKg, y.kg);
      UI.animateNumber(outNfu, Math.round(y.kg * rubberShare));
      UI.animateNumber(outSpools, y.kg);
      bar.style.width = (y.kg / maxKg) * 100 + '%';
    };

    tabs.innerHTML = years.map((y) =>
      `<button type="button" class="tab" role="tab" data-year="${y.year}" aria-selected="false">Año ${y.year}</button>`).join('');
    tabs.addEventListener('click', (e) => { const t = e.target.closest('.tab'); if (t) select(Number(t.dataset.year)); });
    // Al pasar el ratón también se actualiza (más dinámico).
    tabs.addEventListener('mouseover', (e) => { const t = e.target.closest('.tab'); if (t) select(Number(t.dataset.year)); });
    select(years[0].year);
  },

  renderAdvantages() {
    const grid = document.getElementById('advantages');
    grid.innerHTML = ECO3D.advantages.map((a) => `
      <article class="adv reveal">
        <span class="ico" aria-hidden="true">${a.icon}</span>
        <h3>${UI.esc(a.title)}</h3>
        <p>${UI.esc(a.text)}</p>
        ${a.pending ? '<span class="tag">Por validar</span>' : ''}
      </article>`).join('');
  }
};
