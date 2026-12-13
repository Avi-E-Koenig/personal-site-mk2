// Theme switch only. Node highlighting is pure CSS (:has); everything renders without this file.
const btn = document.querySelector('[data-theme-switch]')
if (btn) {
  btn.hidden = false
  const root = document.documentElement
  const isDark = () => root.classList.contains('dark') || (!root.classList.contains('light') && matchMedia('(prefers-color-scheme: dark)').matches)
  btn.addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark'
    root.classList.remove('light', 'dark')
    root.classList.add(next)
    try { localStorage.setItem('wd-theme', next) } catch {}
  })
}
