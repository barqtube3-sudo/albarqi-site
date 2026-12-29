import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import path from "node:path"

// Builds straight into the repo root (the folder Hostinger serves),
// without touching add-property/ or assets/leaflet/.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": path.resolve(__dirname, "src") } },
  build: { outDir: "..", emptyOutDir: false, assetsDir: "assets/app", assetsInlineLimit: 0 },
})
