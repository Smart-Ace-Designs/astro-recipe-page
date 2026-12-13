// @ts-check
import { defineConfig, fontProviders } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://smart-ace-designs.github.io",
  base: "/astro-recipe-page",
  trailingSlash: "always",
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      include: [
        "astro/virtual-modules/transitions-router.js",
        "astro/virtual-modules/transitions-types.js",
        "astro/virtual-modules/transitions-events.js",
        "astro/virtual-modules/transitions-swap-functions.js",
      ],
    },
  },
  fonts: [
    {
      name: "Outfit",
      provider: fontProviders.google(),
      cssVariable: "--font-outfit",
      weights: [400, 600, 700],
      styles: ["normal"],
    },
    {
      name: "Young Serif",
      provider: fontProviders.google(),
      cssVariable: "--font-young-serif",
      weights: [400],
      styles: ["normal"],
    },
  ],
});
