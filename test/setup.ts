import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

// Vitest globals are off, so Testing Library can't register its own cleanup.
afterEach(() => cleanup())

// next/font only works inside Next's compiler. In tests, each font the site loads returns
// the shape components read (className, variable, style) with stable fake values. Vitest
// checks mocked exports by name, so every font used must be listed here.
vi.mock('next/font/google', () => {
  const font = (name: string) => () => ({
    className: `font-${name}`,
    variable: `--font-${name}`,
    style: { fontFamily: name },
  })
  return {
    Frank_Ruhl_Libre: font('Frank_Ruhl_Libre'),
    IBM_Plex_Sans: font('IBM_Plex_Sans'),
    IBM_Plex_Mono: font('IBM_Plex_Mono'),
  }
})

// next/navigation's hooks need the App Router context, which tests don't have. Keep the
// real module (next-intl reads other exports from it) and stub only the hooks: a fixed
// pathname and spy-able router methods. Override per test, e.g.
// vi.mocked(usePathname).mockReturnValue('/case-studies').
vi.mock('next/navigation', async (importOriginal) => ({
  ...(await importOriginal<typeof import('next/navigation')>()),
  usePathname: vi.fn(() => '/'),
  useRouter: vi.fn(() => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
    back: vi.fn(),
    forward: vi.fn(),
    refresh: vi.fn(),
  })),
  useSearchParams: vi.fn(() => new URLSearchParams()),
  useParams: vi.fn(() => ({ locale: 'en' })),
}))
