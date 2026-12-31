import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "wedodare-root",
    compatibilityDate: "2026-12-29",
    workersDev: false,
    previewUrls: false,
    domains: ["www.wedodare.com"],
    assets: {
      htmlHandling: "drop-trailing-slash",
      notFoundHandling: "404-page",
    },
  },
});
