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
  // Saved first: the crossfade starts a moment later, and the visitor may already be leaving the page.
  saveTheme(theme)
  const show = () => {
    root.dataset['theme'] = theme
    matchBrowserBars()
  }
  const crossfade = 'startViewTransition' in document && matchMedia('(prefers-reduced-motion: no-preference)').matches
  if (crossfade) document.startViewTransition(show)
  else show()
})
matchBrowserBars()
