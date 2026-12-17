// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";
import sitemap from "@astrojs/sitemap";
import partytown from "@astrojs/partytown";
import compress from "astro-compress";
import { loadEnv } from "vite";

const mode = process.argv.includes("build") ? "production" : "development";
const env = loadEnv(mode, process.cwd(), "");
const hasThirdPartyScripts = Boolean(
  env.PUBLIC_GA_ID || env.PUBLIC_META_PIXEL_ID,
);
// El dominio de producción es onlyfacturas.com. Para demos o previews se puede
// sobrescribir con SITE_URL (p. ej. la URL gratuita de GitHub Pages):
const siteUrl =
  process.env.SITE_URL?.replace(/\/+$/, "") || "https://onlyfacturas.com";

// https://astro.build/config
export default defineConfig({
  site: siteUrl,
  output: "static",
  trailingSlash: "ignore",
  compressHTML: true,
  devToolbar: {
    enabled: false,
  },
  build: {
    inlineStylesheets: "auto",
  },
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    icon(),
    sitemap(),
    // Partytown se activa solo cuando hay IDs de terceros (PUBLIC_GA_ID o
    // PUBLIC_META_PIXEL_ID). Sin ellos evita cargar ~49 KB de sandbox/iframe.
    ...(hasThirdPartyScripts
      ? [
          partytown({
            config: {
              debug: false,
              forward: ["dataLayer.push", "fbq"],
            },
          }),
        ]
      : []),
    // Astro ya optimiza las imágenes (AVIF/WebP); evitamos recomprimirlas.
    compress({
      CSS: true,
      HTML: true,
      Image: false,
      JavaScript: true,
      JSON: false,
      SVG: true,
    }),
  ],
});