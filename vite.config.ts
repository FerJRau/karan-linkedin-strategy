import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { defineConfig } from "vite";

// Standalone static build (portable — no platform-specific runtime).
// `base: "./"` keeps asset URLs relative so the site works whether it is
// served from a domain root or from a GitHub Pages project sub-path
// (https://<user>.github.io/<repo>/). Client-side routing uses hash mode
// (see client/src/App.tsx) so deep links resolve on static hosts.
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
    },
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist"),
    emptyOutDir: true,
  },
  server: { port: 3000, host: true },
});
