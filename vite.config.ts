import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";

export default defineConfig({
  server: {
    port: 3001,
    proxy: {
      "/api": "http://localhost:7000",
      // "/api/products/events": {
      //   target: "ws://localhost:7001", //TODO: need 7001 or 7002 when running on docker
      //   ws: true,
      //   rewrite: path => path.replace(/^\/api/, ''),
      //   secure: false,
      // },
      // "/socket.io": {
      //   target: "ws://localhost:7001",
      //   ws: true,
      // }
    }
  },
  plugins: [
    react(),
    federation({
      name: "main-app",
      filename: "remoteEntry.js",
      remotes: {
        "users-app": "http://localhost:3002/assets/remoteEntry.js",
        "products-app": "http://localhost:3003/assets/remoteEntry.js",
      },
      exposes: {
        "./App": "./src/App",
      },
      shared: ["react", "react-dom", "@mui/icons-material",
        "@emotion/react", "@emotion/styled", "@mui/material", "@mui/styled-engine-sc", "styled-components"],
    }),
    // {
    //   name: 'vite-plugin-notify-host-on-rebuild',
    //   apply(config, { command }) {
    //     return Boolean(command === 'build' && config.build?.watch);
    //   },
    //   async buildEnd(error) {
    //     if (!error) {
    //       try {
    //         await fetch('http://localhost:3000/__fullReload');
    //       } catch (e) {
    //         console.log(e);
    //       }
    //     }
    //   },
    // },
  ],
  build: {
    modulePreload: false,
    target: "esnext",
    minify: false,
    cssCodeSplit: false,
  },
});