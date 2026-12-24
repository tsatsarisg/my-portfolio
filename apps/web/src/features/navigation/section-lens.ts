// On the home page the lens in the tabs follows the section being read.
import { sectionInView } from './section-in-view'

const tabs = document.querySelector<HTMLElement>('.tabs')
const stops = [...document.querySelectorAll<HTMLAnchorElement>('.tabs a')].flatMap((link) => {
  const section = document.getElementById(link.hash.slice(1))
  return section === null ? [] : [{ link, section }]
})

// A chosen tab stays selected once the jump settles, even if the page is too short to bring its section to the top.
// The next scroll hands the lens back to the section in view.
let chosen = -1
let settled = true
let settling = 0

function settleAfter(delay: number) {
  clearTimeout(settling)
  settling = window.setTimeout(() => {
    settled = true
  }, delay)
}

function choose(hash: string) {
  chosen = stops.findIndex(({ link }) => link.hash === hash)
  settled = false
  settleAfter(500)
}

function currentStop() {
  if (chosen >= 0) return chosen
  const atPageEnd = scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 4
  const tops = stops.map(({ section }) => section.getBoundingClientRect().top)
  return sectionInView(tops, innerHeight, atPageEnd)
}

function moveLens() {
  const current = currentStop()
  stops.forEach(({ link }, index) => {
    if (index === current) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  })
  tabs?.toggleAttribute('data-active', current >= 0)
  if (current >= 0) tabs?.style.setProperty('--selected', String(current))
}

function followClicks(event: MouseEvent) {
  const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="#"]') : null
  if (link === null) return
  choose(link.hash)
  moveLens()
}

function followScroll() {
  if (settled) chosen = -1
  else settleAfter(150)
  moveLens()
}

// Going back or reloading restores the old scroll position, so only a fresh visit follows the address.
function isFreshVisit() {
  const [visit] = performance.getEntriesByType('navigation')
  return visit instanceof PerformanceNavigationTiming && visit.type === 'navigate'
}

if (stops.length > 0) {
  if (isFreshVisit()) choose(location.hash)
  document.addEventListener('click', followClicks)
  addEventListener('scroll', followScroll, { passive: true })
  addEventListener('resize', moveLens)
  moveLens()
}
