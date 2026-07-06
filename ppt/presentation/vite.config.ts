import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// On `vite build` (CI → GitHub Pages, mounted under the root site's /ppt/
// subpath) assets must be served from that subpath; local `vite dev` stays
// at "/" so the existing preview / launch.json workflow is untouched.
// Chapters reference images via `import.meta.env.BASE_URL`, so they follow
// this base automatically.
export default defineConfig(({ command }) => ({
  base: command === "build" ? "/mech-claw-roadshow/ppt/" : "/",
  plugins: [react()],
  server: {
    port: process.env.PORT ? Number(process.env.PORT) : 5174,
    fs: { allow: [".."] },
  },
}));
