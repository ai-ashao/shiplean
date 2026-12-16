import { createIsomorphicFn } from '@tanstack/react-start'
import { getRequest } from '@tanstack/react-start/server'

// The router and response middleware can run in either order. Share only within one request.
const nonces = new WeakMap<Request, string>()

export const getCspNonce = createIsomorphicFn()
  .server(() => {
    const enabled = import.meta.env.VITE_ADSENSE_CSP === 'true'
    if (!enabled) return undefined
    const request = getRequest()
    let nonce = nonces.get(request)
    if (!nonce) {
      nonce = btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(18))))
      nonces.set(request, nonce)
    }
    return nonce
  })
  .client(() => undefined) // TanStack restores ssr.nonce from HeadContent on hydration.
