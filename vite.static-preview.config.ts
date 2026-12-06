import { defineConfig } from "vite";

export default defineConfig({
  base: process.env.PAGES_BASE_PATH ?? "/",
  build: { outDir: "dist-static/client" },
  preview: { host: "127.0.0.1" },
});
