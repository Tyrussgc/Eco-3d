/* composition.js — gráfico circular interactivo + lista de ingredientes */
const Composition = {
  init() {
    const svg = document.getElementById('donut-svg');
    const donut = document.getElementById('donut');
    const legend = document.getElementById('legend');
    const pctEl = document.getElementById('donut-pct');
    const nameEl = document.getElementById('donut-name');
    const NS = 'http://www.w3.org/2000/svg';
    let start = 0;

    ECO3D.composition.forEach((c) => {
      // Cada segmento es un círculo con pathLength=100: el % se usa directamente.
      const seg = document.createElementNS(NS, 'circle');
      seg.setAttribute('cx', 100); seg.setAttribute('cy', 100); seg.setAttribute('r', 70);
      seg.setAttribute('pathLength', 100);
      seg.setAttribute('stroke-dasharray', `${Math.max(c.pct - 0.8, 0.4)} ${100 - Math.max(c.pct - 0.8, 0.4)}`);
      seg.setAttribute('stroke-dashoffset', -start);
      seg.setAttribute('stroke', c.color);
      seg.dataset.id = c.id;
      svg.appendChild(seg);
      start += c.pct;

      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'legend-item';
      item.dataset.id = c.id;
      item.style.setProperty('--swatch', c.color);
      item.innerHTML = `<span class="dot"></span><span><strong>${UI.esc(c.name)}</strong><small>${UI.esc(c.text)}</small></span><span class="pct">${c.pct} %</span>`;
      legend.appendChild(item);
    });

    const activate = (id) => {
      const c = ECO3D.composition.find((x) => x.id === id);
      donut.classList.toggle('has-active', !!c);
      svg.querySelectorAll('circle').forEach((s) => s.classList.toggle('is-active', s.dataset.id === id));
      legend.querySelectorAll('.legend-item').forEach((l) => l.classList.toggle('is-active', l.dataset.id === id));
      pctEl.textContent = c ? `${c.pct} %` : '100 %';
      nameEl.textContent = c ? c.name : 'ECO 3D';
    };

    [svg, legend].forEach((root) => {
      root.addEventListener('mouseover', (e) => { const t = e.target.closest('[data-id]'); if (t) activate(t.dataset.id); });
      root.addEventListener('mouseleave', () => activate(null));
      root.addEventListener('focusin', (e) => { const t = e.target.closest('[data-id]'); if (t) activate(t.dataset.id); });
      root.addEventListener('focusout', () => activate(null));
      root.addEventListener('click', (e) => { const t = e.target.closest('[data-id]'); if (t) activate(t.dataset.id); });
    });
  }
};
