# Don Pollo · Landing Page Esencial

Página de una sola pantalla larga para la pollería **Don Pollo**. Hecha con HTML, CSS y JavaScript puros (sin librerías ni proceso de compilación), lista para subir a **Vercel**.

```
/
├── index.html          Textos y estructura de la página
├── css/styles.css      Estilos (colores y medidas en variables al inicio)
├── js/main.js          Comportamiento + CONFIGURACIÓN (WhatsApp, formulario, redes)
├── img/                Logo, fotos de productos, favicons e imagen para compartir
├── vercel.json         Caché y cabeceras de seguridad
├── robots.txt
└── README.md
```

---

## 1. Lo que falta completar (buscá `COMPLETAR`)

| Dónde | Qué falta |
|---|---|
| `index.html` (varios lugares) | **Ciudad** (título y descripción para buscadores y redes) |
| `js/main.js` → `CONFIG.social` | Instagram / Facebook (si están vacíos, no se muestran) |
| `index.html` → `<head>` | Cuando haya dominio: `canonical` y `og:url`. Y en el JSON-LD: `address`, `telephone`, `openingHours` |
| `robots.txt` | Cuando haya dominio, agregá: `Sitemap: https://TU-DOMINIO.com/sitemap.xml` |

Los textos pendientes dicen `[COMPLETAR …]`: reemplazalos directamente en `index.html`.

---

## 2. Cómo editar

### Textos
Todo el contenido está en `index.html`, ordenado por secciones (`<section id="servicios">`, `<section id="productos">`, etc.). Cambiá el texto entre las etiquetas y no toques los atributos (`class`, `id`, `aria-*`).

### Colores y medidas
Al inicio de `css/styles.css`, en `:root`:

```css
--color-yellow: #FFE600;   /* principal */
--color-red:    #C80000;   /* acento */
--color-black:  #141414;   /* texto y bordes */
```

Cambiás el valor y se actualiza toda la página. Si cambiás el rojo, usá uno oscuro: sobre blanco tiene que mantener buen contraste.

### WhatsApp
En `js/main.js`, bloque `CONFIG`:

```js
whatsappNumber: '5493815551234', // código de país + área sin 0 + número sin 15, sin "+" ni espacios
whatsappMessage: 'Hola! Vi tu página y quiero consultar por…',
```

Ese único dato actualiza los dos botones de WhatsApp (sección Contacto y botón flotante). Los demás botones llevan a la sección Contacto. El número no se muestra en pantalla.

### Fotos del carrusel
En `index.html`, sección "PRODUCTOS", cada foto es un `<li class="carousel__slide">`. Para agregar una:

1. Guardá la foto en `img/` en formato **WebP**, de unos 1100 px de ancho (liviana, idealmente menos de 100 KB).
2. Copiá un `<li>` existente, cambiá `src`, `width`, `height` (medidas reales), `alt` y el texto del `caption`.
3. Actualizá el `aria-label="1 de 8"` de cada diapositiva.

Los puntos y las flechas se arman solos.

### Foto del local
En `index.html`, sección "Quiénes somos", la foto es el `<img>` dentro de `<div class="about__photo">`. Para cambiarla, guardá la nueva en `img/` en formato **WebP** y actualizá `src`, `width`, `height` (medidas reales) y `alt`.

---

## 3. Probar en tu computadora

Abrí `index.html` con doble clic, o mejor con un servidor local (por ejemplo la extensión **Live Server** de VS Code, o `npx serve` en la carpeta).

---

## 4. Formulario de contacto

El formulario no envía nada por su cuenta: al tocar **Enviar por WhatsApp** valida los campos y abre WhatsApp, en el número de `CONFIG.whatsappNumber`, con el nombre y el mensaje ya escritos. La persona confirma el envío dentro de WhatsApp. No necesita cuentas ni servicios externos.

---

## 5. Publicar en Vercel

**Con GitHub (recomendado, se actualiza solo en cada cambio)**
1. Subí esta carpeta a un repositorio de GitHub (la raíz del repo es donde está `index.html`).
2. En [vercel.com](https://vercel.com) → *Add New… → Project* → importá el repositorio.
3. *Framework Preset*: **Other**. Dejá vacíos *Build Command* y *Output Directory*. Tocá **Deploy**.
4. Cada `git push` a `main` publica una versión nueva.

**Sin GitHub:** instalá la CLI (`npm i -g vercel`), ejecutá `vercel` dentro de la carpeta y seguí los pasos.

### Conectar un dominio
1. Comprá el dominio (por ejemplo en NIC.ar para `.com.ar`, o en un registrador internacional).
2. En Vercel: *Project → Settings → Domains → Add* y escribí el dominio.
3. Vercel te muestra los registros DNS a cargar en tu proveedor del dominio (un `A` o un `CNAME`). Cargalos y esperá la propagación (de minutos a unas horas). El certificado HTTPS se genera solo.
4. Agregá el `canonical` y `og:url` en `index.html` con el dominio final.

---

## 6. Decisiones técnicas

- **Sin librerías ni build:** carga rápida en 4G y cualquiera puede editarla sin herramientas.
- **Mobile-first:** se diseña para 360 px y se amplía en 640 px y 900 px. Botones de 44 px o más y texto base de 16 px.
- **Carrusel con `scroll-snap` nativo:** se desliza con el dedo aunque falle el JS; el JS suma flechas, puntos y soporte de teclado. No avanza solo, para no molestar la lectura.
- **Preguntas frecuentes con `<details name="faq">`:** acordeón nativo, accesible con teclado y toque, y se abre uno por vez, sin JavaScript.
- **Configuración en un solo lugar** (`CONFIG` en `main.js`): el número de WhatsApp se carga una vez y se aplica a todos los botones.
- **Accesibilidad:** enlace para saltar al contenido, foco visible, etiquetas en el formulario, errores asociados a cada campo (`aria-describedby`), contraste AA y animaciones que respetan `prefers-reduced-motion`.
- **Rendimiento:** imágenes en WebP con `width`/`height` (sin saltos de diseño), `loading="lazy"` salvo las primeras, íconos SVG en un solo sprite y 2 tipografías con `font-display: swap`.
- **Seguridad:** `vercel.json` define una CSP estricta sin scripts ni estilos inline. Si agregás un servicio externo o código inline, actualizá la CSP o el navegador lo va a bloquear. `.vercelignore` deja fuera del sitio este README y las imágenes que no se usan.
- **Botón flotante de WhatsApp:** solo en celular; aparece al pasar el inicio y se esconde sobre Contacto y el pie para no tapar nada.

## 7. Lista de control antes de entregar

- [ ] Número de WhatsApp cargado y botón probado desde el celular
- [ ] Formulario probado (abre WhatsApp con el mensaje escrito)
- [ ] Sin textos `COMPLETAR` en la página publicada
- [ ] Ciudad en `title` y `description`
- [ ] Probada en celular: sin scroll horizontal, menú y preguntas funcionando con el dedo
- [ ] Dominio conectado, `canonical` y `og:url` cargados
