
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { federation } from '@module-federation/vite'

export default defineConfig({
  plugins: [
    federation({
      name: 'shell',

      remotes: {
        dashboard: {
          type: 'module',
          name: 'dashboard',
          entry: 'http://localhost:5001/remoteEntry.js',
          entryGlobalName: 'dashboard',
          shareScope: 'default',
        },
      },

      shared: {
        react: {
          singleton: true,
        },
        'react-dom': {
          singleton: true,
        },
      },
    }),

    react(),
  ],

  server: {
    port: 5000,
    strictPort: true,
  },

  build: {
    target: 'chrome89',
  },
})
