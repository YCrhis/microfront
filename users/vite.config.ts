import { federation } from "@module-federation/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
     federation({
      name: 'user',
      filename: 'remoteEntry.js',

      exposes: {
        './UserList': './src/components/UserList.tsx',
      },

      shared: ['react', 'react-dom'],
    }),
  ],

  server: {
    port: 5002,
    strictPort: true,
  },
});
