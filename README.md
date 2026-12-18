# OnlyFacturas — sitio web oficial (propuesta publicada)

Sitio de una página para **OnlyFacturas**, facturación electrónica y firmas electrónicas desde Pelileo, Tungurahua. Construido con **Astro 7.5.2** (salida estática), Tailwind CSS 4, GSAP + Lenis, tipografías variables autoalojadas e imágenes reales de las publicaciones de OnlyFacturas en Facebook.

> **En vivo:** https://samiel1410.github.io/ · **Repositorio:** https://github.com/samiel1410/samiel1410.github.io
> La información comercial proviene de la página pública de Facebook y de los flyers de OnlyFacturas. **Confirma precios y condiciones vigentes por WhatsApp antes de publicar cambios.**

---

## Lo que se construyó en esta iteración

Se evolucionó la landing hacia un sitio completo con la estructura que pidió el cliente, sin pasar a WordPress: Astro genera HTML estático ultrarrápido y ya está desplegado gratis en GitHub Pages.

- **Barra superior de contacto:** ubicación en Pelileo, aviso de atención, los dos teléfonos clicables (`tel:`) y accesos a Facebook, Instagram y TikTok.
- **Menú superior completo:** Inicio, Quiénes somos, **Facturación electrónica** (desplegable: Plan Uno, Plan Dos, Plan Tres, Plan Ilimitado), **Firmas electrónicas** (desplegable: Personas naturales, Personas jurídicas), Comunidad y Contacto. Botón naranja **Ver planes** siempre visible desde tablet.
- **Hero llamativo:** fondo verde oscuro con luces verde limón y tomate, titular grande con acento lima, CTA tomate «Pedir informes por WhatsApp», botón secundario «Ver planes», mockup de celular con la pantalla *Emitir factura*, tarjetas flotantes animadas, marquesina de beneficios y cuatro tarjetas de datos.
- **Quiénes somos:** historia real de la empresa, chips de confianza, CTA de contacto y **collage con dos piezas reales** publicadas por OnlyFacturas (comercio y camionetas), contador de seguidores y recomendación de la Cooperativa Transportes Flota Pelileo.
- **Qué puedes emitir:** bento de beneficios con seis tarjetas (facturas, notas de crédito, retenciones, liquidaciones, guías de remisión y firma electrónica), panel oscuro con la ficha técnica, marquesina de dispositivos y bloque «Para quién es» (comercios, camionetas/cooperativas, profesionales y pymes).
- **Planes de facturación electrónica:** cuatro tarjetas — **Plan Uno, Plan Dos, Plan Tres y Plan Ilimitado** (destacado en verde oscuro con precio `$6,99 + IVA / mes`). Incluye banda «El Plan Ilimitado incluye» con las características reales, extras (cooperativas, grupos de 5 firmas, medios de pago) y nota legal de precios.
- **Firmas electrónicas:** sección verde oscuro con dos tarjetas diferenciadas —**Personas naturales** y **Personas jurídicas (representantes legales de empresa)**—, precio `$21,00 + IVA / 1 año`, tabla clicable de vigencias de 1 a 5 años (`$21,00 / $32,00 / $45,00 / $58,50 / $68,00 + IVA`), CTA propio por audiencia y banner de descuento para grupos de 5 o más firmas.
- **Prueba social:** recomendación pública de la Cooperativa Transportes Flota Pelileo, contadores animados **707** seguidores y **60** veces compartida la publicación más reciente, nota de fecha y colectivos.
- **Comunidad (conexión con Facebook):** galería en movimiento con **cuatro piezas reales** de la página de OnlyFacturas, cada una con fecha, resumen, métrica y enlace directo a la publicación; debajo, botón «Ver página en Facebook» y accesos a Facebook, Instagram y TikTok.
- **Preguntas frecuentes:** nueve preguntas, incluyendo «¿Qué plan me conviene?», con acordeón nativo animado y JSON-LD `FAQPage`.
- **Contacto y formulario:** datos directos (WhatsApp, teléfonos, correo, dirección con enlace a Google Maps, redes) más **formulario validado** (nombre, teléfono/WhatsApp, correo, interés con los planes y firmas, mensaje y consentimiento). Al enviar, arma el mensaje y abre WhatsApp con el texto listo; muestra confirmación y enlace alternativo si el navegador bloquea la ventana. También funciona el envío directo por WhatsApp o correo.
- **Footer:** logo oficial en tarjeta blanca, tagline, CTA de WhatsApp, navegación, planes, teléfonos, correo, recomendación, oficina con mapa, redes y notas legales.
- **Botón flotante de WhatsApp:** círculo tomate con tooltip «¿Facturamos?», se oculta mientras el menú móvil está abierto y en móvil aparece tras hacer scroll para no tapar el CTA del hero.
- **Logo oficial:** se usa el logo facilitado por el cliente (PNG transparente) en header, footer y tarjeta Open Graph; los iconos del navegador y de la PWA se generaron a partir de su marca.

---

## Identidad visual y tipografía

Colores tomados del logo oficial (muestreados del PNG entregado):

| Token | Hex | Uso |
| --- | --- | --- |
| `--color-tomate` | `#FD6A01` | Naranja del logo. Botones de acción, precios grandes en fondo oscuro, etiquetas clave, botón flotante. |
| `--color-tomate-hover` | `#FF7B1F` | Hover de botones tomate. |
| `--color-tomate-texto` | `#B8430E` | Variante accesible del tomate para precios/textos pequeños sobre fondos claros. |
| `--color-verde-logo` | `#016431` | Verde bosque del logo: iconos, detalles, fondos de acento. |
| `--color-limon` | `#7ACE0F` | Verde limón del logo: brillos, iconos y acentos en fondos oscuros. |
| `--color-lima` / `--color-lima-suave` | `#C6F68D` / `#F1FCE0` | Titulares destacados sobre verde oscuro / fondos suaves. |
| `--color-verde` | `#0E8F5A` | Verde medio de apoyo (enlaces, palabras destacadas). |
| `--color-verde-oscuro` | `#073B28` | Fondo oscuro principal, titulares. |
| `--color-verde-abismo` | `#04281B` | Footer. |
| `--color-verde-suave` / `--color-menta` | `#E8F7EE` / `#CDF0DC` | Secciones y chips suaves. |
| `--color-fondo` | `#F6FAF7` | Fondo general blanco verdoso. |
| `--color-texto` / `--color-texto-suave` | `#10231B` / `#4D6358` | Texto principal y secundario. |

Todo está declarado en `@theme` dentro de `src/styles/global.css`; cambia el hex y se actualiza el sitio.

**Contraste:** el tomate vivo `#FD6A01` con texto blanco solo llega a 2.9:1 (no cumple AA). Por eso los botones tomate usan **texto verde tinta `#10231B`** (5.66:1) y los precios pequeños sobre blanco usan `--color-tomate-texto` (5.46:1). El tomate se reserva para acciones, precios y etiquetas clave; no hay fondos completos en tomate. Verde tinta sobre `#7ACE0F` da 8.3:1; lima sobre verde oscuro supera 10:1.

**Tipografías (Fontsource, OFL, autoalojadas):**

- **Outfit Variable** — titulares, nombres de planes, precios y cifras.
- **Plus Jakarta Sans Variable** — párrafos, navegación, botones, formularios.

Ambas se precargan en `src/layouts/Layout.astro` y se declaran con `@font-face` en `global.css`. No hay Inter, Roboto, Arial, fuentes del sistema ni serif.

**Ritmo de fondos:** hero verde oscuro → Nosotros blanco → Beneficios blanco con banda verde suave → Planes blanco → Firmas verde oscuro → Prueba social verde suave → Comunidad blanco → FAQ verde suave → Contacto verde oscuro → Footer verde abismo.

---

## Stack instalado

| Paquete | Versión | Uso |
| --- | --- | --- |
| `astro` | 7.5.2 | Framework estático (Node ≥ 22.23.4) |
| `tailwindcss` + `@tailwindcss/vite` | 4.3.5 | Tokens y utilidades |
| `gsap` | 3.15.1 | ScrollTrigger, contadores y flotación suave |
| `lenis` | 1.3.31 | Scroll suave conectado al ticker de GSAP |
| `@fontsource-variable/outfit` | 5.3.1 | Titulares |
| `@fontsource-variable/plus-jakarta-sans` | 5.3.1 | Texto y UI |
| `astro-icon` + `@iconify-json/ph` + `@iconify-json/lucide` | 1.2.0 / 1.2.2 / 1.2.167 | Iconos SVG inline en build (Phosphor fill + Lucide) |
| `@astrojs/sitemap` | 3.7.8 | Sitemap |
| `astro-seo` | 1.2.0 | Meta, canonical, Open Graph, Twitter |
| `astro-compress` | 2.4.4 | Minificación de HTML/CSS/JS/SVG |
| `@astrojs/partytown` | 2.1.9 | Aislamiento de terceros (condicional por env) |
| `@astrojs/check` + `typescript` | 0.9.12 / 6.0.3 | Diagnóstico estricto |

Sin React, sin WordPress, sin librerías de carrusel ni fuentes externas. Las imágenes del proyecto usan `astro:assets` (AVIF/WebP, `widths`, `sizes`, dimensiones y lazy loading salvo el logo del header).

### Analítica opcional con Partytown

Partytown solo se agrega si existen `PUBLIC_GA_ID` o `PUBLIC_META_PIXEL_ID` al ejecutar el build. Sin IDs no se carga ningún script de terceros ni su sandbox (~49 KB).

```bash
cp .env.example .env.local   # completa los IDs
npm run build && npm run preview
```

---

## Estructura

```text
.github/workflows/deploy.yml     Build con npm ci y despliegue en GitHub Pages
public/
  favicon.svg · favicon.ico · apple-touch-icon.png · icon-192.png · icon-512.png
  og-image.jpg (1200×630, logo oficial + mockup real del hero)
  site.webmanifest
src/
  assets/
    logo-onlyfacturas.png        Logo oficial transparente entregado por el cliente
    facebook/post-*.jpg          Piezas reales descargadas de la página de Facebook
  components/
    Header.astro                 Topbar + logo + nav con desplegables + CTA + menú móvil
    Hero.astro                   Hero verde, mockup de teléfono, marquee y 4 datos
    Nosotros.astro               Quiénes somos + collage de imágenes + recomendación
    Beneficios.astro             Bento de 6 beneficios + ficha + para quién es
    Oferta.astro                 4 planes + características incluidas + extras
    Firmas.astro                 Persona natural / jurídica + vigencias 1–5 años
    PruebaSocial.astro           Cita real + contadores 707/60 + colectivos
    Comunidad.astro              Galería en movimiento con publicaciones reales + redes
    FAQ.astro                    9 preguntas + JSON-LD FAQPage
    Contacto.astro               Datos de contacto + formulario validado → WhatsApp
    Footer.astro                 Navegación, contacto, oficina y redes
    Logo.astro · WhatsAppButton.astro
  data/site.ts                   ÚNICA fuente de textos, precios, contacto, nav y SEO
  layouts/Layout.astro           <head>, preloads, SEO, JSON-LD, animaciones y Lenis
  pages/index.astro              Composición del sitio
  pages/robots.txt.ts            robots.txt con sitemap
  styles/global.css              Tokens, fuentes, componentes, animaciones y reduced-motion
astro.config.mjs                 site (SITE_URL), integraciones y Partytown condicional
```

---

## Cómo personalizar

### 1. Colores y sombras
Edita `@theme` en `src/styles/global.css`. Si cambias la paleta, actualiza también `public/site.webmanifest`, `<meta name="theme-color">` en `Layout.astro` y regenera iconos/OG. Revisa contraste: para texto pequeño usa verde oscuro, `verde-medio`, `tomate-texto` o `lima` según el fondo.

### 2. Textos, planes, firmas y navegación
Todo vive en `src/data/site.ts` (`as const`):

| Bloque | Contenido |
| --- | --- |
| `seo` | Título, descripción, Open Graph/Twitter |
| `content.topbar`, `content.nav`, `content.header` | Barra de contacto, menú (con hijos para desplegables) y botón «Ver planes» |
| `content.hero` | Titular, descripción, CTAs, datos del mockup, tira y cuatro tarjetas |
| `content.about` | Quiénes somos: título, párrafos, chips, CTAs y cifra de seguidores |
| `content.benefits` | Bento de beneficios, ficha oscura, dispositivos y bloque «Para quién es» |
| `content.pricing` | `plans` (Uno, Dos, Tres, Ilimitado), `included`, `extras`, `paymentMethods`, nota legal |
| `content.signature` | Título, precio base, `terms` (1–5 años con mensajes por perfil), `groups` (natural/jurídica) y nota de grupos |
| `content.socialProof` | Cita, autora, cifras y colectivos |
| `content.community` | Títulos y `posts` (imagen, fecha, título, extracto, métrica y URL de Facebook) |
| `content.faq` | Preguntas y respuestas; el JSON-LD se genera solo |
| `content.finalCta`, `content.contactForm` | Textos del bloque de contacto y etiquetas/opciones del formulario |
| `content.footer` | Tagline, títulos, enlaces, copyright y nota de precios |

**Planes Uno, Dos y Tres:** no hay precio ni condiciones públicas en Facebook; se muestran como **«A medida · precio según tu volumen de facturación · te lo confirmamos por WhatsApp»**. Para ponerles precio y características reales, edita `content.pricing.plans` (campos `price`, `priceSuffix`, `description`, `priceNote`) y sus mensajes en `WHATSAPP_MESSAGES`. El **Plan Ilimitado** sí usa el dato público: facturación electrónica ilimitada desde **$6,99 + IVA / mes**.

**Firmas:** los precios de 1 a 5 años son los publicados en el flyer oficial. Cada fila abre WhatsApp con un mensaje distinto según sea persona natural o jurídica/representante legal.

### 3. Número de WhatsApp y contacto
Al inicio de `src/data/site.ts`:

```ts
export const WHATSAPP_NUMBER = "593987031109";
export const WHATSAPP_NUMBER_SECONDARY = "593987779094";
```

Solo dígitos con código de país (`593`). El formato visible se calcula solo. `whatsappUrl(mensaje?, teléfono?)` alimenta todos los enlaces; los mensajes precargados están en `WHATSAPP_MESSAGES`. Teléfonos visibles, correo, dirección, mapa y redes viven en `business`.

### 4. Formulario de contacto
`Contacto.astro` valida con HTML5 + JavaScript y, al enviar, abre `wa.me` con un mensaje que incluye nombre, teléfono, correo, interés y mensaje. No guarda datos ni requiere backend. Si el navegador bloquea la ventana, muestra un enlace alternativo. Sin JavaScript aparece un aviso con enlace directo a WhatsApp y correo. Para envío real por correo desde un servidor (Formspree, Web3Forms, etc.) se puede conectar más adelante; hoy no hay servicio de correo configurado.

### 5. Redes sociales
`business.socials` apunta a Facebook (verificado), Instagram y TikTok con el handle `@onlyfacturas` que aparece en los flyers oficiales. **Confirma las URLs de Instagram y TikTok**; al momento de la revisión esas plataformas no permitieron verificación pública del perfil.

### 6. Logo e imágenes
- El logo es el archivo entregado por el cliente (`src/assets/logo-onlyfacturas.png`, fondo transparente). Se convierte a WebP con `astro:assets` y se reutiliza en `Logo.astro`. **Idealmente envía el logo original en SVG o PNG vectorial/alta resolución** para reemplazarlo sin pérdida en tamaños grandes.
- Los iconos `public/favicon.*`, `apple-touch-icon.png`, `icon-192.png` e `icon-512.png` se generaron desde la marca del logo oficial; si cambia el logo, regenéralos.
- Las imágenes de Nosotros y Comunidad son piezas reales de la página de Facebook de OnlyFacturas (`src/assets/facebook/`). Si publicas nuevas promociones, reemplaza esos archivos o agrega entradas en `content.community.posts`.
- El mockup del celular es HTML/CSS (sin captura falsa) y lleva el aviso visible «Vista previa · se reemplazará por captura real». Cuando tengas una captura real anonimizada, sustitúyelo por `<Picture>` de `astro:assets` con AVIF/WebP, dimensiones y `alt`.

### 7. SEO y dominio
- `SITE_URL` (entorno) o `https://onlyfacturas.com` por defecto en `astro.config.mjs`; alimenta canonical, sitemap y `robots.txt`.
- `Layout.astro` incluye `<SEO>`, favicons, manifest, sitemap, JSON-LD `SoftwareApplication` + `LocalBusiness` (ofertas $6.99 y $21.00), y `FAQ.astro` genera `FAQPage`.
- `public/og-image.jpg` mide 1200×630 y muestra el logo oficial, el titular y el mockup real del hero.

### 8. Animaciones y accesibilidad
- Entrada del hero en CSS puro; GSAP + Lenis se cargan solo si no hay `prefers-reduced-motion` y solo tras el primer render.
- Desplegables del header: abren con hover en escritorio (≥1280 px), con clic/toque o teclado; cierran al salir, con Escape, clic fuera o al elegir un enlace. En tablets y móviles se usa el menú lateral desplegable.
- Revelados al scroll `[data-reveal]` con `ScrollTrigger.batch`, contadores animados, elevación de tarjetas `.lift` (−6 px), marquesinas CSS que pausan al hover.
- Foco visible con `outline` de 3 px; enlaces externos `target="_blank"` con `rel="noopener noreferrer"`; un solo `<h1>`; secciones con `aria-label`; formulario con `<label>` asociados y `role="status"`.
- Con movimiento reducido: sin chunks GSAP/Lenis, contenido visible, marquesinas estáticas; con JavaScript desactivado el contenido y el FAQ siguen operativos.

---

## Publicación en GitHub Pages

Cada push a `main` ejecuta `.github/workflows/deploy.yml`: `npm ci` en Node 24, build con `SITE_URL=https://samiel1410.github.io`, subida del artefacto y despliegue con las Actions oficiales de Pages. También se puede lanzar a mano desde *Actions → Deploy to GitHub Pages → Run workflow*.

Para el dominio propio: publica `onlyfacturas.com`, cambia `SITE_URL` en el workflow (o configura dominio personalizado en GitHub Pages) y vuelve a desplegar.

```bash
npm install
npm run dev
npm run check
SITE_URL=https://samiel1410.github.io npm run build
npm run preview
```

---

## Datos reales y fuentes

Capturados el **17–18 de diciembre de 2026** desde la página pública de Facebook [facebook.com/onlyfacturas](https://www.facebook.com/onlyfacturas), sus flyers y su sitio en construcción `onlyfacturas.com`:

- **Página:** «OnlyFacturas - Facturación Electrónica | Pelileo», categoría Empresa de software. **707 seguidores**. La publicación del 16-dic-2026 registraba **60 veces compartida**; la del 23-sep-2026, **10 reacciones**.
- **Qué emite:** facturas, notas de crédito, retenciones, liquidaciones de compras y guías de remisión. Facturación electrónica ilimitada; reportes de ventas e inventario; Android, iOS, Windows y web; 100% en la nube; cumple normativa del SRI.
- **Precios públicos (referencia + IVA):** plan mensual desde **$6,99 + IVA**; firma electrónica certificada desde **$21,00 + IVA** por 1 año, y vigencias de 2 a 5 años a **$32,00 / $45,00 / $58,50 / $68,00 + IVA**. Firma lista en **menos de 10 minutos**; descuentos para cooperativas de transporte y grupos de 5 firmas; tarjetas Visa, Mastercard, American Express, Diners Club, Discover y Alia.
- **Contacto:** WhatsApp/teléfonos **098 703 1109** (`593987031109`) y **098 777 9094** (`593987779094`); **info@onlyfacturas.com**; oficina **Galo Plaza y Juan Melo, diagonal a la Cooperativa de Transporte El Dorado, Pelileo, Tungurahua, 180701, Ecuador**.
- **Recomendación pública:** **Cooperativa Transportes Flota Pelileo**, 27-oct-2024. Texto original: «Una sistema fácil y seguro para usar»; en la web se muestra el extracto «Fácil y seguro para usar.». No había calificación en estrellas, por eso no se muestran estrellas ni reseñas inventadas.
- **Publicaciones usadas en la web:** 18-dic-2026 (Navidad), 16-dic-2026 (facturación ilimitada en la nube), 23-sep-2026 (nueva era móvil), 27-nov-2025 (firma electrónica), 24-nov-2025 (camionetas) y 24-jul-2025 (comercio). Los enlaces de Comunidad apuntan a los posts públicos originales.

`onlyfacturas.com` sigue mostrando «En construcción · Próximamente»; esta publicación es la propuesta de sitio. Los planes Uno, Dos y Tres **no tienen precio público**: se muestran como cotización por WhatsApp hasta que el cliente envíe tarifas y alcance reales.

---

## Verificación

- `npm run check`: **0 errores, 0 avisos, 0 sugerencias**.
- `npm run build`: correcto; `dist/` incluye HTML/CSS/JS minificados, AVIF/WebP de las imágenes, sitemap, robots, manifest, JSON-LD, iconos y OG.
- **Lighthouse móvil (build de producción local, `/preview`):** Performance **100**, Accessibility **100**, Best Practices **100**, SEO **100**; FCP ≈ 1.1 s, **LCP ≈ 1.6 s**, TBT **0 ms**, CLS **0**, Speed Index ≈ 1.1 s; peso ≈ 567 KiB (incluye las imágenes de Nosotros y la galería).
- **Playwright:** sin errores de consola; **0 overflow horizontal** entre 320 y 1920 px (15 anchos); header completo desde 1280 px y menú compacto + CTA en 768–1279 px; anclas `#planes`, `#plan-ilimitado` y `#firma-natural` aterrizan debajo del header; desplegables abren por hover, teclado y toque, cierran con Escape/clic fuera; menú móvil con scroll interno a 320×568 y cierre al navegar; FAQ exclusivo; hover `.lift` −6 px; contadores 707/60.
- **Formulario:** vacío → inválido; completo → válido, arma el mensaje de WhatsApp con los campos y lo abre, muestra estado de éxito y limpia el formulario.
- **Movimiento reducido:** 66/66 elementos `data-reveal` visibles, 0 peticiones a GSAP/Lenis, marquesina estática. **Sin JavaScript:** H1, secciones, FAQ y contadores finales visibles; el formulario muestra el aviso con enlaces directos.
- **Despliegue:** workflow *Deploy to GitHub Pages* completado en `success`; verificación en vivo con Playwright contra https://samiel1410.github.io/ en escritorio (1440 px) y móvil (390 px): HTTP 200, fuentes Outfit/Jakarta cargadas, logo oficial visible, 9 secciones, 66/66 revelados, contadores 707/60, sin overflow, sin errores de consola ni recursos fallidos; desplegable abre al hover y menú móvil a pantalla completa con el botón flotante oculto.

Los valores de Lighthouse son de laboratorio local; conviene repetirlos con el dominio definitivo.

## Pendientes recomendados

1. Enviar el **logo original en SVG** (o PNG transparente en alta resolución) y el manual de marca si existe, para reemplazar el PNG optimizado.
2. Enviar **precios y condiciones reales de Plan Uno, Plan Dos y Plan Tres**; hoy figuran como cotización por WhatsApp. Confirmar también precios del Plan Ilimitado y firmas.
3. Confirmar las URLs oficiales de **Instagram y TikTok**.
4. Reemplazar el mockup del celular por una captura real anonimizada del producto cuando esté disponible.
5. Si se quiere recibir el formulario también por correo sin abrir WhatsApp, conectar un backend o servicio (Formspree, Web3Forms o función serverless) con consentimiento y aviso de privacidad.
6. Publicar `onlyfacturas.com` o cambiar `SITE_URL`, y añadir páginas legales si se capturan datos o se activa Meta Pixel/GA4.
