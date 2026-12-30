if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js')
}

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault()
  document.getElementById('install-app')?.remove()
  const button = document.createElement('button')
  button.id = 'install-app'
  button.textContent = 'Instalar app'
  button.style.cssText = 'position:fixed;right:16px;bottom:90px;z-index:2000;padding:12px 18px;border:0;border-radius:24px;background:#123a6f;color:#fff;font-weight:700;cursor:pointer'
  button.onclick = async () => {
    button.remove()
    await event.prompt()
  }
  document.body.appendChild(button)
})

window.addEventListener('appinstalled', () => document.getElementById('install-app')?.remove())
