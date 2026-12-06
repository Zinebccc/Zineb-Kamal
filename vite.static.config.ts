import { defineConfig } from "@lovable.dev/vite-tanstack-config";

const configuredBasePath = process.env.PAGES_BASE_PATH ?? "/";

if (!configuredBasePath.startsWith("/") || !configuredBasePath.endsWith("/")) {
  throw new Error("PAGES_BASE_PATH must start and end with /");
}

const basePath = configuredBasePath === "/" ? "" : configuredBasePath.replace(/\/+$/, "");
const publicBasePath = basePath ? `${basePath}/` : "/";

export default defineConfig({
  cloudflare: false,
  tanstackStart: {
    server: { entry: "server" },
    router: { basepath: basePath || undefined },
    pages: [
      { path: basePath ? `${basePath}/` : "/" },
      { path: basePath ? `${basePath}/portfolio` : "/portfolio" },
    ],
    prerender: {
      enabled: true,
      autoStaticPathsDiscovery: false,
      crawlLinks: false,
      failOnError: true,
    },
  },
  vite: {
    base: publicBasePath,
    build: { outDir: "dist-static" },
  },
});
