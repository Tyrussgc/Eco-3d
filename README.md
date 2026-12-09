# ECO 3D — Sitio web del filamento

Página estática (HTML + CSS + JavaScript, sin dependencias) para presentar el filamento ECO 3D: 40 % caucho micronizado de NFU, 58 % polipropileno y 2 % PP-g-MA.

## Estructura

```
eco3d/
├── index.html            Estructura de la página (secciones)
├── css/
│   ├── variables.css     Colores y tipografías
│   ├── base.css          Reset y estilos generales
│   ├── layout.css        Cabecera, secciones, rejillas
│   └── components.css    Tarjetas, hotspots, gráfico, galería…
├── js/
│   ├── data.js           ★ Todo el contenido editable
│   ├── ui.js             Menú, animaciones, contadores
│   ├── hotspots.js       Puntos interactivos sobre imágenes
│   ├── composition.js    Gráfico circular de composición
│   ├── properties.js     Tarjetas de propiedades físicas
│   ├── impact.js         Proceso, proyección y ventajas
│   ├── gallery.js        Galería de prototipos + ampliación
│   └── main.js           Arranque de los módulos
└── assets/
    ├── images/           Tus fotos
    └── videos/           Tus videos
```

## Cómo verla

Abre `index.html` con doble clic, o usa la extensión *Live Server* de VS Code.

## Cómo publicarla gratis con GitHub Pages

1. Crea un repositorio y sube todo el contenido de esta carpeta.
2. En el repositorio: **Settings → Pages → Branch: `main` / carpeta `/ (root)` → Save**.
3. En un par de minutos queda en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

## Cómo agregar tu contenido

| Qué quieres hacer | Dónde |
|---|---|
| Cambiar textos, correo, ciudad | `js/data.js` |
| Cargar resultados de laboratorio | `js/data.js` → `properties` (cambia `value: null` por el número y, opcionalmente, `max`) |
| Agregar fotos o videos a la galería | Copia el archivo a `assets/` y agrega una línea en `js/data.js` → `gallery` |
| Usar tu foto como imagen principal | Descomenta el `<img>` del `hero` en `index.html` y borra el `<svg class="art">`; ajusta `x`/`y` de `productHotspots` en `js/data.js` |
| Cambiar colores | `css/variables.css` |

## Datos pendientes

Todo lo marcado con `[ ... ]` o con la etiqueta “Por validar” en la página son datos que aún no se han medido o confirmado (propiedades físicas, precio final, diámetro, contacto). Las cifras de proyección (kg por año) vienen del estudio financiero y son un escenario, no un resultado medido.
