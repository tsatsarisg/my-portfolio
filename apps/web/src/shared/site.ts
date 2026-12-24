/** The full public address, for search engines and social previews. */
export function publicUrl(path: string) {
  return new URL(path, import.meta.env.SITE).href
}
