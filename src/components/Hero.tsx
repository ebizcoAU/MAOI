// src/components/Hero.tsx
// ─────────────────────────────────────────────────────────────────────────────
// ONE component — responsive via Tailwind breakpoints (AU architecture).
//
// Mobile  (< md):  stacked, dark full-bleed, portrait hero image, large CTA
// Desktop (≥ md):  left copy + right demo card, stats bar anchored bottom
//
// AU patterns used:
//   • hidden md:block / block md:hidden  — separate mobile/desktop images
//   • grid md:grid-cols-2               — stacks on mobile, side-by-side desktop
//   • Demo card: hidden md:flex         — not shown on mobile (too dense)
//   • Stats bar: grid-cols-2 md:grid-cols-4
// ─────────────────────────────────────────────────────────────────────────────
'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'

const demos = [
  '"Má ơi, bán 3 ly cà phê 25K tiền mặt"',
  '"Má ơi, mua 5kg gạo 80K, 2L dầu ăn 45K"',
  '"Má ơi, bán 5 tô phở bò 75K chuyển khoản"',
  '"Má ơi, hôm nay bán được bao nhiêu rồi?"',
  '"Má ơi, tiền thuê tháng này 8 triệu đã trả"',
]

const stats = [
  { num: '0đ',   label: 'Thiết bị thêm' },
  { num: 'Free', label: 'DT < 500Tr/năm' },
  { num: '30s',  label: 'Biết doanh thu ngay' },
  { num: '100%', label: 'Offline' },
]

export default function Hero() {
  const [idx,     setIdx]     = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const t = setInterval(() => {
      setVisible(false)
      setTimeout(() => { setIdx(i => (i + 1) % demos.length); setVisible(true) }, 280)
    }, 3800)
    return () => clearInterval(t)
  }, [])

  return (
    <section id="home"
      className="relative min-h-screen flex items-center
                 px-page pt-[72px] pb-32 md:pb-40 overflow-hidden bg-[#0a1628]">

      {/* ── Background images — AU pattern: separate mobile / desktop ── */}
      <div className="absolute inset-0 z-0">
        {/* Desktop — wide, subject at right, text space on left */}
        <img src="/images/hero-bg.jpg" alt="Tiểu thương Việt Nam"
          className="absolute inset-0 w-full h-full object-cover opacity-35 hidden md:block"
          style={{ objectPosition: '65% center' }} />
        {/* Mobile — portrait crop, centred subject */}
        <img src="/images/hero-bg-mobile.jpg" alt="Tiểu thương tại chợ"
          className="absolute inset-0 w-full h-full object-cover opacity-45 block md:hidden"
          style={{ objectPosition: 'center 25%' }} />
        {/* Desktop: left-side gradient so text is readable */}
        <div className="absolute inset-y-0 left-0 hidden md:block"
          style={{ width: '55%', background: 'linear-gradient(to right, rgba(10,22,40,0.97) 0%, rgba(10,22,40,0.55) 70%, transparent 100%)' }} />
        {/* Both: bottom fade into stats bar */}
        <div className="absolute inset-0"
          style={{ background: 'linear-gradient(to bottom, rgba(10,22,40,0.35) 0%, transparent 35%, rgba(10,22,40,0.97) 100%)' }} />
        {/* Mobile: top fade so navbar area stays readable */}
        <div className="absolute inset-0 md:hidden"
          style={{ height: '50%', background: 'linear-gradient(to bottom, rgba(10,22,40,0.80) 0%, transparent 100%)' }} />
        {/* Teal top accent */}
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#0F7B6C]" />
      </div>

      {/* ── Content ── */}
      <div className="relative z-10 w-full max-w-[1100px] mx-auto mt-12 md:mt-16">

        {/* Mobile: stacked | Desktop: 2-col grid */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">

          {/* Left — copy (shown on both) */}
          <div>
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-widest uppercase
                            text-[#0F7B6C] border border-[#0F7B6C]/40 px-3 py-1.5 rounded-full
                            bg-[#0F7B6C]/10 mb-5 animate-fade-up opacity-0">
              <span className="w-1.5 h-1.5 bg-[#0F7B6C] rounded-full animate-pulse-dot" />
              App Store & Google Play — Tải miễn phí
            </div>

            {/* Headline — mobile: 2.2rem | desktop: up to 3.8rem */}
            <h1 className="font-sans font-black text-[clamp(2rem,4vw,3.8rem)] leading-[1.1]
                           tracking-tight mb-4 text-white animate-fade-up-1 opacity-0">
              Biết ngay hôm nay{' '}
              <span className="text-[#0F7B6C]" style={{ fontStyle: 'italic', fontFamily: 'Georgia,serif', fontWeight: 400 }}>
                lãi bao nhiêu
              </span>
              <span className="block">— không cần kế toán.</span>
            </h1>

            <p className="text-white/75 text-[clamp(0.9rem,1.2vw,1.1rem)] leading-relaxed
                          max-w-lg mb-6 font-light animate-fade-up-2 opacity-0">
              Chỉ cần nói —{' '}
              <strong className="text-white font-semibold">Má ơi ghi sổ, tính thuế, báo lãi lỗ.</strong>{' '}
              Tự động. Không gõ, không học, không mua thiết bị mới.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 mb-5 animate-fade-up-3 opacity-0">
              <Link href="#download"
                className="inline-flex items-center gap-2 bg-[#0F7B6C] text-white font-bold
                           px-6 py-3.5 rounded-xl hover:-translate-y-0.5
                           hover:shadow-[0_12px_32px_rgba(15,123,108,0.45)] transition-all text-[0.95rem]">
                📲 Tải ứng dụng miễn phí
              </Link>
              <Link href="#how"
                className="inline-flex items-center gap-2 text-white font-semibold
                           px-6 py-3.5 rounded-xl border border-white/40
                           hover:border-white hover:bg-white/[0.08] transition-all text-[0.95rem]">
                Xem cách dùng →
              </Link>
            </div>

            {/* Trust lines — AU green-dot pattern */}
            <div className="flex flex-col gap-2 animate-fade-up-3 opacity-0">
              {[
                'Miễn phí hoàn toàn — DT dưới 500 triệu/năm',
                'Hoạt động 100% khi không có internet',
                'Dùng điện thoại cũ — không mua thêm gì',
              ].map(t => (
                <div key={t} className="flex items-center gap-2 text-[0.8rem] text-white/60 font-medium">
                  <span className="w-1.5 h-1.5 bg-[#0F7B6C] rounded-full flex-shrink-0" />
                  {t}
                </div>
              ))}
            </div>
          </div>

          {/* Right — demo card: HIDDEN on mobile, shown on desktop */}
          <div className="hidden md:block animate-fade-up-2 opacity-0">
            <div className="bg-white/[0.06] border border-white/[0.12] rounded-2xl overflow-hidden backdrop-blur-sm">
              {/* Card header */}
              <div className="flex items-center gap-3 px-5 py-4 border-b border-white/[0.08]">
                <div className="w-9 h-9 bg-[#0F7B6C] rounded-full flex items-center justify-center text-lg flex-shrink-0 animate-mic-pulse">
                  🎤
                </div>
                <div className="flex-1">
                  <div className="text-[14px] font-semibold text-white">Trợ lý Má ơi</div>
                  <div className="text-[12px] text-[#0F7B6C] font-medium flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-[#0F7B6C] rounded-full animate-pulse-dot" />
                    Đang nghe...
                  </div>
                </div>
                <div className="text-[0.7rem] text-white/35">tự lưu 5s</div>
              </div>

              {/* Voice bubble + response */}
              <div className="px-5 pt-4 pb-3">
                <div className={`bg-[#1a1a1a] text-white rounded-[16px_16px_4px_16px]
                                px-4 py-2.5 text-[0.8rem] font-medium w-fit ml-auto mb-4
                                transition-all duration-250 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'}`}>
                  {demos[idx]}
                </div>
                <div className="bg-[#0F7B6C]/15 border border-[#0F7B6C]/25 rounded-[16px_16px_16px_4px] px-4 py-3.5 space-y-2.5">
                  {[
                    ['✅ Đơn hàng', 'Tạo tức thì, tổng tiền tính ngay'],
                    ['📋 Sổ sách',  'Doanh thu hôm nay tự cập nhật'],
                    ['🧾 Thuế',     'Tự gộp vào kỳ kê khai cuối quý'],
                  ].map(([tag, desc]) => (
                    <div key={tag} className="flex items-center gap-2.5">
                      <span className="bg-[#0F7B6C] text-white text-[10px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap">
                        {tag}
                      </span>
                      <span className="text-[12px] text-white/70">{desc}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stat strip */}
              <div className="grid grid-cols-3 border-t border-white/[0.08]">
                {[{ v: '100%', l: 'Offline' }, { v: '5s', l: 'Tự lưu' }, { v: '0đ', l: 'Phần cứng' }].map(s => (
                  <div key={s.l} className="py-3 text-center border-r border-white/[0.08] last:border-r-0">
                    <div className="text-[12px] font-black text-[#0F7B6C]">{s.v}</div>
                    <div className="text-[10px] text-white/40">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Demo dots — desktop only */}
            <div className="flex justify-center gap-1.5 mt-3">
              {demos.map((_, i) => (
                <div key={i} className={`w-1.5 h-1.5 rounded-full transition-colors ${i === idx ? 'bg-[#0F7B6C]' : 'bg-white/20'}`} />
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* ── Stats bar — anchored bottom, AU signature ──
          Mobile: 2×2 grid | Desktop: 4-col row */}
      <div className="absolute bottom-0 left-0 right-0 z-10
                      border-t border-white/[0.10] bg-[#0a1628]/85 backdrop-blur-md">
        <div className="max-w-[1100px] mx-auto px-page
                        grid grid-cols-2 md:grid-cols-4 divide-x divide-white/[0.10]">
          {stats.map((s, i) => (
            <div key={s.label}
              className={`py-4 px-4 flex flex-col items-center justify-center text-center
                          ${i < 2 ? 'border-b border-white/[0.10] md:border-b-0' : ''}`}>
              <div className="font-sans font-black text-[clamp(1.1rem,1.6vw,1.8rem)]
                              leading-none mb-1 text-white tracking-tight">
                {s.num}
              </div>
              <div className="text-[0.68rem] text-white/50 leading-tight">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}