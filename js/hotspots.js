/* hotspots.js — puntos interactivos sobre una imagen.
   Uso: Hotspots.render(contenedor, [{x, y, title, text}, ...]) */
const Hotspots = {
  render(frame, list) {
    list.forEach((h, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'hotspot' + (h.x > 62 ? ' tip-left' : h.x < 38 ? ' tip-right' : '');
      b.style.setProperty('--x', h.x + '%');
      b.style.setProperty('--y', h.y + '%');
      b.setAttribute('aria-label', `${h.title}: ${h.text}`);
      b.innerHTML = `${i + 1}<span class="hotspot-tip" role="tooltip"><strong>${UI.esc(h.title)}</strong>${UI.esc(h.text)}</span>`;
      // Táctil: un toque abre este punto y cierra los demás.
      b.addEventListener('click', () => {
        const open = b.classList.contains('is-open');
        frame.querySelectorAll('.hotspot.is-open').forEach((o) => o.classList.remove('is-open'));
        if (!open) b.classList.add('is-open');
      });
      frame.appendChild(b);
    });
  }
};
