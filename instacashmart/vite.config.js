import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Builds the bundle used by the Android admin app (android-admin/).
const adminApp = {
  name: "admin-app",
  configResolved({env, command}) {
    if (command !== "build") return;
    const required = ["API_KEY", "AUTH_DOMAIN", "PROJECT_ID", "APP_ID"];
    const missing = required.filter(name => !env["VITE_FIREBASE_" + name]?.trim());
    if (missing.length) {
      throw new Error("Admin sign-in requires Firebase settings. Missing VITE_FIREBASE_ values: " + missing.join(", "));
    }
    if (env.VITE_FIREBASE_PROJECT_ID !== "instamart-11e2e") {
      throw new Error("Wrong Firebase project for the InstaCashMart admin APK.");
    }
  },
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
