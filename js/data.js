/* ==========================================================
   data.js — TODO el contenido editable de ECO 3D está aquí.
   Para actualizar textos, cifras o agregar fotos/videos NO hace
   falta tocar el resto del código: edita este archivo.

   Los textos marcados con [ ... ] son datos pendientes.
   ========================================================== */
const ECO3D = {
  /* ---------- Contacto (pie de página y formulario) ---------- */
  contact: {
    email: 'correo@ejemplo.com',        // [cambiar] correo que recibe los mensajes
    city: 'Itagüí, Antioquia',
    whatsapp: '[+57 000 000 0000]'      // [cambiar]
  },

  /* ---------- Composición del filamento (suma 100 %) ---------- */
  composition: [
    {
      id: 'nfu', name: 'Caucho micronizado de NFU', pct: 40, color: 'var(--c-nfu)',
      short: 'Neumáticos fuera de uso con una segunda vida.',
      text: 'Caucho de llantas fuera de uso que llega ya triturado y micronizado. En cada carrete de 1 kg hay cerca de 400 g de caucho recuperado.'
    },
    {
      id: 'pp', name: 'Polipropileno (PP)', pct: 58, color: 'var(--c-pp)',
      short: 'La matriz que da forma al filamento.',
      text: 'El polipropileno es el plástico base que se funde y se extruye. Rodea las partículas de caucho y permite imprimir capa a capa.'
    },
    {
      id: 'add', name: 'PP-g-MA (compatibilizante)', pct: 2, color: 'var(--c-add)',
      short: 'El “pegamento” entre caucho y plástico.',
      text: 'Es un aditivo de polipropileno injertado con anhídrido maleico. Ayuda a que el caucho y el polipropileno se adhieran mejor entre sí.'
    }
  ],

  /* ---------- Puntos interactivos sobre la imagen del producto ----------
     x, y = posición en % sobre la imagen (0–100).
     Cuando pongas tu foto real, ajusta x e y a donde quieras cada punto. */
  productHotspots: [
    { x: 50, y: 74, title: 'Carrete de 1 kg', text: 'Cada carrete contiene cerca de 400 g de caucho de llantas fuera de uso (40 % de la mezcla).' },
    { x: 84, y: 30, title: 'Filamento', text: 'Polipropileno con partículas de caucho micronizado. Aspecto y acabado: [describir con el prototipo real].' },
    { x: 20, y: 70, title: 'Empaque protector', text: 'Se entrega con empaque al vacío y gel de sílice para proteger el material de la humedad.' },
    { x: 18, y: 24, title: 'Hecho en Itagüí', text: 'Se produce en Itagüí, Antioquia, con caucho recuperado de la región.' }
  ],

  /* ---------- Propiedades físicas ----------
     value: null  → muestra “Por medir”.
     Cuando tengas el dato de laboratorio escribe, por ejemplo:
        value: 28, max: 60      (max es solo para dibujar la barra)
     unit y standard (norma de ensayo) ya están listos. */
  properties: [
    { id: 'tension', name: 'Resistencia a la tracción', value: null, max: null, unit: 'MPa', standard: 'ASTM D638',
      why: 'Cuánta fuerza de estiramiento aguanta una pieza antes de romperse.' },
    { id: 'elong', name: 'Elongación a la rotura', value: null, max: null, unit: '%', standard: 'ASTM D638',
      why: 'Cuánto se puede estirar antes de romperse. El caucho suele aportar flexibilidad.' },
    { id: 'shore', name: 'Dureza Shore', value: null, max: null, unit: 'Shore', standard: 'ASTM D2240',
      why: 'Qué tan blanda o dura se siente la pieza al presionarla.' },
    { id: 'impact', name: 'Resistencia al impacto', value: null, max: null, unit: 'kJ/m²', standard: 'ISO 179 / ASTM D256',
      why: 'Capacidad de absorber golpes sin quebrarse.' },
    { id: 'flex', name: 'Módulo de flexión', value: null, max: null, unit: 'MPa', standard: 'ASTM D790',
      why: 'Rigidez de la pieza: qué tanto se dobla al aplicarle carga.' },
    { id: 'dens', name: 'Densidad', value: null, max: null, unit: 'g/cm³', standard: 'ASTM D792',
      why: 'Peso del material por volumen; influye en el peso final de tus piezas.' },
    { id: 'temp', name: 'Temperatura de impresión', value: null, max: null, unit: '°C', standard: 'Prueba de impresión',
      why: 'Rango recomendado de la boquilla para obtener buena adhesión entre capas.' },
    { id: 'diam', name: 'Diámetro del filamento', value: null, max: null, unit: 'mm', standard: 'Control dimensional',
      why: 'Un diámetro constante (por ejemplo 1,75 mm [confirmar]) evita atascos y fallas de extrusión.' }
  ],

  /* ---------- Proceso: de la llanta al filamento ---------- */
  process: [
    { title: 'Neumático fuera de uso', text: 'Las llantas que ya cumplieron su vida útil dejan de ser un residuo problemático y se vuelven materia prima.' },
    { title: 'Trituración y micronizado', text: 'El caucho se adquiere ya triturado y micronizado a un proveedor en Caldas, Antioquia.' },
    { title: 'Secado y dosificación', text: 'Los materiales se secan y se dosifican con exactitud: 40 % caucho, 58 % polipropileno y 2 % compatibilizante.' },
    { title: 'Mezclado y extrusión', text: 'La mezcla se funde y se extruye en forma de hilo continuo.' },
    { title: 'Calidad y empaque', text: 'Se enfría, se controla la calidad, se enrolla en carretes de 1 kg y se empaca al vacío con gel de sílice.' }
  ],

  /* ---------- Proyección del estudio financiero (año 1 a 5) ---------- */
  projection: {
    rubberShare: 0.4,
    years: [
      { year: 1, kg: 2550 }, { year: 2, kg: 4080 }, { year: 3, kg: 5610 },
      { year: 4, kg: 7140 }, { year: 5, kg: 8670 }
    ]
  },

  /* ---------- Por qué elegir ECO 3D ---------- */
  advantages: [
    { icon: '♻️', title: 'Economía circular real', text: 'Hasta 40 % de cada carrete es caucho recuperado de llantas fuera de uso.' },
    { icon: '🌱', title: 'Menos polímero virgen', text: 'Por cada kg de filamento se reemplazan cerca de 400 g de plástico por caucho recuperado.' },
    { icon: '🏭', title: 'Producido en Antioquia', text: 'Fabricación en Itagüí, con cadena de suministro regional.' },
    { icon: '📦', title: 'Listo para guardar', text: 'Empaque al vacío con gel de sílice para conservarlo seco hasta que lo uses.' },
    { icon: '🛠️', title: 'Pensado para piezas flexibles y resistentes', text: 'El caucho busca aportar tenacidad y flexibilidad. Datos de laboratorio: [por validar].', pending: true },
    { icon: '💰', title: 'Precio competitivo', text: 'Rango de venta propuesto: $60.000 a $75.000 COP por kg. [confirmar precio final]', pending: true }
  ],

  /* ---------- Galería de prototipos ----------
     1) Copia tus fotos a assets/images/ y tus videos a assets/videos/
     2) Cambia src por el nombre real del archivo (o agrega más líneas).
     type: 'image' | 'video'. wide: true hace la tarjeta más ancha.
     poster = imagen de portada del video (opcional). */
  gallery: [
    { type: 'image', src: 'assets/images/prototipo-01.jpg', title: 'Prototipo 01', caption: '[Describe qué se imprimió y qué la hace especial]', wide: true },
    { type: 'image', src: 'assets/images/prototipo-02.jpg', title: 'Prototipo 02', caption: '[Dato interesante de esta pieza]' },
    { type: 'video', src: 'assets/videos/impresion-01.mp4', poster: 'assets/images/impresion-01.jpg', title: 'Imprimiendo con ECO 3D', caption: '[Qué se ve en el video]' },
    { type: 'image', src: 'assets/images/filamento-detalle.jpg', title: 'Detalle del filamento', caption: '[Partículas de caucho visibles en el hilo]' },
    { type: 'image', src: 'assets/images/carrete.jpg', title: 'Carrete de 1 kg', caption: '[Empaque, etiqueta, presentación]' }
  ]
};
