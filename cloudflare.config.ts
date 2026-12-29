import { defineConfig, triggers } from "cf/config";

export default defineConfig({
  worker: {
    name: "wedodare-root",
    compatibilityDate: "2026-12-29",
    workersDev: false,
    previewUrls: false,
    triggers: [
      triggers.fetch({ pattern: "www.wedodare.com/*", zone: "wedodare.com" }),
    ],
    assets: {
      htmlHandling: "drop-trailing-slash",
      notFoundHandling: "404-page",
    },
  },
});
