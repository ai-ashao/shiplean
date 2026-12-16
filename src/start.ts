import { createMiddleware, createStart } from '@tanstack/react-start'
import { getCspNonce } from '@/lib/csp-nonce'

// A trusted loader may create its own scripts. Keep frames, images and requests scoped.
const adOrigins =
  'https://*.googlesyndication.com https://*.doubleclick.net https://*.googleadservices.com https://*.googletagservices.com https://fundingchoicesmessages.google.com https://adservice.google.com https://www.google.com'

function contentSecurityPolicy(nonce?: string) {
  const adSources = nonce ? ` ${adOrigins}` : ''
  return [
    "default-src 'self'",
    nonce ? "base-uri 'none'" : "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "object-src 'none'",
    `img-src 'self' data:${adSources}`,
    "style-src 'self' 'unsafe-inline'",
    "font-src 'self'",
    nonce
      ? `script-src 'nonce-${nonce}' 'strict-dynamic' 'self' https://www.googletagmanager.com https://pagead2.googlesyndication.com`
      : "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com",
    `connect-src 'self' https://www.google-analytics.com${adSources}`,
    `frame-src 'self'${adSources}`,
  ].join('; ')
}

const securityHeaders = createMiddleware({ type: 'request' }).server(async ({ next }) => {
  const result = await next()
  const headers = new Headers(result.response.headers)
  const nonce = getCspNonce()
  headers.set('content-security-policy', contentSecurityPolicy(nonce))
  if (nonce && headers.get('content-type')?.includes('text/html')) {
    // A shared cache must never replay a document with another request's nonce.
    headers.set('cache-control', 'private, no-store')
  }
  headers.set('permissions-policy', 'camera=(), microphone=(), geolocation=()')
  headers.set('referrer-policy', 'strict-origin-when-cross-origin')
  headers.set('x-content-type-options', 'nosniff')
  headers.set('x-frame-options', 'DENY')

  return {
    ...result,
    response: new Response(result.response.body, {
      status: result.response.status,
      statusText: result.response.statusText,
      headers,
    }),
  }
})

export const startInstance = createStart(() => ({
  requestMiddleware: [securityHeaders],
}))
