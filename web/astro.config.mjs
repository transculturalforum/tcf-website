// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://today20092.github.io",
  base: "/tcf-website",
  build: { format: "file" }, // keeps the old .html addresses
  integrations: [react()],
  vite: { plugins: [tailwindcss()] },
});
