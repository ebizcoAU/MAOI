// src/middleware.ts
// ─────────────────────────────────────────────────────────────────────────────
// Mobile redirect — Next.js 14
//
// Mobile users landing on "/" → redirect to "/m" (5-section lightweight page)
// Desktop users → pass through to full homepage
//
// Detection priority:
//   1. Sec-CH-UA-Mobile: ?1  (Chrome/Edge/Samsung — most reliable)
//   2. User-Agent string     (iPhone, Android Mobile, Opera Mini, etc.)
//   3. Referer check         (came from /m "Xem trang đầy đủ" → keep on desktop)
// ─────────────────────────────────────────────────────────────────────────────
import { NextRequest, NextResponse } from 'next/server'

const MOBILE_UA = /Android.*Mobile|iPhone|iPod|BlackBerry|IEMobile|Opera Mini|Windows Phone/i

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Only intercept root path
  if (pathname !== '/') return NextResponse.next()

  // User navigated back from /m ("Xem trang đầy đủ →") — respect choice
  const referer = request.headers.get('referer') ?? ''
  if (referer.includes('/m')) return NextResponse.next()

  // Modern browsers send Sec-CH-UA-Mobile header
  if (request.headers.get('sec-ch-ua-mobile') === '?1') {
    return NextResponse.redirect(new URL('/m', request.url))
  }

  // Fallback: User-Agent string
  const ua = request.headers.get('user-agent') ?? ''
  if (MOBILE_UA.test(ua)) {
    return NextResponse.redirect(new URL('/m', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/'],
}