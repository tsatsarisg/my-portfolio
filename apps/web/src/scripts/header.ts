const root = document.documentElement

function isDark() {
  const theme = root.dataset['theme']
  return theme === undefined ? matchMedia('(prefers-color-scheme: dark)').matches : theme === 'dark'
}

// Safari can tint its bars from this, so it follows a theme chosen on the page.
function matchBrowserBars() {
  if (root.dataset['theme'] === undefined) return
  for (const meta of document.querySelectorAll<HTMLMetaElement>('meta[name=theme-color]')) {
    meta.content = isDark() ? '#111112' : '#f2f2f3'
  }
}
matchBrowserBars()

document.querySelector('.theme-toggle')?.addEventListener('click', () => {
  const theme = isDark() ? 'light' : 'dark'
  root.dataset['theme'] = theme
  matchBrowserBars()
  try {
    localStorage.setItem('theme', theme)
  } catch {
    // Storage is blocked, so the choice lasts for this page.
  }
})

// On the home page the lens follows the section being read.
const nav = document.querySelector<HTMLElement>('.tabs')
const links = [...document.querySelectorAll<HTMLAnchorElement>('.tabs a')]
const sections = links.flatMap((link, index) => {
  const section = link.hash === '' ? null : document.getElementById(link.hash.slice(1))
  return section === null ? [] : [{ link, index, section }]
})

// A chosen section stays selected once the jump settles, even if the page is too short to bring it to the top.
// The next scroll hands the lens back to the section in view.
let chosen: (typeof sections)[number] | undefined
let settled = true
let settling = 0

function settleAfter(delay: number) {
  clearTimeout(settling)
  settling = window.setTimeout(() => {
    settled = true
  }, delay)
}

function choose(hash: string) {
  chosen = sections.find(({ link }) => link.hash === hash)
  settled = false
  settleAfter(500)
}

function moveLens(tabs: HTMLElement) {
  // The last section can be too short to reach the reading line, so the end of the page selects it.
  const atEnd = scrollY > 0 && innerHeight + scrollY >= root.scrollHeight - 4
  const inView = atEnd
    ? sections.at(-1)
    : sections.findLast(({ section }) => section.getBoundingClientRect().top < innerHeight * 0.4)
  const active = chosen ?? inView
  for (const { link } of sections) {
    if (link !== active?.link) link.removeAttribute('aria-current')
  }
  tabs.toggleAttribute('data-active', active !== undefined)
  if (active === undefined) return
  active.link.setAttribute('aria-current', 'true')
  tabs.style.setProperty('--selected', String(active.index))
}

if (nav !== null && sections.length > 0) {
  const update = () => {
    moveLens(nav)
  }
  document.addEventListener('click', (event) => {
    const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="#"]') : null
    if (link === null) return
    choose(link.hash)
    update()
  })
  // Arriving from another page. Going back or reloading restores the old scroll position instead.
  const [arrival] = performance.getEntriesByType('navigation')
  if (arrival instanceof PerformanceNavigationTiming && arrival.type === 'navigate') choose(location.hash)
  addEventListener(
    'scroll',
    () => {
      if (settled) chosen = undefined
      else settleAfter(150)
      update()
    },
    { passive: true },
  )
  addEventListener('resize', update)
  update()
}
