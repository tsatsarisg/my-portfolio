const button = document.querySelector<HTMLButtonElement>('.copy-email')
const announcement = document.querySelector<HTMLElement>('#copy-status')

if (button !== null && announcement !== null && 'clipboard' in navigator) {
  const label = button.textContent
  let reset = 0
  button.hidden = false

  const copy = async () => {
    let result = 'Copied'
    try {
      await navigator.clipboard.writeText(button.dataset['email'] ?? '')
    } catch {
      result = 'Couldn’t copy'
    }
    button.textContent = result
    announcement.textContent = result === 'Copied' ? 'Email address copied' : 'Couldn’t copy the email address'
    clearTimeout(reset)
    reset = window.setTimeout(() => {
      button.textContent = label
      announcement.textContent = ''
    }, 2500)
  }

  button.addEventListener('click', () => {
    copy().catch(() => undefined)
  })
}
