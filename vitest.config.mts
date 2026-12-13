import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

// Unit tests for spec #33's two seams: the content → diagram model (a pure function) and the
// résumé route handler (fetch mocked at the edge). Both run in Node; there are no component
// tests (the running site is covered by Playwright in e2e/). ADR 0006.
export default defineConfig({
  resolve: {
    alias: { '@': fileURLToPath(new URL('./', import.meta.url)) },
  },
  test: {
    environment: 'node',
    include: ['**/*.test.ts'],
    exclude: ['node_modules/**', '.next/**', 'e2e/**', 'design/**'],
    restoreMocks: true,
    // The first unit seam (content → diagram model) lands in phase 3. Until then an empty
    // run must not fail the pre-push gate. Remove this when the first test file exists.
    passWithNoTests: true,
  },
})
