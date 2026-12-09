/* main.js — arranca todos los módulos cuando la página está lista */
document.addEventListener('DOMContentLoaded', () => {
  // Puntos interactivos sobre la imagen principal
  Hotspots.render(document.getElementById('hero-media'), ECO3D.productHotspots);

  // Módulos de contenido (cada uno vive en su propio archivo de js/)
  Composition.init();
  Properties.init();
  Impact.init();
  Gallery.init();

  // Contacto
  const { email, city, whatsapp } = ECO3D.contact;
  document.getElementById('contact-info').innerHTML =
    `${UI.esc(city)}<br>${UI.esc(email)}<br>WhatsApp: ${UI.esc(whatsapp)}`;
  document.getElementById('footer-city').textContent = city;
  document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const body = `${f.get('mensaje')}\n\n— ${f.get('nombre')} (${f.get('correo')})`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent('Consulta ECO 3D')}&body=${encodeURIComponent(body)}`;
  });

  // Efectos generales (al final, cuando ya existen todos los elementos)
  UI.initNav();
  UI.initReveal();
  UI.initCounters();
});
