import { defineConfig } from "astro/config";

import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  // Needed for absolute URLs: canonical links, share previews and sitemap.
  site: "https://piotrwojcik.fr",

  integrations: [
    react(),
    sitemap({ filter: (page) => !page.includes("/success") }),
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});
