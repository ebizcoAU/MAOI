'use client'
// src/components/MobileRedirect.tsx
// ─────────────────────────────────────────────────────────────────────────────
// Rule:
//   Phone  (window.innerWidth < 768)  →  redirect to /m
//   Everything else (tablet, laptop, desktop)  →  stay on full page
//
// "Xem trang đầy đủ" on /m sets sessionStorage flag so phone users
// who explicitly choose full page don't get bounced back.
// ─────────────────────────────────────────────────────────────────────────────
import { useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'

export default function MobileRedirect() {
  const router   = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    // Only fire on root path
    if (pathname !== '/') return

    // User explicitly chose full page — respect that
    if (sessionStorage.getItem('prefer-desktop') === '1') return

    // Phone = width strictly less than 768px (md breakpoint)
    if (window.innerWidth < 768) {
      router.replace('/m')
    }
  }, [pathname, router])

  return null
}