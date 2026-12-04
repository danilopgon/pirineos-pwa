import { registerSW } from 'virtual:pwa-register'

const UPDATED_KEY = 'pirineos:actualizada:v1'
let registration: ServiceWorkerRegistration | undefined

registerSW({
  immediate: true,
  onRegisteredSW: (_url, currentRegistration) => {
    registration = currentRegistration
  },
  onNeedReload: () => {
    try {
      sessionStorage.setItem(UPDATED_KEY, '1')
    } catch {
      // La recarga sigue siendo segura porque el plan vive en localStorage.
    }
    window.location.reload()
  },
})

export function checkForPwaUpdate() {
  // Sin red, update() rechaza: no es un error, se reintenta en la siguiente visita.
  const ignore = () => undefined
  if (registration) {
    registration.update().catch(ignore)
    return
  }
  navigator.serviceWorker?.getRegistration().then((currentRegistration) => {
    registration = currentRegistration
    return currentRegistration?.update()
  }).catch(ignore)
}

export function consumeUpdatedFlag(): boolean {
  try {
    const updated = sessionStorage.getItem(UPDATED_KEY) === '1'
    sessionStorage.removeItem(UPDATED_KEY)
    return updated
  } catch {
    return false
  }
}
