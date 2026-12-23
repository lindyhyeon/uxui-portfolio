import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'

// https://vite.dev/config/
export default defineConfig({
  // Relative base so the build works from any folder or host path.
  base: "./",
  plugins: [react()],
  // One HTML file per page, so /work/joi/ and /work/allwork/ work on any static host.
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL("./index.html", import.meta.url)),
        joi: fileURLToPath(new URL("./work/joi/index.html", import.meta.url)),
        linemateGuest: fileURLToPath(new URL("./work/linemate-guest/index.html", import.meta.url)),
        allwork: fileURLToPath(new URL("./work/allwork/index.html", import.meta.url)),
        meetingRoom: fileURLToPath(new URL("./work/meeting-room/index.html", import.meta.url)),
      },
    },
  },
})
