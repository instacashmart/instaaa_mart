import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Builds the bundle used by the Android admin app (android-admin/).
const adminApp = {
  name: "admin-app",
  transformIndexHtml: {
    order: "pre",
    handler: (html) => html.replace("/src/main.jsx", "/src/adminMain.jsx"),
  },
  // Product photos (100 MB+) are not packed in the APK: the app loads them
  // from www.instacashmart.in, which serves the same file names.
  generateBundle(_, bundle) {
    for (const file of Object.keys(bundle)) {
      const photo = /\.(png|jpe?g|webp|avif|gif)$/i.test(file) && !/\/logo-/.test(file);
      if (photo || file.endsWith(".ttf")) delete bundle[file];
    }
  },
};

export default defineConfig(({ mode }) => ({
  plugins: [react(), mode === "admin-app" && adminApp],
  // Absolute asset paths so deep links like /admin or /sell-phone/apple load correctly.
  base: "/",
  build: mode === "admin-app"
    ? { outDir: "android-admin/app/src/main/assets/web", emptyOutDir: true }
    : {},
}));
