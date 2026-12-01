
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { federation } from '@module-federation/vite'

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'dashboard',
      filename: 'remoteEntry.js',

      exposes: {
        './Dashboard': './src/components/Dashboard.tsx',
        './DashboradStats': './src/components/DashboradStats.tsx'
      },

      shared: ['react', 'react-dom'],
    }),
  ],

  server: {
    port: 5001,
    strictPort: true,
  },

  preview: {
    port: 5001,
    strictPort: true,
  },

  build: {
    target: 'chrome89',
  },
})
