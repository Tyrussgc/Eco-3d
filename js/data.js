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
    { x: 84, y: 30, title: 'Filamento', text: 'Polipropileno con partículas de caucho micronizado. Aspecto y acabado: color negro, textura lisa, resistente y flexible.' },
    { x: 20, y: 70, title: 'Empaque protector', text: 'Se entrega con empaque al vacío y gel de sílice para proteger el material de la humedad.' },
    { x: 18, y: 24, title: 'Hecho en Itagüí', text: 'Se produce en Itagüí, Antioquia, con caucho recuperado de la región.' }
  ],

  /* ---------- Propiedades físicas ----------
     Los rangos se muestran directamente en value. Si se dispone de un
     valor único y un máximo, max puede usarse para dibujar la barra. */
  properties: [
    { id: 'tension', name: 'Resistencia a la tracción', value: '18–22', max: null, unit: 'MPa', standard: 'ASTM D638',
      why: 'El agente compatibilizante (PP-g-MA) fortalece la unión entre el caucho y el polipropileno, evitando fracturas prematuras al someter la pieza a estiramiento.' },
    { id: 'elong', name: 'Elongación a la rotura', value: '150–200', max: null, unit: '%', standard: 'ASTM D638',
      why: 'Permite que las piezas se estiren y flexionen sin quebrarse, recuperando su forma con facilidad después de ser comprimidas.' },
    { id: 'shore', name: 'Dureza Shore', value: '92A–95A', max: null, unit: '', standard: 'ASTM D2240',
      why: 'Textura semiflexible comparable al TPU comercial: lo bastante firme para fluir sin atascos en la impresora y resistente al desgaste.' },
    { id: 'impact', name: 'Resistencia al impacto', value: '25–35', max: null, unit: 'kJ/m² (Izod)', standard: 'ISO 179 / ASTM D256',
      why: 'El 40 % de caucho micronizado de neumático absorbe golpes fuertes y amortigua vibraciones mucho mejor que un plástico rígido estándar.' },
    { id: 'flex', name: 'Módulo de flexión', value: '450–650', max: null, unit: 'MPa', standard: 'ASTM D790',
      why: 'Combina estabilidad estructural con elasticidad controlada, ideal para piezas funcionales, soportes y protectores sometidos a doblez.' },
    { id: 'dens', name: 'Densidad', value: '1,00', max: null, unit: 'g/cm³', standard: 'ASTM D792',
      why: 'Más liviano que el PLA o el TPU tradicionales, lo que ofrece mayor rendimiento en metros de filamento por cada carrete de 1 kg.' },
    { id: 'temp', name: 'Temperatura de impresión', value: '170–200', max: null, unit: '°C', standard: 'Prueba de impresión',
      why: 'Extrusión estable a temperaturas moderadas en impresoras FDM convencionales, sin necesidad de hotends de alta temperatura.' },
    { id: 'diam', name: 'Diámetro del filamento', value: '1,75 ± 0,03', max: null, unit: 'mm', standard: 'Control dimensional',
      why: 'Monitoreado en línea con micrómetro láser bidireccional para garantizar capas uniformes y alimentación constante (opción industrial en 2,85 mm).' }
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
    { icon: '🛠️', title: 'Pensado para piezas flexibles y resistentes', text: 'El caucho busca aportar tenacidad y flexibilidad.' },
    { icon: '💰', title: 'Precio competitivo', text: 'Rango de venta propuesto: $60.000 a $75.000 COP por kg.'}
  ],

  /* ---------- Galería de prototipos ----------
     1) Copia tus fotos a assets/images/ y tus videos a assets/videos/
     2) Cambia src por el nombre real del archivo (o agrega más líneas).
     type: 'image' | 'video'. wide: true hace la tarjeta más ancha.
     poster = imagen de portada del video (opcional). */
  gallery: [
    { type: 'image', src: 'assets/images/prototipo-01.jpg', title: 'Prototipo 01', caption: 'Prototipo de un objeto funcional como un casco con un diseño innovador, estético y resistente', wide: true },
    { type: 'image', src: 'assets/images/Mezcladora.jpeg', title: 'Mezcladora', caption: 'Proceso de mezclado del material' },
    { type: 'image', src: 'assets/images/Tolva deshumidificadora.jpeg', title: 'Tolva deshumidificadora', caption: 'Preparación del material antes de la extrusión' },
    { type: 'video', src: 'assets/videos/impresion-01.mp4', title: 'Imprimiendo con ECO 3D', caption: 'Proceso de impresión del material' },
    { type: 'video', src: 'assets/videos/Grabación Esfera.mp4', title: 'Prototipo esfera', caption: 'Prueba de impresión de una esfera' },
    { type: 'video', src: 'assets/videos/Grabación Orugas Rober.mp4', title: 'Prototipo de orugas', caption: 'Prueba de impresión de orugas' },
    { type: 'video', src: 'assets/videos/Grabación Persiana Panal.mp4', title: 'Persiana panal', caption: 'Prueba de impresión de una persiana tipo panal' },
    { type: 'image', src: 'assets/images/filamento-detalle.jpg', title: 'Detalle del filamento', caption: '[Partículas de caucho visibles en el hilo]' },
    { type: 'image', src: 'assets/images/carrete.jpg', title: 'Carrete de 1 kg', caption: '[Empaque, etiqueta, presentación]' }
  ]
};
