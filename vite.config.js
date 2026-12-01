import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Relative base ensures assets resolve on root domains and GitHub Pages subpaths
  base: "./"
});
