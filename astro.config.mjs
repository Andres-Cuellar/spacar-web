// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://spacardetailingllc.com",
  trailingSlash: "always",
  integrations: [sitemap({
    filter: (page) => !["/reserva-confirmada/", "/contacto-confirmado/"].includes(new URL(page).pathname),
  })],
  vite: {
    plugins: [tailwindcss()],
  },
});
