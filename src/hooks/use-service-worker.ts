import { useEffect, useEffectEvent } from 'react'
import { registerSW } from 'virtual:pwa-register'

// an update waits for the user : the toast says so, and only the Reload button lets the new version take over
// oxlint-disable-next-line no-magic-numbers
export const updateToastDuration = 10 * 60 * 1000

const isProduction = import.meta.env.PROD

// registers the offline worker in the built app only, dev mode is left alone
// onUpdate gets the function that applies a waiting update, the page then reloads once on the new version
export function useServiceWorker(onUpdate: (apply: () => void) => void, isEnabled = isProduction) {
  const offerUpdate = useEffectEvent(onUpdate)
  useEffect(() => {
    if (!isEnabled) return
    const update = registerSW({ onNeedRefresh: () => offerUpdate(() => void update(true)) })
  }, [isEnabled])
}
