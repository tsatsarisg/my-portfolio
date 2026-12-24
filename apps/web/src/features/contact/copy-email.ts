const button = document.querySelector<HTMLButtonElement>('.copy-email')
const announcement = document.querySelector<HTMLElement>('.copy-announcement')

if (button !== null && announcement !== null && 'clipboard' in navigator) {
  const initialLabel = button.textContent
  let reset = 0

  const show = (label: string, message: string) => {
    button.textContent = label
    announcement.textContent = message
  }
  const showBriefly = (label: string, message: string) => {
    show(label, message)
    clearTimeout(reset)
    reset = window.setTimeout(() => {
      show(initialLabel, '')
    }, 2500)
  }

  button.addEventListener('click', () => {
    navigator.clipboard.writeText(button.value).then(
      () => {
        showBriefly('Copied', 'Email address copied')
      },
      () => {
        showBriefly('Couldn’t copy', 'Couldn’t copy the email address')
      },
    )
  })
  button.hidden = false
}
