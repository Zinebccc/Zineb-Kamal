import { defineConfig } from "vite";

export default defineConfig({
  build: { outDir: "dist-static/client" },
  preview: { host: "127.0.0.1" },
});
