import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'

import { defaultLocale, isLocale } from './i18n/config'

const PUBLIC_FILE = /\.[^/]+$/
const SKIP_PATH_PREFIXES = ['/api', '/admin', '/_next', '/media']

export function middleware(request: NextRequest) {
  const { nextUrl } = request
  const { pathname } = nextUrl

  if (
    PUBLIC_FILE.test(pathname) ||
    SKIP_PATH_PREFIXES.some((prefix) => pathname.startsWith(prefix))
  ) {
    return NextResponse.next()
  }

  const [, maybeLocale, ...rest] = pathname.split('/')

  if (maybeLocale && isLocale(maybeLocale)) {
    const rewrittenPath = `/${rest.join('/')}`.replace(/\/$/, '') || '/'
    const rewriteURL = nextUrl.clone()
    rewriteURL.pathname = rewrittenPath

    const requestHeaders = new Headers(request.headers)
    requestHeaders.set('x-locale', maybeLocale)

    return NextResponse.rewrite(rewriteURL, {
      request: {
        headers: requestHeaders,
      },
    })
  }

  const redirectURL = nextUrl.clone()
  redirectURL.pathname = `/${defaultLocale}${pathname === '/' ? '' : pathname}`

  return NextResponse.redirect(redirectURL)
}

export const config = {
  matcher: ['/((?!_next|api|admin|media).*)'],
}
