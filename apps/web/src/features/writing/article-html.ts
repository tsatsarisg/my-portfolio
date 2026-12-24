/** Prepares rendered Markdown: site links get the base path, and wide tables scroll inside their own box. */
export function articleHtml(html: string, base: string) {
  return html
    .replace(/(<(?:a|img)\b[^>]*?\s(?:href|src)=")(\/(?!\/)[^"]*)/g, (match, start: string, path: string) =>
      path === base || path.startsWith(`${base}/`) ? match : start + base + path,
    )
    .replaceAll('<table>', '<div class="table-scroll" role="region" aria-label="Table" tabindex="0"><table>')
    .replaceAll('</table>', '</table></div>')
}
