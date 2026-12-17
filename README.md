# OnlyFacturas — landing editorial

Landing page de una sola página para **OnlyFacturas**, facturación electrónica ecuatoriana desde Pelileo, Tungurahua. Construida con **Astro 7.5.2** (salida estática), Tailwind CSS 4, GSAP + Lenis y tipografías autoalojadas.

> La información comercial (precios, teléfonos, dirección, cifras y recomendación) proviene de la página pública de Facebook de OnlyFacturas y de sus flyers. Es material de referencia: **confirma tarifas y condiciones vigentes antes de publicar**.

---

## Dirección artística

1. **Concepto:** «La factura editorial». La web se comporta como un comprobante impreso de gran formato: papel con grano, filetes de 1 px, numeración contable y retícula que se rompe a propósito.
2. **Paleta:** tinta verde `#0D2A21` como color dominante; papel hueso `#EFE6D3`, papel sombra `#E3D7C0` y papel claro `#F7F1E6` como neutros cálidos; bermellón `#FF5B2B` como único acento. Para texto pequeño sobre papel se usa `#B53A18` (bermellón tinta), porque el naranja vivo no alcanza contraste AA sobre papel.
3. **Tipografías:** **Fraunces Variable** (display expresiva, ejes ópticos y cursivas) para titulares, cifras y sellos; **IBM Plex Sans Variable** para texto, navegación y etiquetas. Ambas autoalojadas desde Fontsource (subconjunto latino, licencia SIL OFL). Inter fue eliminada.
4. **Tono:** seco, humano y concreto, de dueño a dueño. Frases como «La factura que no te roba la mañana», «Cero letra chica» o «Lo dijo una cooperativa de transporte. No un influencer».
5. **Elemento memorable:** un sello bermellón de gran formato —**CERO PAPELEO · optimiza tu tiempo**— que cae sobre la factura del hero y se reestampa como **SIN SORPRESAS** sobre el plan de firma. El asterisco de ocho puntas es la marca gráfica que acompaña viñetas, sellos, CTA y el cierre del footer.

Detalles de oficio: grano WebP sutil sobre toda la página, retícula técnica en tinta y en papel, tipografía «monumental» en la banda de dispositivos y en el footer, filas tipo libro contable con hover que invierte a tinta, cifras y etiquetas pequeñas como sistema, marquesinas en CSS puro (hero y dispositivos), sin sombras difusas, sin glassmorphism, sin degradados y sin ilustraciones de stock.

---

## Requisitos

- **Node.js ≥ 22.23.4** (Astro 7.5.2 lo exige; probado con Node 24.11.1).
- npm 11+.

## Inicio rápido

```bash
npm install
npm run dev        # http://localhost:4321
npm run check      # astro check (TypeScript estricto)
npm run build      # genera dist/
npm run preview    # sirve dist/
```

---

## Publicación en GitHub Pages (demo gratuita)

La landing está publicada como sitio de usuario de GitHub Pages:

- **URL:** https://samiel1410.github.io/
- **Repositorio:** https://github.com/samiel1410/samiel1410.github.io

Cada `push` a `main` ejecuta `.github/workflows/deploy.yml`: instala con `npm ci` en Node 24, construye con `SITE_URL=https://samiel1410.github.io`, sube el artefacto con `actions/upload-pages-artifact` y despliega con `actions/deploy-pages` (permisos `pages: write` e `id-token: write`). También se puede lanzar a mano desde Actions → *Deploy to GitHub Pages* → *Run workflow*.

`SITE_URL` es una variable de entorno opcional de build: si no se define, el sitio usa `https://onlyfacturas.com`; si se define, actualiza canonical, Open Graph, sitemap y `robots.txt` sin tocar el código. Para actualizar la demo: edita, haz commit y push a `main`. Para pasar al dominio propio: publica `onlyfacturas.com`, cambia `SITE_URL` en el workflow (o configura un dominio personalizado en GitHub Pages) y vuelve a desplegar.

---

## Stack instalado y por qué

Verifiqué la compatibilidad con Astro 7.5.2 en la documentación oficial de cada paquete antes de instalarlo. Resumen:

| Paquete | Versión | Uso | Notas de compatibilidad |
| --- | --- | --- | --- |
| `astro` | 7.5.2 | Framework estático | Node ≥ 22.23.4 |
| `tailwindcss` + `@tailwindcss/vite` | 4.3.5 | Utilidades y tokens CSS | Integración Vite oficial de Astro |
| `gsap` | 3.15.1 | Animación | Incluye `ScrollTrigger` y `SplitText` gratuitos en el paquete |
| `lenis` | 1.3.31 | Scroll suave | Integración documentada con GSAP ticker |
| `@fontsource-variable/fraunces` | 5.3.2 | Display | Fuente variable OFL, subconjunto latino |
| `@fontsource-variable/ibm-plex-sans` | 5.3.1 | Texto | Fuente variable OFL, subconjunto latino |
| `astro-icon` + `@iconify-json/ph` + `@iconify-json/lucide` | 1.2.0 / 1.2.2 / 1.2.167 | Iconos SVG inline en build | astro-icon 1.2 compila contra Astro 7 |
| `@astrojs/sitemap` | 3.7.8 | `sitemap-index.xml` | Integración oficial |
| `astro-seo` | 1.2.0 | Meta, Open Graph, Twitter | Compatible con Astro 7 |
| `astro-compress` | 2.4.4 | Minifica HTML, CSS, JS y SVG | Imágenes desactivadas: Astro ya las optimiza |
| `@astrojs/partytown` | 2.1.9 | Aísla scripts de terceros | Integración oficial; aquí es condicional (ver abajo) |
| `@astrojs/check` + `typescript` | 0.9.12 / 6.0.3 | Diagnóstico de tipos | Desarrollo |

**No se instaló React** ni islas de Magic UI o Aceternity: todo el diseño y el movimiento se resuelven con Astro, CSS y GSAP, sin hidratación de framework.

### Partytown y analítica opcional

Partytown solo se agrega a las integraciones si existe `PUBLIC_GA_ID` o `PUBLIC_META_PIXEL_ID` en el entorno **al ejecutar el build**. Sin IDs no se inyecta el snippet ni el iframe sandbox de Partytown (~49 KB), y la página queda en cero scripts de terceros.

```bash
cp .env.example .env.local
# completa PUBLIC_GA_ID=G-XXXXXXXXXX y/o PUBLIC_META_PIXEL_ID=123456789012345
npm run build && npm run preview
```

Con algún ID definido, `Layout.astro` emite los scripts con `type="text/partytown"` y `astro.config.mjs` activa la integración con `forward: ["dataLayer.push", "fbq"]`. El contenedor de GTM/gtag/Pixel se carga tal como lo genera Astro; no hay scripts de terceros activos por defecto.

---

## Estructura

```text
public/
  favicon.svg · favicon.ico · apple-touch-icon.png   Marca (cuadrado bermellón + asterisco tinta)
  grain.webp                                        Textura de grano tileable 96×96
  og-image.jpg                                      Open Graph 1200×630 (Fraunces + IBM Plex)
  site.webmanifest
src/
  components/
    Header.astro          Topbar tinta, nav numerada, CTA, menú móvil a pantalla completa
    Hero.astro            Titular SplitText, factura HTML/CSS, sello CERO PAPELEO, ledger y marquee
    Beneficios.astro      Lista contable de 6 filas, ficha técnica, marquee de dispositivos, bloque «para quién»
    PruebaSocial.astro    Cita editorial, contadores 707/60, comunidad
    Oferta.astro          Plan mensual + firma electrónica con tabla de vigencias, extras y medios de pago
    FAQ.astro             8 preguntas en acordeón nativo + JSON-LD FAQPage
    CTA.astro             Cierre bermellón con SplitText y asterisco que gira con el scroll
    Footer.astro          Contacto real, wordmark gigante y nota legal
    Logo.astro · Mark.astro · Stamp.astro · WhatsAppButton.astro
  data/site.ts            ÚNICA fuente de textos, precios, contacto y SEO
  layouts/Layout.astro    <head>, SEO, JSON-LD, fuentes, animaciones y Lenis
  pages/index.astro       Composición de la landing
  pages/robots.txt.ts     robots.txt con sitemap
  styles/global.css       Tokens de color/tipografía, fuentes, componentes y estados de movimiento
astro.config.mjs          site, integraciones y Partytown condicional
```

---

## Cómo personalizar

### 1. Colores

Todos los colores viven en `@theme` dentro de `src/styles/global.css`:

```css
@theme {
  --font-display: "Fraunces Variable", serif;
  --font-sans: "IBM Plex Sans Variable", sans-serif;

  --color-tinta: #0d2a21;
  --color-tinta-2: #163b2e;
  --color-tinta-3: #1f4b3c;
  --color-tinta-deep: #061711;

  --color-papel: #efe6d3;
  --color-papel-2: #e3d7c0;
  --color-papel-3: #f7f1e6;

  --color-bermellon: #ff5b2b;
  --color-bermellon-hover: #ff7047;
  --color-bermellon-tinta: #b53a18;
}
```

Cambia el valor hex y se actualizan utilidades (`bg-tinta`, `text-papel`, `text-bermellon`…), el grano, los sellos y el manifiesto. Si cambias la paleta:

- Actualiza también `public/site.webmanifest` (`theme_color`, `background_color`) y el `<meta name="theme-color">` en `Layout.astro`.
- Regenera `public/favicon.svg`, `favicon.ico`, `apple-touch-icon.png` y `og-image.jpg` si la marca cambia de color.
- **Contraste:** el bermellón vivo sobre papel no sirve para texto pequeño; usa `text-bermellon-tinta` sobre papel y mantén texto `text-tinta` sobre bermellón. Las opacidades de texto secundario ya están ajustadas para AA (≥ 4.5:1). Si introduces opacidades nuevas, compruébalas.

### 2. Tipografías

Están declaradas en `src/styles/global.css` con `@font-face` (autoalojadas, sin peticiones a Google Fonts) y precargadas en `src/layouts/Layout.astro` con `?url`.

Para cambiar una fuente:

1. Instala el paquete variable de Fontsource, p. ej. `npm i @fontsource-variable/mi-fuente`.
2. Sustituye los bloques `@font-face` de `global.css` por los archivos de la nueva fuente y actualiza `--font-display` o `--font-sans` en `@theme`.
3. Actualiza los imports y `<link rel="preload">` de Fraunces/IBM Plex en `Layout.astro`.

La primera tipografía se usa para titulares, precios, sellos y numeración; la segunda para párrafos, botones y etiquetas. No hay fuentes del sistema ni Inter como principales.

### 3. Textos, precios y preguntas

Todo está centralizado en `src/data/site.ts`, tipado con `as const` y consumido por los componentes. No hay textos comerciales escondidos en el HTML de las secciones.

| Bloque | Qué controla |
| --- | --- |
| `seo` | `<title>`, descripción, título/descripción/imagen Open Graph y Twitter |
| `content.topbar`, `content.nav`, `content.header` | Barra superior, navegación numerada y CTA del header |
| `content.hero` | Titular en tres líneas, descripción, CTA, factura de ejemplo, sello, ledger y marquee |
| `content.benefits` | Filas contables, ficha técnica lateral, palabras del marquee de dispositivos, bloque «Para quién» |
| `content.socialProof` | Cita, autora, rol, fecha, cifras (`stats`), nota y colectivos |
| `content.pricing` | Plan mensual, firma electrónica (`terms` con los 5 períodos), extras, medios de pago y notas |
| `content.faq` | Preguntas y respuestas; el JSON-LD `FAQPage` se genera automáticamente desde aquí |
| `content.finalCta` | Cierre: titular, descripción, CTA, teléfono, correo y metadatos |
| `content.footer` | Tagline, títulos de columnas, planes enlazados, copyright y nota de precios |

Los precios del plan mensual y de firma están en `content.pricing.monthly.price` / `priceSuffix` y `content.pricing.signature.price` / `terms`. Si cambias un precio, actualiza también las ofertas de JSON-LD en `Layout.astro` y las menciones del hero/topbar para que no queden desincronizadas.

### 4. Número de WhatsApp y contacto

Al inicio de `src/data/site.ts`:

```ts
export const WHATSAPP_NUMBER = "593987031109";
export const WHATSAPP_NUMBER_SECONDARY = "593987779094";
```

- Usa **solo dígitos con código de país** (Ecuador = `593`). `WHATSAPP_DISPLAY` y `WHATSAPP_DISPLAY_SECONDARY` se formatean solos para mostrar `098 703 1109`.
- Todos los enlaces `wa.me`, el botón flotante, el header, los planes, el FAQ y el CTA usan `whatsappUrl()`, así que se actualizan automáticamente.
- Los mensajes precargados están en `WHATSAPP_MESSAGES` (hero, plan mensual, firma, cooperativas, grupos de 5, negocios, ayuda). Edítalos o añade claves; `whatsappUrl(mensaje, teléfono?)` acepta un número opcional para usar la segunda línea.
- El teléfono visible y los enlaces `tel:` se construyen desde `business.phones`; el correo, la dirección, Facebook y Google Maps están en el objeto `business`.

### 5. Dominio y SEO

- `astro.config.mjs`: el dominio por defecto es `https://onlyfacturas.com`; la variable de entorno `SITE_URL` lo sobrescribe en build (así se compila la demo de GitHub Pages). Alimenta canonical, sitemap y `robots.txt`.
- `src/data/site.ts` → `business.url`, `business.facebook`, `business.mapsUrl` y `seo.ogImage`.
- `public/og-image.jpg` mide 1200×630 y `Layout.astro` declara ese tamaño. Si cambias el titular o la paleta, regenera la imagen con la misma dirección visual.
- El `<head>` incluye `<SEO>` (canonical, Open Graph, Twitter Card), favicons, manifest, sitemap, JSON-LD de `SoftwareApplication` + `LocalBusiness` y `FAQPage`.
- Al publicar, sustituye la URL de ejemplo si el dominio definitivo es otro y vuelve a ejecutar `npm run build`.

### 6. Imágenes y el placeholder del hero

No hay fotos de stock ni ilustraciones genéricas. La factura del hero está construida en HTML/CSS con datos de ejemplo y lleva una etiqueta naranja visible: **`PLACEHOLDER · REEMPLAZAR POR CAPTURA REAL`** (`content.hero.invoice.placeholder`). Sustitúyela por una captura real del producto cuando esté disponible.

Si lo haces con `astro:assets`:

```astro
---
import { Picture } from "astro:assets";
import capturaReal from "../assets/factura-onlyfacturas.webp"; // imagen real, no stock
---
<Picture
  src={capturaReal}
  formats={["avif", "webp"]}
  widths={[480, 720, 1080]}
  sizes="(min-width: 1280px) 30vw, (min-width: 640px) 26rem, 90vw"
  alt="Factura electrónica emitida desde OnlyFacturas"
  loading="eager"
  fetchpriority="high"
  width={1080}
  height={1440}
/>
```

Mantén `loading="lazy"` y dimensiones explícitas en cualquier imagen que añadas debajo del pliegue. La única imagen raster decorativa propia es `public/grain.webp` (textura tileable). Los iconos son SVG inline generados por `astro-icon` (sin peticiones extra).

No uses una captura real con datos fiscales auténticos: anonimiza RUC, razón social e importes.

### 7. Sello y marca

- El asterisco vive en `src/components/Mark.astro` y `src/icons/marca.svg`.
- El sello circular es `src/components/Stamp.astro`: recibe `top`, `main`, `ring` y `stamp`; en el hero se alimenta de `content.hero.stamp` y en el plan de firma de `content.pricing.signature.stamp`. Sus textos también se editan en `site.ts`.
- `Logo.astro` acepta `tone="ink" | "paper"` para fondos claros u oscuros.

---

## Movimiento y rendimiento

- **Un solo reloj:** `Lenis` se instancia con `autoRaf: false`; `lenis.on("scroll", ScrollTrigger.update)` alimenta a ScrollTrigger, `gsap.ticker.add` mueve `lenis.raf` y `gsap.ticker.lagSmoothing(0)` evita saltos.
- **Carga condicional:** `Layout.astro` solo importa dinámicamente GSAP, ScrollTrigger, SplitText y Lenis si el usuario no pidió movimiento reducido. Si falla la carga, se elimina `.motion` y se limpian estilos inline; el contenido queda visible.
- **Hero:** SplitText parte el titular en líneas y palabras; cada palabra sube desde su línea enmascarada. La factura se desliza como papel sobre la mesa, el sello cae con `back.out` y la hoja acusa un pequeño golpe. `heroPlayed` evita repetir la entrada en cada resize.
- **Revelados al scroll:** `ScrollTrigger.batch` sobre `[data-wipe]`; cada grupo se imprime de izquierda a derecha con duración `slow` (1.3 s), normal (0.95 s) o `fast` (0.65 s) y retardos escalonados. Al completarse se añade `.is-revealed` y se limpia el `clip-path` para no recortar sombras duras.
- **Sección clave — planes:** timeline con `ScrollTrigger` (`once`): el plan mensual se imprime de izquierda a derecha, la firma cae de arriba abajo, las vigencias aparecen escalonadas y el sello **SIN SORPRESAS** se estampa al final con un pequeño golpe en la tarjeta.
- **Cifras:** 707 y 60 cuentan desde cero al entrar en pantalla; el HTML ya contiene el valor final y `aria-label` para lectores de pantalla.
- **CTA final:** SplitText enmascarado al hacer scroll y asterisco gigante que gira con `scrub`. El botón flotante de WhatsApp muestra «¿Facturamos?» al hover/focus y se oculta cuando el menú móvil está abierto; el overlay usa `data-lenis-prevent` para hacer scroll nativo dentro del menú.
- **Movimiento reducido:** con `prefers-reduced-motion: reduce` no se añade `.motion`, no se descargan chunks de animación, las marquesinas quedan estáticas y el contenido es visible de inmediato.
- **Sin JavaScript:** todo el contenido es HTML estático; el FAQ usa `<details>` nativos y el primer elemento está abierto.

### Presupuesto de carga

- Sin React, sin fuentes externas, sin imágenes de stock, sin librería de iconos en runtime.
- Fuentes: tres archivos woff2 latinos (Fraunces normal ≈ 66 KB, Fraunces itálica ≈ 80 KB, IBM Plex Sans ≈ 45 KB), precargados por ser críticos para el hero.
- JS de animación (solo sin reduced-motion): entry ≈ 3 KB + GSAP/ScrollTrigger/SplitText/Lenis ≈ 60 KB comprimidos en total; sin IDs de analítica no hay terceros ni Partytown.
- Textura de grano: `public/grain.webp` (≈ 8 KB); Open Graph: `public/og-image.jpg` (1200×630, ≈ 250 KB), fuera del render de la página.

---

## Datos reales y fuentes

Capturados el **17 de diciembre de 2026** desde la página pública de Facebook [facebook.com/onlyfacturas](https://www.facebook.com/onlyfacturas) y sus publicaciones/flyers:

- **Página:** «OnlyFacturas - Facturación Electrónica | Pelileo», categoría Empresa de software. **707 seguidores**; la publicación más reciente al momento de la captura registraba **60 veces compartida**.
- **Qué emite:** facturas, notas de crédito, retenciones, liquidaciones de compras y guías de remisión.
- **Dispositivos:** Android, iOS, Windows y web; reportes de ventas e inventario; sin instalación; documentos en la nube.
- **Precios publicados (referencia, + IVA):** plan mensual de facturación electrónica desde **$6,99 + IVA/mes**; firma electrónica certificada desde **$21,00 + IVA** por 1 año, con vigencias de 2 a 5 años a **$32,00 / $45,00 / $58,50 / $68,00 + IVA**. Firma lista en **menos de 10 minutos**; descuentos para cooperativas de transporte y grupos de 5 firmas; tarjetas Alia, American Express, Diners Club, Discover, Visa y Mastercard.
- **Atención:** WhatsApp/teléfonos **098 703 1109** (`593987031109`) y **098 777 9094** (`593987779094`); correo **info@onlyfacturas.com**; dirección **Galo Plaza y Juan Melo, diagonal a la Cooperativa de Transporte El Dorado, Pelileo, Tungurahua, 180701, Ecuador**.
- **Recomendación pública:** **Cooperativa Transportes Flota Pelileo**, 27 de octubre de 2024. El texto original dice «Una sistema fácil y seguro para usar»; en la web se muestra el extracto «Fácil y seguro para usar.» entre comillas. La página no tenía calificación en estrellas al momento de la captura, por eso **no se muestran estrellas ni reseñas inventadas**.
- **Redes:** solo se enlaza Facebook, que estaba verificado. Los flyers mencionan Instagram y TikTok como «Onlyfacturas», pero no se enlazaron URLs directas sin verificar.

Notas de vigencia: `onlyfacturas.com` estaba «en construcción» al momento del análisis; este proyecto es la landing propuesta. Precios, seguidores y número de compartidos pueden cambiar: son datos de referencia y los precios deben confirmarse por WhatsApp antes de pagar. El sello «CERO PAPELEO · optimiza tu tiempo» es una licencia creativa de diseño; «Optimiza tu tiempo» sí aparece en la identidad pública de OnlyFacturas.

---

## Verificación realizada

- `npm run check`: **0 errores, 0 avisos, 0 sugerencias** (TypeScript estricto).
- `npm run build`: compila y genera `dist/` con HTML comprimido, CSS/JS minificados, sitemap, `robots.txt`, JSON-LD y AVIF/WebP cuando se usen imágenes de `astro:assets`.
- **Lighthouse móvil (build de producción, servido con `npm run preview`):** Performance **100**, Accessibility **100**, Best Practices **100**, SEO **100**; FCP ≈ 0.9 s, LCP ≈ 0.9 s, TBT ≈ 30 ms, CLS 0; peso total ≈ 290 KiB.
- **Despliegue en vivo:** workflow *Deploy to GitHub Pages* completado con éxito; verificación con Playwright sobre https://samiel1410.github.io/ en escritorio (1440 px) y móvil (390 px): HTTP 200, fuentes cargadas, SplitText en 8 palabras, 17/17 revelados, planes sin recorte, contadores finales 707/60, canonical y `og:image` apuntando al dominio de Pages, sin errores de consola ni peticiones fallidas.
- **Playwright (local):** sin errores de consola; sin overflow horizontal entre 320 y 1440 px; anclas internas aterrizan a ≈ 104 px (debajo del header sticky); menú móvil cierra al navegar y con Escape, hace scroll interno a 320×568 con el botón flotante oculto; FAQ exclusivo por `name="faq"`; contraste de texto revisado; `prefers-reduced-motion` sin chunks de GSAP/Lenis (0 peticiones); sin JavaScript todo el contenido y el FAQ siguen visibles.

Los resultados de Lighthouse son de laboratorio en local; conviene repetirlos con el dominio y el hosting definitivos.

## Pendientes recomendados antes de publicar

1. Reemplazar la factura HTML marcada como **PLACEHOLDER** por una captura real y anonimizada del producto.
2. Confirmar por WhatsApp precios, alcance de planes y descuentos vigentes; actualizar `site.ts`, JSON-LD y README si cambian.
3. Definir dominio/URL canónica final y regenerar `sitemap`/`robots.txt`.
4. Añadir páginas legales (privacidad, términos) si se capturan datos o se instalan Meta Pixel/GA4; enlazarlas desde el footer.
5. Si se activa analítica, probar el build con `.env.local` y verificar en Network que los scripts de terceros se ejecutan vía Partytown.
