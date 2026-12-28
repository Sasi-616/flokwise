import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    assetsDir: "_vite",
    // scripts/addApp.js copies this into dist after the Astro build
    outDir: "../dist-app",
    emptyOutDir: true,
    // The minifier rejects the "@container anchored()" rule in index.css
    cssMinify: false,
  },
});
