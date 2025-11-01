import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "chat",
      filename: "remoteEntry.js",
      exposes: {
        "./ChatApp": "./src/ChatApp.jsx",
      },
      remotes: {
        host: "http://localhost:5000/assets/remoteEntry.js", // 👈 Important
      },
      shared: ["react", "react-dom"],
    }),
  ],
  server: {
    port: 5001,
    cors: true,
    strictPort: true,
  },
  build: {
    target: "esnext",
    modulePreload: false,
    minify: false,
    cssCodeSplit: false,
  },
});
