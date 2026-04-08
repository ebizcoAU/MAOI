// src/app/m/page.tsx
// ─────────────────────────────────────────────────────────────────────────────
// Mobile-first landing page for HKD users.
// 5 sections, ~90 seconds reading time.
// Order: WHY (pain) → HOW (simple) → PROOF → PRICE → DOWNLOAD
//
// Deliberately excludes: TaxCalculator, IndustryTabs, DeviceEcosystem,
// KitchenDisplay, EInvoice, MultiBusiness, QuickReceipts, Payroll, OfflineFirst.
// Those belong on desktop for high-intent / ERP buyers.
// ─────────────────────────────────────────────────────────────────────────────
'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

// ─── Voice demo rotation ──────────────────────────────────────────────────────
const DEMOS = [
  { cmd: '"Má ơi, bán 3 ly cà phê 25K tiền mặt"',   result: 'Lưu ngay · Doanh thu +75K hôm nay' },
  { cmd: '"Má ơi, mua 5kg gạo 80K dầu 45K TM"',     result: 'Chi phí ghi → PP2 tự tính' },
  { cmd: '"Má ơi, hôm nay bán được bao nhiêu?"',     result: 'Doanh thu: 2.4M · Lãi ròng: 1.1M' },
  { cmd: '"Má ơi, tiền thuê 8 triệu tháng này"',     result: 'Chi phí ghi · Khấu trừ thuế ✓' },
]

export default function MobileLanding() {
  const [idx,     setIdx]     = useState(0)
  const [visible, setVisible] = useState(true)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  useEffect(() => {
    const t = setInterval(() => {
      setVisible(false)
      setTimeout(() => { setIdx(i => (i + 1) % DEMOS.length); setVisible(true) }, 280)
    }, 3800)
    return () => clearInterval(t)
  }, [])

  const demo = DEMOS[idx]

  return (
    <div className="min-h-screen bg-[#fafaf9]" style={{ fontFamily: '-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif' }}>

      {/* ── Sticky nav ── */}
      <nav className="sticky top-0 z-50 bg-white border-b border-[#e8e2d9] px-4 py-3 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-7 h-7 bg-[#0F7B6C] rounded-lg flex items-center justify-center text-white text-[11px] font-black">MA</div>
          <span className="font-black text-[17px] text-[#0F7B6C]">MAOI</span>
        </Link>
        <Link href="#download"
          className="bg-[#0F7B6C] text-white text-[13px] font-bold px-4 py-2 rounded-full">
          Tải miễn phí
        </Link>
      </nav>

      {/* ════════════════════════════════════════════════════════════════
          SECTION 1 — HERO: Outcome first
      ════════════════════════════════════════════════════════════════ */}
      <section className="bg-white px-5 pt-8 pb-7">

        {/* Eyebrow */}
        <div className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-widest uppercase
                        text-[#0F7B6C] border border-[#c5e8e3] px-3 py-1.5 rounded-full bg-[#e8f5f3] mb-5">
          <span className="w-1.5 h-1.5 bg-[#0F7B6C] rounded-full" />
          App Store & Google Play · Miễn phí
        </div>

        {/* Headline — outcome, not feature */}
        <h1 className="text-[2rem] font-black leading-[1.15] tracking-tight text-[#1a1a1a] mb-3">
          Biết ngay hôm nay{' '}
          <span className="text-[#0F7B6C] italic font-normal" style={{ fontFamily: 'Georgia,serif' }}>lãi bao nhiêu</span>
          <span className="block">— không cần kế toán.</span>
        </h1>

        <p className="text-[1rem] text-[#57534e] leading-relaxed mb-6">
          Chỉ cần nói bằng giọng. Má ơi ghi sổ, tính thuế, báo lãi lỗ — tự động.
          Không cần gõ, không cần học, không cần mua thiết bị mới.
        </p>

        {/* 3 outcome numbers */}
        <div className="grid grid-cols-3 gap-2.5 mb-6">
          {[
            { n: '0đ',   l: 'Thiết bị thêm',      c: '#0F7B6C' },
            { n: 'Free', l: 'DT < 500Tr/năm',     c: '#d97706' },
            { n: '30s',  l: 'Biết doanh thu',      c: '#0F7B6C' },
          ].map(s => (
            <div key={s.l} className="bg-[#f5f0e8] rounded-2xl p-3 text-center">
              <div className="text-[1.5rem] font-black leading-none mb-1" style={{ color: s.c }}>{s.n}</div>
              <div className="text-[10px] text-[#a8a29e] leading-tight">{s.l}</div>
            </div>
          ))}
        </div>

        {/* Primary CTA */}
        <Link href="#download"
          className="flex items-center justify-center gap-2 bg-[#0F7B6C] text-white font-bold
                     text-[1rem] py-4 rounded-2xl shadow-[0_8px_20px_rgba(15,123,108,0.3)] mb-3">
          📲 Tải ngay — hoàn toàn miễn phí
        </Link>
        <p className="text-center text-[11px] text-[#a8a29e]">
          Không cần thẻ ngân hàng · iOS & Android · Bỏ bất cứ lúc nào
        </p>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          SECTION 2 — PAIN → ANSWER
      ════════════════════════════════════════════════════════════════ */}
      <section className="px-5 py-7">
        <div className="text-[10px] font-black tracking-[0.15em] uppercase text-[#E8381A] mb-2">
          Bạn đang gặp điều này?
        </div>
        <h2 className="text-[1.5rem] font-black leading-tight text-[#1a1a1a] mb-5">
          Bốn nỗi lo — bốn câu trả lời
        </h2>

        <div className="space-y-3">
          {[
            {
              pain:   '"Cuối tháng không biết nộp thuế bao nhiêu."',
              answer: 'Tự tính theo NĐ 68/2026 — chọn phương án nộp ít hơn.',
              icon: '😰', bg: '#fef2f2', bd: '#fecaca', ac: '#E8381A',
            },
            {
              pain:   '"Ghi sổ tay mỗi tối mất cả tiếng, hay nhầm."',
              answer: 'Nói 5 giây — ghi sổ, cập nhật kho, tính lãi. Xong.',
              icon: '📝', bg: '#fffbeb', bd: '#fde68a', ac: '#d97706',
            },
            {
              pain:   '"Trả kế toán 500K–2Tr/tháng mà vẫn sợ sai."',
              answer: 'Má ơi thay hoàn toàn — chỉ 100K/tháng sau năm đầu miễn phí.',
              icon: '💸', bg: '#f0fdf9', bd: '#c5e8e3', ac: '#0F7B6C',
            },
            {
              pain:   '"Không biết hôm nay thực sự lãi hay lỗ bao nhiêu."',
              answer: 'Lãi ròng hiện ngay cuối ngày — không cần tính tay.',
              icon: '📊', bg: '#eff6ff', bd: '#bfdbfe', ac: '#2563eb',
            },
          ].map(item => (
            <div key={item.pain}
              className="bg-white rounded-2xl border p-4"
              style={{ borderColor: item.bd }}>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                  style={{ background: item.bg }}>
                  {item.icon}
                </div>
                <div>
                  <p className="text-[0.875rem] text-[#57534e] italic leading-snug mb-2">{item.pain}</p>
                  <p className="text-[0.875rem] font-semibold leading-snug flex items-start gap-1.5" style={{ color: item.ac }}>
                    <span className="font-black flex-shrink-0">→</span>{item.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          SECTION 3 — HOW IT WORKS (3 steps + live voice demo)
      ════════════════════════════════════════════════════════════════ */}
      <section className="bg-white px-5 py-7">
        <div className="text-[10px] font-black tracking-[0.15em] uppercase text-[#0F7B6C] mb-2">
          Cách dùng
        </div>
        <h2 className="text-[1.5rem] font-black leading-tight text-[#1a1a1a] mb-6">
          Chỉ 3 bước — không cần học gì
        </h2>

        {/* Steps */}
        <div className="space-y-4 mb-6">
          {[
            { n: '1', title: 'Nói vào điện thoại', desc: 'Gọi "Má ơi" rồi đọc giao dịch. Không cần gõ gì hết.' },
            { n: '2', title: 'Má ơi ghi sổ tự động', desc: 'Sổ sách, kho hàng, thuế — cập nhật ngay lập tức.' },
            { n: '3', title: 'Xem kết quả cuối ngày', desc: 'Doanh thu, chi phí, lãi ròng — rõ ràng trong 30 giây.' },
          ].map(step => (
            <div key={step.n} className="flex items-start gap-4">
              <div className="w-9 h-9 rounded-full bg-[#0F7B6C] text-white font-black text-[15px]
                              flex items-center justify-center flex-shrink-0 mt-0.5">
                {step.n}
              </div>
              <div>
                <div className="font-bold text-[0.9375rem] text-[#1a1a1a] mb-0.5">{step.title}</div>
                <div className="text-[0.875rem] text-[#6b7280]">{step.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Live voice demo card */}
        <div className="bg-[#fafaf9] border border-[#e8e2d9] rounded-2xl overflow-hidden">
          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3 border-b border-[#e8e2d9]">
            <div className="w-8 h-8 bg-[#0F7B6C] rounded-full flex items-center justify-center text-base">🎤</div>
            <div>
              <div className="text-[13px] font-semibold text-[#1c1917]">Trợ lý Má ơi</div>
              <div className="text-[11px] text-[#0F7B6C] font-medium flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-[#0F7B6C] rounded-full" />Đang nghe...
              </div>
            </div>
          </div>

          <div className="px-4 py-3">
            {/* User bubble */}
            <div className={`bg-[#1c1917] text-white rounded-[16px_16px_4px_16px] px-3.5 py-2.5
                            text-[12px] font-medium w-fit ml-auto mb-3 transition-all duration-250
                            ${visible ? 'opacity-100' : 'opacity-0'}`}>
              {demo.cmd}
            </div>
            {/* Response */}
            <div className="bg-[#f0fdf9] border border-[#c5e8e3] rounded-[16px_16px_16px_4px] px-3.5 py-3">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="bg-[#0F7B6C] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">✅ Đã ghi</span>
                <span className="text-[12px] text-[#0a5c51] font-medium">{demo.result}</span>
              </div>
              <div className="flex gap-1.5 flex-wrap">
                {['📋 Sổ sách', '🧾 Thuế', '📦 Kho'].map(t => (
                  <span key={t} className="text-[10px] font-semibold text-[#0F7B6C] bg-white border border-[#c5e8e3] px-2 py-0.5 rounded-full">{t}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Demo indicator dots */}
          <div className="flex justify-center gap-1.5 pb-3">
            {DEMOS.map((_, i) => (
              <div key={i} className={`w-1.5 h-1.5 rounded-full transition-colors ${i === idx ? 'bg-[#0F7B6C]' : 'bg-[#e8e2d9]'}`} />
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          SECTION 4 — SOCIAL PROOF (2 most relatable testimonials)
      ════════════════════════════════════════════════════════════════ */}
      <section className="px-5 py-7">
        <div className="text-[10px] font-black tracking-[0.15em] uppercase text-[#0F7B6C] mb-2">
          Tiểu thương nói gì
        </div>
        <h2 className="text-[1.5rem] font-black leading-tight text-[#1a1a1a] mb-5">
          Người thật, chợ thật
        </h2>

        <div className="space-y-3">
          {[
            {
              text:    'Tui bán thịt chợ 20 năm nay. Từ hồi dùng Má ơi, chỉ cần nói là xong. Con tui cài cho một buổi là chạy được luôn.',
              name:    'Chị Mỹ Linh',
              role:    'Sạp thịt — Chợ Bến Thành, TP.HCM',
              initials:'ML', color: '#0F7B6C',
            },
            {
              text:    'Tạp hoá cả ngàn mặt hàng. Cuối tháng xuất báo cáo thuế luôn — không cần kế toán, tiết kiệm 1.5 triệu mỗi tháng.',
              name:    'Cô Thanh Nga',
              role:    'Tạp hóa — Đà Nẵng',
              initials:'TN', color: '#7c3aed',
            },
          ].map(t => (
            <div key={t.name} className="bg-white border border-[#e8e2d9] rounded-2xl p-5">
              <div className="text-[#F59E0B] text-[12px] tracking-[2px] mb-2.5">★★★★★</div>
              <p className="text-[0.9375rem] text-[#374151] italic font-light leading-relaxed mb-4">
                "{t.text}"
              </p>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-bold text-white flex-shrink-0"
                  style={{ background: t.color }}>
                  {t.initials}
                </div>
                <div>
                  <div className="text-[13px] font-bold text-[#1a1a1a]">{t.name}</div>
                  <div className="text-[11px] text-[#9ca3af]">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          SECTION 5 — PRICING (simple, 2 cards)
      ════════════════════════════════════════════════════════════════ */}
      <section className="bg-white px-5 py-7">
        <div className="text-[10px] font-black tracking-[0.15em] uppercase text-[#0F7B6C] mb-2">
          Bảng giá
        </div>
        <h2 className="text-[1.5rem] font-black leading-tight text-[#1a1a1a] mb-5">
          Đơn giản — không có phí ẩn
        </h2>

        <div className="space-y-3 mb-6">
          {/* Free */}
          <div className="border border-[#e8e2d9] rounded-2xl p-5">
            <div className="flex justify-between items-start mb-3">
              <div>
                <div className="text-[11px] font-black tracking-[0.12em] uppercase text-[#9ca3af] mb-1">Miễn Phí</div>
                <div className="text-[2rem] font-black text-[#1a1a1a] leading-none">0đ
                  <span className="text-[13px] font-normal text-[#9ca3af]">/tháng</span>
                </div>
              </div>
              <div className="bg-[#f0fdf9] border border-[#c5e8e3] text-[#0F7B6C] text-[11px] font-bold px-2.5 py-1 rounded-full">
                DT &lt; 500Tr
              </div>
            </div>
            <p className="text-[12px] text-[#9ca3af] mb-3 italic">Miễn phí hoàn toàn 1 năm đầu. Sau đó 100K/tháng — giá 4 ổ bánh mì.</p>
            <div className="space-y-2">
              {['Giọng nói AI không giới hạn', 'Sổ sách & báo cáo tự động', 'Kê khai thuế tháng / quý', 'Offline 100% — không cần mạng'].map(f => (
                <div key={f} className="flex items-center gap-2 text-[13px] text-[#57534e]">
                  <span className="text-[#0F7B6C] font-black">✓</span>{f}
                </div>
              ))}
            </div>
          </div>

          {/* Business — featured */}
          <div className="border-2 border-[#0F7B6C] rounded-2xl p-5 relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#0F7B6C] text-white text-[10px] font-black px-3 py-1 rounded-full tracking-widest uppercase whitespace-nowrap">
              Phổ biến nhất
            </div>
            <div className="flex justify-between items-start mb-3">
              <div>
                <div className="text-[11px] font-black tracking-[0.12em] uppercase text-[#0F7B6C] mb-1">Kinh Doanh</div>
                <div className="text-[2rem] font-black text-[#d97706] leading-none">199K
                  <span className="text-[13px] font-normal text-[#9ca3af]">/tháng</span>
                </div>
              </div>
              <div className="bg-[#fffbeb] border border-[#fde68a] text-[#d97706] text-[11px] font-bold px-2.5 py-1 rounded-full">
                3 tháng thử
              </div>
            </div>
            <p className="text-[12px] text-[#9ca3af] mb-3 italic">HKD doanh thu 500Tr–3 tỷ. Hóa đơn điện tử + kê khai chuyên nghiệp.</p>
            <div className="space-y-2 mb-4">
              {['Tất cả gói Miễn phí', 'Hóa đơn điện tử (bắt buộc từ 1/7/2026)', 'So sánh PP1 vs PP2 — chọn thuế thấp hơn', 'Quản lý nhân sự & lương BHXH', 'Hỗ trợ ưu tiên'].map(f => (
                <div key={f} className="flex items-center gap-2 text-[13px] text-[#57534e]">
                  <span className="text-[#0F7B6C] font-black">✓</span>{f}
                </div>
              ))}
            </div>
            <Link href="#download"
              className="flex items-center justify-center gap-2 bg-[#0F7B6C] text-white font-bold
                         text-[14px] py-3.5 rounded-xl">
              Dùng thử 3 tháng miễn phí →
            </Link>
          </div>
        </div>

        {/* FAQ — 3 most common questions */}
        <div className="space-y-2">
          <div className="text-[11px] font-black tracking-[0.12em] uppercase text-[#9ca3af] mb-3">Câu hỏi thường gặp</div>
          {[
            { q: 'Tôi không biết gì về kế toán có dùng được không?', a: 'Được. Má ơi thiết kế cho người chưa bao giờ dùng phần mềm. Chỉ cần nói bằng giọng là ứng dụng tự làm hết.' },
            { q: 'Mất mạng thì sao?', a: 'Má ơi hoạt động 100% khi không có internet. Dữ liệu lưu thẳng trên điện thoại, tự đồng bộ khi có mạng trở lại.' },
            { q: 'Điện thoại cũ có dùng được không?', a: 'Được. Không cần mua thiết bị mới. Chỉ cần điện thoại chạy iOS 14+ hoặc Android 10+.' },
          ].map((item, i) => (
            <div key={i} className="border border-[#e8e2d9] rounded-xl overflow-hidden">
              <button
                className="w-full flex justify-between items-center px-4 py-3.5 text-left bg-white"
                onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                <span className="text-[13px] font-semibold text-[#1a1a1a] pr-3">{item.q}</span>
                <span className="text-[#a8a29e] flex-shrink-0 text-[18px] leading-none">{openFaq === i ? '−' : '+'}</span>
              </button>
              {openFaq === i && (
                <div className="px-4 pb-4 pt-1 text-[13px] text-[#6b7280] leading-relaxed bg-white border-t border-[#f5f0e8]">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          SECTION 6 — DOWNLOAD CTA
      ════════════════════════════════════════════════════════════════ */}
      <section id="download" className="bg-[#0F7B6C] px-5 py-10 text-center">
        <h2 className="text-[1.7rem] font-black text-white leading-tight mb-3">
          Thử ngay hôm nay<br />
          <span className="font-normal italic" style={{ fontFamily: 'Georgia,serif' }}>— miễn phí</span>
        </h2>
        <p className="text-white/70 text-[0.875rem] leading-relaxed mb-7">
          Không cần thẻ ngân hàng. Không cần phần cứng mới.<br />Bỏ bất cứ lúc nào.
        </p>

        <div className="space-y-3 mb-6">
          <Link href="#"
            className="flex items-center justify-center gap-2.5 bg-white text-[#0F7B6C] font-bold
                       text-[1rem] py-4 rounded-2xl">
            🍎 Tải về App Store
          </Link>
          <Link href="#"
            className="flex items-center justify-center gap-2.5 bg-white/15 text-white font-bold
                       text-[1rem] py-4 rounded-2xl border border-white/30">
            🤖 Tải về Google Play
          </Link>
        </div>

        <div className="flex justify-center gap-3 flex-wrap">
          {['Miễn phí 1 năm', 'Offline 100%', 'iOS & Android', 'Không cần học'].map(t => (
            <span key={t} className="text-[11px] font-semibold text-white/60 bg-white/10 px-3 py-1 rounded-full">
              {t}
            </span>
          ))}
        </div>
      </section>

      {/* ── Slim footer ── */}
      <footer className="bg-[#0a5c51] px-5 py-5 text-center">
        <p className="text-[11px] text-white/40">
          © 2026 MAOI · <Link href="/" onClick={() => sessionStorage.setItem('prefer-desktop', '1')} className="underline underline-offset-2 hover:text-white/70">Xem trang đầy đủ →</Link>
        </p>
      </footer>

    </div>
  )
}