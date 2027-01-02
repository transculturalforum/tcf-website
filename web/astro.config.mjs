// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
// Defaults are for the real site. The preview on GitHub Pages sets SITE_URL and BASE_PATH.

export default defineConfig({
  site: process.env.SITE_URL ?? "https://transculturalforum.org",
  base: process.env.BASE_PATH ?? "/",
  build: { format: "file" }, // keeps the old .html addresses
  integrations: [react()],
  vite: { plugins: [tailwindcss()] },
});
