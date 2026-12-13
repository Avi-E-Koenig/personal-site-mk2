// Theme switch, and Escape / outside tap for the small-screen menu. The page works without this file.
const root = document.documentElement

document.querySelector('.theme').addEventListener('click', () => {
  const next = root.classList.contains('dark') ? 'light' : 'dark'
  root.classList.remove('light', 'dark')
  root.classList.add(next)
  try {
    localStorage.setItem('c-theme', next)
  } catch {
    // Storage can be blocked; the switch still works for this page view.
  }
})

const menu = document.querySelector('.menu')
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !menu.open) return
  menu.open = false
  menu.querySelector('summary').focus()
})
document.addEventListener('click', (event) => {
  if (!menu.contains(event.target) || event.target.closest('a')) menu.open = false
})
