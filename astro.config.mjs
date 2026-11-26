import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://gta6porttracker.app",
  trailingSlash: "always",
  vite: {
    plugins: [tailwindcss()],
  },
});
