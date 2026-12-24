/** Prepares rendered Markdown: wide tables scroll inside their own box. */
export function articleHtml(html: string) {
  return html
    .replaceAll('<table>', '<div class="table-scroll" role="region" aria-label="Table" tabindex="0"><table>')
    .replaceAll('</table>', '</table></div>')
}
