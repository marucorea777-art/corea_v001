import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Google AI Studio turns hot reload off with DISABLE_HMR while its agent edits files.
  server: { port: 3000, host: "0.0.0.0", hmr: process.env.DISABLE_HMR !== "true" },
});
