import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  base: "/Ashraf-Portfolio/",
  build: {
    outDir: "docs",
  },
  define: {
    // Resume buttons appear once public/resume.pdf exists.
    "import.meta.env.VITE_HAS_RESUME": JSON.stringify(
      fs.existsSync(path.resolve(__dirname, "public/resume.pdf")),
    ),
  },
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
