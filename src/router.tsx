import { createRouter } from '@tanstack/react-router'
import { AppError } from '@/components/app-error'
import { getCspNonce } from '@/lib/csp-nonce'
import { routeTree } from './routeTree.gen'

export function getRouter() {
  return createRouter({
    routeTree,
    ssr: { nonce: getCspNonce() },
    scrollRestoration: true,
    defaultPreload: 'intent',
    defaultPreloadStaleTime: 0,
    defaultErrorComponent: AppError,
  })
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
