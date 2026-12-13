import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

// Unit + integration tests (jsdom). Playwright journeys live in e2e/ and are excluded.
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./', import.meta.url)) },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./test/setup.ts'],
    include: ['**/*.test.{ts,tsx}'],
    exclude: ['node_modules/**', '.next/**', 'e2e/**', 'design-research/**'],
    restoreMocks: true,
    // next-intl imports 'next/navigation' without an extension; inlining it lets Vite
    // resolve that (and apply our vi.mock) instead of Node's strict ESM loader.
    server: { deps: { inline: ['next-intl'] } },
  },
})
