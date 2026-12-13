import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

afterEach(() => cleanup())

// next/font only works inside Next's compiler. In tests, each font loader returns
// the shape components read (className, variable, style) with stable fake values.
vi.mock('next/font/google', () => {
  const font = (name: string) => () => ({
    className: `font-${name}`,
    variable: `--font-${name}`,
    style: { fontFamily: name },
  })
  return new Proxy({}, { get: (_target, name) => font(String(name)) })
})

// next/navigation's hooks need the App Router context. Keep the real module (next-intl
// reads other exports from it) and stub only the hooks: a fixed pathname and spy-able
// router methods. Override per test with vi.mocked(usePathname).mockReturnValue(...).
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
