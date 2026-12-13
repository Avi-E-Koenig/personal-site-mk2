import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

// Unit + integration tests in jsdom (spec #33 seams 2 and 3). Playwright journeys live in e2e/.
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./', import.meta.url)) },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./test/setup.ts'],
    include: ['**/*.test.{ts,tsx}'],
    exclude: ['node_modules/**', '.next/**', 'e2e/**', 'design/**'],
    restoreMocks: true,
    // The first unit seam (content → diagram model) lands in phase 3. Until then an empty
    // run must not fail the pre-push gate. Remove this when the first test file exists.
    passWithNoTests: true,
    // next-intl imports 'next/navigation' without a file extension. Inlining it lets Vite
    // resolve that import (and apply the mock in test/setup.ts) instead of Node's strict
    // ESM loader, which rejects it.
    server: { deps: { inline: ['next-intl'] } },
  },
})
