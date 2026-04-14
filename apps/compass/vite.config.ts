import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: [
      // More specific subpath must come first
      {
        find: '@compass/design-system/tokens.css',
        replacement: path.resolve(__dirname, '../../packages/design-system/src/tokens/tokens.css'),
      },
      {
        find: '@compass/design-system',
        replacement: path.resolve(__dirname, '../../packages/design-system/src/index.ts'),
      },
    ],
  },
})
