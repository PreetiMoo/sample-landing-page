import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    allowedHosts: ["localhost", "127.0.0.1", "0.0.0.0","24ef-2401-4900-7ddb-d18d-2d46-34cd-efdc-cead.ngrok-free.app"],
  },
});
