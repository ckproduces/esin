import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

export default defineConfig({
  // Relative asset paths, so the build runs from any folder (GitHub Pages serves it under /esin/).
  base: "./",
  plugins: [react()],
  server: { port: 5173 },
})
