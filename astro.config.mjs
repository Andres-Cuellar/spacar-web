// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://spacardetailingllc.com",
  trailingSlash: "always",
  integrations: [sitemap({ filter: (page) => !page.endsWith("/reviews/") })],
  vite: {
    plugins: [tailwindcss()],
  },
});
