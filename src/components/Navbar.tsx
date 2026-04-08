// src/components/Navbar.tsx
'use client'
import Link from 'next/link'
import { useState } from 'react'

const links = [
  { href: '/#tinh-nang',     label: 'Tính năng' },
  { href: '/#industries',    label: 'Ngành nghề' },
  { href: '/#ngay-lam-viec', label: 'Một ngày' },
  { href: '/#tax',           label: 'Tính thuế' },
  { href: '/#pricing',       label: 'Bảng giá' },
  { href: '/erp',            label: 'ERP' },
  { href: '/blog',           label: 'Blog' },
]

const linksFull = [
  { href: '/#tinh-nang',     label: 'Tính năng' },
  { href: '/#industries',    label: 'Ngành nghề' },
  { href: '/#ngay-lam-viec', label: 'Một ngày làm việc' },
  { href: '/#tax',           label: 'Tính thuế' },
  { href: '/#pricing',       label: 'Bảng giá' },
  { href: '/erp',            label: 'ERP — Doanh nghiệp' },
  { href: '/blog',           label: 'Blog' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between
                      px-4 lg:px-8 xl:px-page py-3
                      bg-white/95 backdrop-blur-xl border-b border-[#e5e7eb]">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 flex-shrink-0" onClick={() => setOpen(false)}>
          <div className="w-8 h-8 bg-[#0F7B6C] rounded-lg flex items-center justify-center
                          text-white text-[13px] font-black tracking-tight">MA</div>
          <span className="text-[#0F7B6C] font-black text-[17px] tracking-tight">MAOI</span>
        </Link>

        {/* ── Desktop nav — lg+ (1024px+) ── */}
        {/* Gap tighter at lg, roomier at xl */}
        <ul className="hidden lg:flex gap-3 xl:gap-6 list-none items-center">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href}
                className={`text-[13px] xl:text-[14px] font-medium transition-colors whitespace-nowrap ${
                  l.href === '/erp'
                    ? 'text-[#F5A623] font-bold hover:text-[#d97706]'
                    : 'text-[#6b7280] hover:text-[#0F7B6C]'
                }`}>
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="#download"
              className="bg-[#0F7B6C] text-white text-[13px] xl:text-[14px] font-bold
                         px-3 xl:px-5 py-2 xl:py-2.5 rounded-full
                         hover:bg-[#0a5c51] transition-colors whitespace-nowrap">
              📲 Tải miễn phí
            </Link>
          </li>
        </ul>

        {/* ── Hamburger — below lg (phone + iPad) ── */}
        <button
          className="lg:hidden flex flex-col justify-center items-center w-9 h-9 gap-1.5"
          onClick={() => setOpen(!open)}
          aria-label="Mở menu">
          <span className={`block w-6 h-0.5 bg-[#1a1a1a] transition-all duration-200 origin-center ${open ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-[#1a1a1a] transition-all duration-200 ${open ? 'opacity-0 scale-x-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-[#1a1a1a] transition-all duration-200 origin-center ${open ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </nav>

      {/* ── Slide-out drawer — phone + iPad (below lg) ── */}
      <div className={`fixed inset-0 z-40 lg:hidden transition-opacity duration-200
                       ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
        <div className={`absolute top-0 right-0 bottom-0 w-72 bg-white border-l border-[#e5e7eb] shadow-2xl
                         flex flex-col pt-20 px-6 pb-8 transition-transform duration-200
                         ${open ? 'translate-x-0' : 'translate-x-full'}`}>
          <ul className="flex flex-col gap-1 flex-1">
            {linksFull.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setOpen(false)}
                  className="block text-[#374151] text-base font-medium py-3 px-3 rounded-xl
                             hover:bg-[#f3f4f6] hover:text-[#0F7B6C] transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="#download" onClick={() => setOpen(false)}
            className="block w-full text-center bg-[#0F7B6C] text-white font-bold
                       px-5 py-3.5 rounded-xl hover:bg-[#0a5c51] transition-colors">
            📲 Tải miễn phí
          </Link>
        </div>
      </div>
    </>
  )
}