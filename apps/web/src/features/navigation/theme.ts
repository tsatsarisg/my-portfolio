const root = document.documentElement

function isDark() {
  const theme = root.dataset['theme']
  return theme === undefined ? matchMedia('(prefers-color-scheme: dark)').matches : theme === 'dark'
}

// Safari can tint its bars from this, so it follows a theme chosen on the page.
function matchBrowserBars() {
  if (root.dataset['theme'] === undefined) return
  const { backgroundColor } = getComputedStyle(root)
  for (const meta of document.querySelectorAll<HTMLMetaElement>('meta[name=theme-color]')) {
    meta.content = backgroundColor
  }
}

function saveTheme(theme: string) {
  try {
    localStorage.setItem('theme', theme)
  } catch {
    // Storage is blocked, so the choice lasts for this page.
  }
}

document.querySelector('.theme-toggle')?.addEventListener('click', () => {
  const theme = isDark() ? 'light' : 'dark'
  root.dataset['theme'] = theme
  matchBrowserBars()
  saveTheme(theme)
})
matchBrowserBars()
