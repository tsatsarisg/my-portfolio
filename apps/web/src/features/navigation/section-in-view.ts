/**
 * The index of the section being read, or -1 above the first one.
 * The last section can be too short to reach the reading line, so the end of the page selects it.
 */
export function sectionInView(tops: number[], viewportHeight: number, atPageEnd: boolean) {
  return atPageEnd ? tops.length - 1 : tops.findLastIndex((top) => top < viewportHeight * 0.4)
}
