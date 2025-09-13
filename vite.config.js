import { defineConfig } from "vite";

export default defineConfig({
  root: ".", // where index.html is
  build: {
    outDir: "dist", // Vercel will deploy this
  },
});
