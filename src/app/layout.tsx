import type { Metadata } from 'next'
import { Be_Vietnam_Pro, Instrument_Serif } from 'next/font/google'
import './globals.css'
import MobileRedirect from '@/components/MobileRedirect'

const beVietnam = Be_Vietnam_Pro({
  subsets: ['vietnamese', 'latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-bevietnam',
})

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-instrument',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://maoi.antifake.vn'),
  title: 'Má ơi (MAOI) — Hệ điều hành cho doanh nghiệp nhỏ Việt Nam',
  description:
    'Bán hàng giọng nói, quản lý kho, thuế HKD 2026, nhiều thiết bị qua WiFi nội bộ — tất cả trong một app. Offline 100%. Miễn phí 1 năm. Dành cho tiểu thương và hộ kinh doanh Việt Nam.',
  keywords: ['má ơi', 'MAOI', 'pos', 'bán hàng', 'giọng nói', 'tiểu thương', 'thuế 2026', 'hkd', 'offline'],
  openGraph: {
    title: 'Má ơi (MAOI) — Bán hàng giọng nói · Thuế 2026 · Offline 100%',
    description: 'Chỉ cần nói — Má ơi lo hết. Bán hàng, sổ sách, thuế, nhiều thiết bị.',
    images: [{ url: '/images/og-image.jpg' }],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${beVietnam.variable} ${instrumentSerif.variable}`}>
      <body className="font-sans bg-[#fafaf9] text-[#1a1a1a]">
        <MobileRedirect />
        {children}
      </body>
    </html>
  )
}