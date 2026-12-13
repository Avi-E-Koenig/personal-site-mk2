import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { usePathname } from 'next/navigation'
import { renderWithProviders } from '@/test/render'
import Navigation from './Navigation'

describe('Navigation', () => {
  beforeEach(() => {
    vi.mocked(usePathname).mockReturnValue('/')
  })

  it('renders the nav links from the English messages', () => {
    renderWithProviders(<Navigation />)
    expect(screen.getAllByRole('link', { name: 'Case Studies' }).length).toBeGreaterThan(0)
  })

  it('opens the mobile menu from the toggle button', async () => {
    const user = userEvent.setup()
    renderWithProviders(<Navigation />)
    const toggle = screen.getByRole('button', { name: 'Toggle menu' })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
  })
})
