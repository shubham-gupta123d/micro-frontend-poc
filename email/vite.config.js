import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "email",
      filename: "remoteEntry.js",
      exposes: {
        "./EmailApp": "./src/EmailApp.jsx",
      },
      remotes: {
      
        host: "http://localhost:5000/assets/remoteEntry.js",
      },
      shared: ["react", "react-dom"],
    }),
  ],
  server: {
    port: 5002,
    cors: true,
  },
  build: {
    target: "esnext",
  },
});
