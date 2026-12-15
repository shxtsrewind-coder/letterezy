import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: '/play/letterezy/', // served at bgameworld.com/play/letterezy/ (see worker.js)
  plugins: [react()],
});
