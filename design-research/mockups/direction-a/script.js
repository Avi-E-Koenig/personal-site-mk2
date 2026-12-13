// Theme switch and menu niceties. Without JS the page follows the OS theme and the menu still opens.
const root = document.documentElement
document.querySelector('.theme').addEventListener('click', () => {
  const next = root.classList.contains('dark') ? 'light' : 'dark'
  root.classList.remove('light', 'dark')
  root.classList.add(next)
  try { localStorage.setItem('theme', next) } catch {}
})
const menu = document.querySelector('.menu')
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || !menu.open) return
  menu.open = false
  menu.querySelector('summary').focus()
})
document.addEventListener('click', (e) => { if (!menu.contains(e.target)) menu.open = false })
