// Theme switch. Without JS the page follows the OS through color-scheme.
const root = document.documentElement
const button = document.querySelector('[data-theme-switch]')
const label = () => {
  const dark = root.classList.contains('dark')
  button.setAttribute('aria-label', dark ? button.dataset.toLight : button.dataset.toDark)
}
button.hidden = false
label()
button.addEventListener('click', () => {
  const next = root.classList.contains('dark') ? 'light' : 'dark'
  root.classList.remove('light', 'dark')
  root.classList.add(next)
  try { localStorage.setItem('ledger-theme', next) } catch {}
  label()
})
