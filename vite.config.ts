import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return;
          if (id.includes("@dimforge/rapier")) return "vendor-rapier";
          if (id.includes("@react-three") || id.includes("postprocessing")) {
            return "vendor-r3f";
          }
          if (id.includes("three-stdlib")) return "vendor-three-stdlib";
          if (id.includes("/three/") || id.includes("\\three\\")) {
            return "vendor-three";
          }
          if (id.includes("gsap") || id.includes("@gsap")) return "vendor-gsap";
          if (id.includes("jquery")) return "vendor-jquery";
          if (id.includes("react-router")) return "vendor-router";
        },
      },
    },
  },
});
