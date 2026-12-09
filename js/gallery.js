/* gallery.js — galería de prototipos (imágenes y videos) + ventana ampliada.
   Si un archivo todavía no existe, se muestra un espacio de plantilla. */
const Gallery = {
  init() {
    const wrap = document.getElementById('gallery');
    const dlg = document.getElementById('lightbox');
    const body = document.getElementById('lightbox-body');
    const cap = document.getElementById('lightbox-cap');

    ECO3D.gallery.forEach((g) => {
      const fig = document.createElement('figure');
      fig.className = 'shot reveal' + (g.wide ? ' shot--wide' : '');
      fig.tabIndex = 0;
      fig.setAttribute('role', 'button');
      fig.setAttribute('aria-label', `Ampliar: ${g.title}`);
      fig.dataset.loaded = 'false';

      const isVideo = g.type === 'video';
      fig.innerHTML = `
        <div class="placeholder"><strong>${UI.esc(g.title)}</strong><span>Agrega <code>${UI.esc(g.src)}</code></span></div>
        <span class="badge">${isVideo ? '▶ Video' : 'Foto'}</span>
        <figcaption><b>${UI.esc(g.title)}</b>${UI.esc(g.caption)}</figcaption>`;

      const media = document.createElement(isVideo ? 'video' : 'img');
      if (isVideo) {
        media.muted = true; media.loop = true; media.playsInline = true; media.preload = 'metadata';
        if (g.poster) media.poster = g.poster;
        media.addEventListener('loadeddata', () => { fig.dataset.loaded = 'true'; });
        // Al pasar el ratón el video se reproduce solo.
        fig.addEventListener('mouseenter', () => media.play().catch(() => {}));
        fig.addEventListener('mouseleave', () => media.pause());
      } else {
        media.alt = g.title;
        media.loading = 'lazy';
        media.addEventListener('load', () => { fig.dataset.loaded = 'true'; });
      }
      media.addEventListener('error', () => media.remove()); // archivo ausente → queda la plantilla
      media.src = g.src;
      fig.insertBefore(media, fig.querySelector('.badge'));
      wrap.appendChild(fig);

      const open = () => {
        if (fig.dataset.loaded !== 'true') return; // no abrir plantillas vacías
        body.innerHTML = '';
        const big = document.createElement(isVideo ? 'video' : 'img');
        big.src = g.src;
        if (isVideo) { big.controls = true; big.autoplay = true; big.playsInline = true; } else { big.alt = g.title; }
        body.appendChild(big);
        cap.innerHTML = `<strong>${UI.esc(g.title)}</strong><p class="muted">${UI.esc(g.caption)}</p>`;
        dlg.showModal();
      };
      fig.addEventListener('click', open);
      fig.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    });

    const close = () => { dlg.close(); body.innerHTML = ''; };
    document.getElementById('lightbox-close').addEventListener('click', close);
    dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); });
    dlg.addEventListener('close', () => { body.innerHTML = ''; });
  }
};
