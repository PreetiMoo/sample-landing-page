import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/**
 * GitHub Pages base path:
 * - In GitHub Actions, `GITHUB_REPOSITORY` is `owner/repo` → base is `/repo/` (except user site `*.github.io` → `/`).
 * - Locally: set `VITE_BASE_PATH=/your-repo-name/` when testing a production build for a project site.
 */
function githubPagesBase(): string {
  const explicit = process.env.VITE_BASE_PATH?.trim();
  if (explicit) {
    const withSlash = explicit.startsWith("/") ? explicit : `/${explicit}`;
    return withSlash.endsWith("/") ? withSlash : `${withSlash}/`;
  }
  const full = process.env.GITHUB_REPOSITORY;
  if (!full) return "/";
  const repo = full.split("/")[1];
  if (!repo) return "/";
  if (repo.endsWith(".github.io")) return "/";
  return `/${repo}/`;
}

export default defineConfig({
  base: githubPagesBase(),
  plugins: [react(), tailwindcss()],
  server: {
    allowedHosts: ["localhost", "127.0.0.1", "0.0.0.0","24ef-2401-4900-7ddb-d18d-2d46-34cd-efdc-cead.ngrok-free.app"],
  },
});
