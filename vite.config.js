import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { createSitemapXml } from "./src/seo/sitemap.js";

const localSitemap = {
  name: "matchx-local-sitemap",
  configureServer(server) {
    server.middlewares.use("/sitemap.xml", (_request, response) => {
      response.statusCode = 200;
      response.setHeader("Content-Type", "application/xml; charset=utf-8");
      response.setHeader("Cache-Control", "no-cache");
      response.end(createSitemapXml());
    });
  },
};

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), localSitemap],
  server: {
    port: 5173,
  },
});
