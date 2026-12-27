import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tsconfigPaths(), tailwindcss()],
  resolve: {
    alias: [{ find: "@", replacement: "/src" }],
  },
  build: {
    target: "es2020",
    rollupOptions: {
      output: {
        // Libraries change rarely: give them their own long-cached chunks so a
        // content edit only re-downloads the small app chunk.
        manualChunks(id) {
          if (!id.includes("node_modules")) return;
          if (id.includes("three") || id.includes("@react-three")) return; // stays with the lazy 3D chunk
          if (/[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/.test(id)) return "react";
          if (id.includes("framer-motion") || id.includes("motion-dom") || id.includes("motion-utils")) return "motion";
          if (id.includes("@tanstack")) return "router";
          if (id.includes("react-icons") || id.includes("lucide-react")) return "icons";
        },
      },
    },
  },
});
