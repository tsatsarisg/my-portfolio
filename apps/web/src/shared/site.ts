const BASE = import.meta.env.BASE_URL.replace(/\/$/, '')

/** A link inside the site: '/books' becomes '/my-portfolio/books'. */
export function link(path: string) {
  return BASE + path
}

/** The full public address, for search engines and social previews. */
export function publicUrl(path: string) {
  return new URL(link(path), import.meta.env.SITE).href
}
