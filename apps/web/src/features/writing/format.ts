export function readingMinutes(text = '') {
  return Math.max(1, Math.ceil(text.trim().split(/\s+/).length / 200))
}

export function formatDate(date: Date) {
  return new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(date)
}

export function isoDate(date: Date) {
  return date.toISOString().slice(0, 10)
}
