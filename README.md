# OnlyFacturas — landing SaaS para comercios, camioneros y pymes

Landing page de una sola página para **OnlyFacturas**, facturación electrónica ecuatoriana desde Pelileo, Tungurahua. Construida con **Astro 7.5.2** (salida estática), Tailwind CSS 4, GSAP + Lenis y tipografías variables autoalojadas.

> La información comercial (precios, teléfonos, dirección, cifras y recomendación) proviene de la página pública de Facebook de OnlyFacturas y de sus flyers. Es material de referencia: **confirma tarifas y condiciones vigentes antes de publicar**.

---

## Dirección de diseño

Estilo **app / SaaS moderna, cercana y luminosa**, pensada para comerciantes, transportistas y pymes de Ecuador. Se eliminó por completo el lenguaje editorial anterior (numeración «01 /», «N.º», serif, sellos, papel crema, grano y filetes decorativos).

- **Concepto:** una app financiera amable que se entiende en el primer scroll. Mockup de celular con la pantalla *Emitir factura*, tarjetas redondeadas (16–32 px), sombras suaves, botones tipo píldora, iconos de color en burbujas y una retícula bento asimétrica.
- **Ritmo de fondos:** blanco (`#FFFFFF`) → verde muy claro (`#E9F6EF` / `#F6FAF7`) → verde oscuro (`#0B3D2E`) → blanco → verde muy claro → panel verde oscuro, con footer a juego.
- **Paleta de marca:** verde principal `#0E8F5A`, verde oscuro `#0B3D2E`, tomate `#F0502D`, fondo `#F6FAF7`, texto `#10231B`. El tomate se reserva para **botones de acción, precios y etiquetas clave** (siempre por debajo del ~10 % de la página): CTA del header, hero, planes, CTA final, botón flotante de WhatsApp, cifras grandes de precio, badge «Lista en menos de 10 minutos» y el punto de la etiqueta de firma. No hay fondos grandes en tomate.
- **Tipografías:** **Outfit Variable** (títulos redondos, grandes y en negrita) + **Plus Jakarta Sans Variable** (texto, botones y UI). Ambas desde Fontsource, subconjunto latino y licencia SIL OFL; Inter, Fraunces e IBM Plex ya no se usan.
- **Logo:** recreado en vector a partir de la imagen de marca adjunta (flechas verdes de velocidad, moneda verde oscuro con `$` y wordmark «Only» verde oscuro + «Facturas» tomate). Vive en `src/components/Logo.astro`, `public/favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, `icon-192.png` e `icon-512.png`. Si tienes el SVG oficial, sustitúyelos manteniendo los mismos tokens de color.

### Contraste y accesibilidad de la paleta

- Los botones tomate usan **texto blanco de 19 px y peso 700** (texto grande AA: 3.57:1 sobre `#F0502D`; el hover oscurece a `#D94320`). Los rótulos pequeños sobre tomate usan texto verde tinta `#10231B` (4.61:1) o el tomate profundo `#B93A1C` sobre fondos claros.
- Los textos pequeños verdes sobre blanco usan `verde-oscuro` o `verde-medio` (`#0A6F4A`); el verde principal `#0E8F5A` se reserva para acentos grandes, iconos y fondos con texto blanco grande.
- El fondo nunca es crema ni gris puro: blanco verdoso `#F6FAF7`, blanco puro solo en tarjetas y verde muy claro en secciones alternas.

---

## Publicación en GitHub Pages

- **URL en vivo:** https://samiel1410.github.io/
- **Repositorio:** https://github.com/samiel1410/samiel1410.github.io

Cada push a `main` ejecuta [.github/workflows/deploy.yml](.github/workflows/deploy.yml): instala con `npm ci` en Node 24, compila con `SITE_URL=https://samiel1410.github.io`, sube el artefacto con `actions/upload-pages-artifact` y publica con `actions/deploy-pages`. También se puede lanzar a mano desde *Actions → Deploy to GitHub Pages → Run workflow*.

`SITE_URL` es una variable de entorno opcional de build: si no se define, el sitio usa `https://onlyfacturas.com`; si se define, actualiza canonical, Open Graph, sitemap y `robots.txt` sin tocar el código. Al conectar el dominio propio, publica `onlyfacturas.com`, cambia `SITE_URL` en el workflow (o configura un dominio personalizado en Pages) y vuelve a desplegar.

---

## Requisitos e inicio rápido

- **Node.js ≥ 22.23.4** (Astro 7.5.2 lo exige; probado con Node 24.11.1).
- npm 11+.

```bash
npm install
npm run dev        # http://localhost:4321
npm run check      # astro check (TypeScript estricto)
npm run build      # genera dist/ (por defecto, onlyfacturas.com)
npm run preview    # sirve dist/
SITE_URL=https://samiel1410.github.io npm run build   # build para la demo
```

---

## Stack instalado

| Paquete | Versión | Uso |
| --- | --- | --- |
| `astro` | 7.5.2 | Framework estático |
| `tailwindcss` + `@tailwindcss/vite` | 4.3.5 | Tokens y utilidades CSS |
| `gsap` | 3.15.1 | ScrollTrigger y línea de tiempo del ticker (SplitText sigue incluido en el paquete, pero ya no se importa) |
| `lenis` | 1.3.31 | Scroll suave conectado a GSAP |
| `@fontsource-variable/outfit` | 5.3.1 | Titulares (OFL) |
| `@fontsource-variable/plus-jakarta-sans` | 5.3.1 | Texto y UI (OFL) |
| `astro-icon` + `@iconify-json/ph` + `@iconify-json/lucide` | 1.2.0 / 1.2.2 / 1.2.167 | Iconos SVG inline en build (Phosphor fill + Lucide) |
| `@astrojs/sitemap` | 3.7.8 | `sitemap-index.xml` |
| `astro-seo` | 1.2.0 | Meta, canonical, Open Graph y Twitter |
| `astro-compress` | 2.4.4 | Minifica HTML, CSS, JS y SVG (imágenes desactivadas) |
| `@astrojs/partytown` | 2.1.9 | Aísla terceros; solo se activa si hay IDs de analítica |
| `@astrojs/check` + `typescript` | 0.9.12 / 6.0.3 | Diagnóstico de tipos |

**Sin React**, sin islas de frameworks y sin librerías de animación extra. Se verificó la compatibilidad con Astro 7.5.2 en la documentación oficial de cada integración; Fontsource son paquetes de fuentes estáticas sin dependencia de Astro.

### Analítica opcional con Partytown

Partytown solo se añade a las integraciones si existe `PUBLIC_GA_ID` o `PUBLIC_META_PIXEL_ID` al ejecutar el build. Sin IDs no se inyecta su sandbox (~49 KB) ni ningún script de terceros.

```bash
cp .env.example .env.local   # completa PUBLIC_GA_ID y/o PUBLIC_META_PIXEL_ID
npm run build && npm run preview
```

Con IDs definidos, `Layout.astro` emite los scripts con `type="text/partytown"` y `astro.config.mjs` activa la integración reenviando `dataLayer.push` y `fbq`.

---

## Estructura

```text
public/
  favicon.svg · favicon.ico · apple-touch-icon.png · icon-192.png · icon-512.png
  site.webmanifest · og-image.jpg (1200×630, ~100 KB)
src/
  components/
    Header.astro          Barra blanca sticky, logo, nav y CTA tomate; menú móvil en hoja redondeada
    Hero.astro            Titular Outfit, CTA, mockup de celular HTML/CSS con pantalla «Emitir factura»,
                          tarjetas flotantes, marquee de beneficios y 4 tarjetas de datos
    Beneficios.astro      Bento de 6 tarjetas (una oscura), ficha técnica verde oscuro y bloque «Para quién es»
    PruebaSocial.astro    Sección verde oscuro: cita en tarjeta blanca, contadores 707/60 y colectivos
    Oferta.astro          Plan mensual y firma electrónica en tarjetas redondeadas; vigencias clicables; extras
    FAQ.astro             Acordeón nativo en tarjetas blancas + JSON-LD FAQPage
    CTA.astro             Panel verde oscuro redondeado, botones tomate/blanco y vista de chat decorativa
    Footer.astro          Contacto, enlaces, oficina y redes sobre verde oscuro
    Logo.astro · WhatsAppButton.astro
  data/site.ts            ÚNICA fuente de textos, precios, contacto y SEO
  layouts/Layout.astro    <head>, SEO, JSON-LD, fuentes, animaciones y Lenis
  pages/index.astro       Composición de la landing
  pages/robots.txt.ts     robots.txt con sitemap
  styles/global.css       Tokens, fuentes, componentes (.btn-*, .lift), FAQ, marquee y movimiento
astro.config.mjs          site + SITE_URL, integraciones y Partytown condicional
```

Eliminados del proyecto: `Mark.astro`, `Stamp.astro`, `src/icons/marca.svg`, textura de grano y tipografías serif/Inter.

---

## Cómo personalizar

### 1. Colores, sombras y marca

Todo vive en `@theme` de `src/styles/global.css`:

```css
@theme {
  --font-display: "Outfit Variable", ui-sans-serif, system-ui, sans-serif;
  --font-sans: "Plus Jakarta Sans Variable", ui-sans-serif, system-ui, sans-serif;

  --color-verde: #0e8f5a;
  --color-verde-oscuro: #0b3d2e;
  --color-verde-medio: #0a6f4a;
  --color-verde-suave: #e9f6ef;
  --color-menta: #d3efe0;
  --color-menta-clara: #f0faf5;

  --color-tomate: #f0502d;
  --color-tomate-hover: #d94320;
  --color-tomate-suave: #fff0ea;
  --color-tomate-texto: #b93a1c;

  --color-fondo: #f6faf7;
  --color-texto: #10231b;
  --color-texto-suave: #4d6358;
  --color-borde: #dcebe2;
  --color-blanco: #ffffff;

  --shadow-soft: …;
  --shadow-lift: …;
  --shadow-tomate: …;
  --shadow-verde: …;
}
```

- Las utilidades (`bg-verde`, `text-tomate`, `bg-verde-suave`, `shadow-soft`, `rounded-[2rem]`…) salen de esos tokens. Cambia el hex y se actualiza toda la web.
- Si cambias la paleta, actualiza también `public/site.webmanifest` (`theme_color`, `background_color`), `<meta name="theme-color">` en `Layout.astro` y vuelve a generar iconos y `og-image.jpg`.
- **Regla de uso del tomate:** solo acciones, precios y etiquetas clave. Para texto pequeño nuevo, no pongas blanco sobre tomate si baja de 18,66 px en negrita; usa `text-tomate-texto` sobre fondos claros o texto tinta sobre tomate.
- **Logo:** las flechas de velocidad y la moneda están dibujadas en SVG dentro de `Logo.astro` y del favicon. Los iconos de app se generaron desde ese SVG (`public/icon-512.png` → 192, favicon.ico con 16/32/48). Si cambias el logo, regenera también estos archivos y `og-image.jpg`.

### 2. Tipografías

- `src/styles/global.css` declara `@font-face` para Outfit (100–900) y Plus Jakarta Sans (200–800) usando los woff2 latinos de `@fontsource-variable/*`.
- `src/layouts/Layout.astro` precarga dos archivos (`outfit-latin-wght-normal.woff2` y `plus-jakarta-sans-latin-wght-normal.woff2`, ~60 KB entre ambos).
- Para cambiar de fuente: instala su paquete Fontsource, sustituye los `@font-face`, actualiza los imports/preloads de `Layout.astro` y los tokens `--font-display` / `--font-sans`.

### 3. Textos, precios y preguntas

Todo el contenido editable está en `src/data/site.ts` (`content` y `seo`). Se conservaron los textos comerciales, precios y enlaces de WhatsApp anteriores; solo se quitaron las marcas editoriales (numeración, «N.º», sellos, «Ficha técnica», «Plan 01/02»).

| Bloque | Qué controla |
| --- | --- |
| `seo` | `<title>`, descripción, Open Graph/Twitter, imagen y alt |
| `content.nav`, `content.header` | Navegación y CTA del header |
| `content.hero` | Pill «Facturación electrónica · Ecuador», titular en 3 líneas, descripción, CTAs, datos del mockup (`invoice.heading` = «Emitir factura», `invoice.placeholder` = aviso de vista previa, filas, total), 4 datos rápidos (`ledger`) y tira (`ticker`) |
| `content.benefits` | Bento (`rows`), ficha oscura (`aside`), dispositivos (`devices`) y bloque `audience` (incluye `description`, `footnote`, `cta`) |
| `content.socialProof` | Pill, cita, autora, rol, fecha, enlace de Facebook, cifras (`stats`), nota y colectivos |
| `content.pricing` | Plan mensual, firma electrónica (`terms` con 1–5 años), extras, medios de pago y nota legal |
| `content.faq` | Preguntas y respuestas; el JSON-LD `FAQPage` se genera desde aquí |
| `content.finalCta` | Panel final: titular, descripción, CTA, teléfono, correo y metadatos |
| `content.footer` | Tagline, títulos de columnas, planes, copyright y nota |

Si cambias un precio, actualiza también las ofertas de JSON-LD en `Layout.astro` y las menciones del hero/topbar para que no queden desincronizadas.

### 4. WhatsApp y contacto

```ts
export const WHATSAPP_NUMBER = "593987031109";
export const WHATSAPP_NUMBER_SECONDARY = "593987779094";
```

- Solo dígitos con código de país (`593`). Los formatos visibles se derivan solos.
- El botón flotante, header, hero, planes, FAQ, CTA y mensajes usan `whatsappUrl()` y `WHATSAPP_MESSAGES`; se actualizan automáticamente. `whatsappUrl(mensaje, teléfono?)` admite la segunda línea.
- Correo, teléfonos visibles, dirección, Facebook, reseñas y Google Maps están en `business`.

### 5. Dominio y SEO

- `astro.config.mjs`: `SITE_URL` (entorno) o por defecto `https://onlyfacturas.com`; alimenta `site`, canonical, sitemap y `robots.txt`.
- `src/data/site.ts`: `business.url`, `business.facebook`, `business.mapsUrl`, `seo.ogImage`.
- `public/og-image.jpg` mide 1200×630 y `Layout.astro` declara ese tamaño. Regenéralo si cambian titular, paleta o mockup.
- `<head>` incluye `<SEO>`, favicons, manifest, sitemap, JSON-LD `SoftwareApplication` + `LocalBusiness` y `FAQPage`.

### 6. Mockup de celular e imágenes

El hero usa un **mockup HTML/CSS** (sin imagen raster): pantalla «Emitir factura» con cliente, detalle, total y botón, más dos tarjetas flotantes. Está marcado como **vista previa** con el texto `Vista previa · se reemplazará por captura real` (`content.hero.invoice.placeholder`). Cuando tengas una captura real y anonimizada:

1. Añádela a `src/assets/` (nunca una ilustración de stock).
2. Sustituye el bloque `[data-phone]` de `Hero.astro` por `<Picture>` de `astro:assets` con `formats={["avif", "webp"]}`, `widths`, `sizes`, `width`/`height` explícitos, `alt` descriptivo y `loading="eager"` + `fetchpriority="high"` por estar sobre el pliegue.
3. Mantén `loading="lazy"` y dimensiones en cualquier imagen nueva bajo el pliegue.

### 7. Menú, animaciones y botón flotante

- **Hero:** entrada en CSS puro (`.hero-in`, `.hero-phone-in`, `.hero-float-in`): arranca en el primer pintado, sin esperar JavaScript; `prefers-reduced-motion` la desactiva.
- **Scroll:** `[data-reveal]` (47 elementos) queda oculto solo si JS añadió `.motion`; `ScrollTrigger.batch` los revela con `power3.out` y retardos escalonados (`--reveal-delay`), añade `.is-revealed` y limpia estilos inline. Si GSAP falla, se retira `.motion` y todo queda visible.
- **Microinteracciones:** `.lift` eleva tarjetas 6 px con sombra más profunda al hover; botones con icono que se desplaza; FAQ con `interpolate-size` y círculo `+` que rota a × y cambia a verde sólido; contadores 707/60 animados al entrar.
- **Flotación:** GSAP mueve suavemente `[data-phone]` y `[data-float]` (±6/7 px); el botón de WhatsApp es un círculo tomate de 48 px con tooltip «¿Facturamos?» al hover/focus. En móvil (<768 px) se esconde durante el primer tramo del hero para no tapar el CTA y aparece a partir de 420 px de scroll; con el menú abierto se oculta mediante `body:has(#mobile-menu[open])`.
- **Lenis:** `autoRaf: false`, `lenis.on("scroll", ScrollTrigger.update)`, `gsap.ticker.add(time => lenis.raf(time * 1000))`, `gsap.ticker.lagSmoothing(0)`. Enlaces internos con `lenis.scrollTo(target, { duration: 1.05 })`; el overlay móvil lleva `data-lenis-prevent` para hacer scroll nativo dentro del menú.
- **Movimiento reducido:** no se añade `.motion`, no se descargan chunks de GSAP/Lenis, las marquesinas quedan estáticas y el botón flotante permanece visible. **Sin JavaScript** todo el contenido y el FAQ funcionan igual.

---

## Datos reales y fuentes

Capturados el **17 de diciembre de 2026** desde la página pública de Facebook [facebook.com/onlyfacturas](https://www.facebook.com/onlyfacturas) y sus publicaciones/flyers:

- **Página:** «OnlyFacturas - Facturación Electrónica | Pelileo», categoría Empresa de software. **707 seguidores**; la publicación más reciente registraba **60 veces compartida**.
- **Qué emite:** facturas, notas de crédito, retenciones, liquidaciones de compras y guías de remisión.
- **Dispositivos:** Android, iOS, Windows y web; reportes de ventas e inventario; sin instalación; 100 % en la nube.
- **Precios publicados (referencia, + IVA):** plan mensual desde **$6,99 + IVA/mes**; firma electrónica certificada desde **$21,00 + IVA** por 1 año, con vigencias de 2 a 5 años a **$32,00 / $45,00 / $58,50 / $68,00 + IVA**. Firma lista en **menos de 10 minutos**; descuentos para cooperativas de transporte y grupos de 5 firmas; tarjetas Alia, American Express, Diners Club, Discover, Visa y Mastercard.
- **Atención:** WhatsApp **098 703 1109** (`593987031109`) y **098 777 9094** (`593987779094`); correo **info@onlyfacturas.com**; dirección **Galo Plaza y Juan Melo, diagonal a la Cooperativa de Transporte El Dorado, Pelileo, Tungurahua, 180701, Ecuador**.
- **Recomendación pública:** **Cooperativa Transportes Flota Pelileo**, 27 de octubre de 2024. Texto original: «Una sistema fácil y seguro para usar»; en la web se muestra el extracto «Fácil y seguro para usar.». Al momento de la captura no había calificación en estrellas, por eso **no se muestran estrellas ni reseñas inventadas**.
- **Redes:** solo se enlaza Facebook (verificado). Los flyers mencionan Instagram y TikTok, pero no se enlazaron URLs directas sin verificar.

`onlyfacturas.com` estaba «en construcción» al momento del análisis; este proyecto es la landing propuesta. Precios, seguidores y compartidos pueden cambiar: confirma condiciones por WhatsApp antes de pagar.

---

## Verificación

- `npm run check`: **0 errores, 0 avisos, 0 sugerencias**.
- `npm run build`: compila y genera `dist/` con HTML/CSS/JS minificados, sitemap, robots, manifest, JSON-LD e iconos.
- **Lighthouse móvil (build de producción local):** Performance **100**, Accessibility **100**, Best Practices **100**, SEO **100**; FCP ≈ 0.9 s, LCP ≈ 0.9 s, TBT ≈ 10 ms, CLS 0; peso ≈ 153 KiB.
- **Playwright:** sin errores de consola; sin overflow horizontal entre 320 y 1920 px (14 anchos); H1 siempre en 3 líneas; ancla a `#planes` aterriza a 92 px con header de 76 px; FAQ exclusivo por `name="faq"`; hover `.lift` con desplazamiento −6 px; contadores en 707/60; menú móvil a 320×568 con scroll interno, cierre con Escape y botón flotante oculto mientras está abierto.
- **Movimiento reducido:** 0 peticiones a GSAP/Lenis, 47/47 `data-reveal` visibles, H1 sin animación, marquesina estática, FAQ abierto y contadores finales. **Sin JS:** contenido, H1, FAQ y contadores visibles.
- **En vivo:** la verificación del despliegue se repite tras cada push a `main` (workflow *Deploy to GitHub Pages*).

Los resultados de Lighthouse son de laboratorio en local; conviene repetirlos con el dominio y el hosting definitivos.

## Pendientes recomendados antes de publicar

1. Reemplazar el mockup de celular marcado como **vista previa** por una captura real y anonimizada del producto.
2. Confirmar por WhatsApp precios, alcance de planes y descuentos vigentes; actualizar `site.ts`, JSON-LD y README si cambian.
3. Sustituir el logo vectorizado desde la imagen adjunta por el SVG oficial si está disponible, y regenerar iconos/OG.
4. Configurar el dominio `onlyfacturas.com` (cambiar `SITE_URL` del workflow o dominio personalizado en Pages) y añadir páginas legales si se capturan datos o se activa analítica.
