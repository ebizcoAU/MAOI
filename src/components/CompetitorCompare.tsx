// src/components/CompetitorCompare.tsx
// Market data sourced May 2025 — KiotViet, MISA CukCuk, MISA AMIS HRM public pricing
'use client'
import { useState } from 'react'

// ─── Scenario: 3Tỷ/năm restaurant, 8 nhân viên, 3 POS + 2 màn hình bếp ────────
// Competitor stack a typical restaurant needs to buy separately:
// 1. POS / F&B software (KiotViet or MISA CukCuk)
// 2. HR / payroll software (MISA AMIS HRM)
// 3. Tax filing software (separate or bundled)
// 4. eInvoice quota

const SCENARIO = {
  revenue: 3000,   // Tr/năm
  employees: 8,
  devices: 3,      // POS devices
  displays: 2,     // kitchen displays
  edgeServer: true,
}

// ─── Competitor pricing (sourced 2025) ─────────────────────────────────────────
const competitors = [
  {
    name: 'KiotViet',
    logo: '🟦',
    color: '#3b82f6',
    tagline: 'Phần mềm bán hàng phổ biến nhất VN',
    items: [
      { label: 'Gói Cao cấp (POS + kho + nhân viên)',  monthly: 490,  note: 'Từ 01/05/2025' },
      { label: '+2 thiết bị thêm (400K/năm/thiết bị)',  monthly: 67,   note: '≈ 33K/tháng/thiết bị' },
      { label: 'MISA AMIS HRM — 8 người (Starter)',     monthly: 280,  note: '35K/người/tháng' },
      { label: 'Hóa đơn điện tử (vượt quota)',          monthly: 50,   note: 'Ước tính' },
      { label: 'Phần mềm thuế TNCN (riêng)',           monthly: 40,   note: '~480K/năm' },
    ],
    missing: [
      'Không có chế độ offline',
      'Không tích hợp thuế HKD 2026',
      'Không có AI voice',
      'Không có menu QR kỹ thuật số',
      'Mất internet → ngừng bán hàng',
    ],
    offlineSupport: false,
  },
  {
    name: 'MISA CukCuk',
    logo: '🟧',
    color: '#f97316',
    tagline: 'Phần mềm F&B chuyên sâu của MISA',
    items: [
      { label: 'Gói Pro (F&B đầy đủ)',                  monthly: 399,  note: 'Ước tính gói trung' },
      { label: 'Phí khởi tạo 1.5Tr (trải 12 tháng)',   monthly: 125,  note: '1.500.000 ÷ 12' },
      { label: '+2 thiết bị / màn hình bếp',            monthly: 100,  note: 'Ước tính' },
      { label: 'MISA AMIS HRM — 8 người',               monthly: 280,  note: '35K/người/tháng' },
      { label: 'Kê khai thuế HKD (MISA AMIS riêng)',   monthly: 100,  note: 'Gói riêng' },
    ],
    missing: [
      'Không có chế độ offline hoàn toàn',
      'Không tích hợp giảm trừ gia cảnh 2026',
      'Không có AI voice',
      'Menu QR cần thêm tích hợp ngoài',
      'Mất internet → dữ liệu không đồng bộ',
    ],
    offlineSupport: false,
  },
  {
    name: 'Má ơi',
    logo: '🔴',
    color: '#E8381A',
    tagline: 'Tất cả trong một · Offline-first',
    items: [
      { label: 'Gói Kinh Doanh (2–3 Tỷ)',               monthly: 999,  note: 'Khoán hoặc lợi nhuận' },
      { label: '+2 thiết bị POS (100K × 2)',             monthly: 200,  note: '' },
      { label: '+2 màn hình bếp (100K × 2)',             monthly: 200,  note: '' },
      { label: 'Edge Server (offline hoàn toàn)',         monthly: 200,  note: 'Tùy chọn' },
      { label: 'Nhân sự 8 người (1 miễn phí, +7×40K)',  monthly: 280,  note: '40K/người từ người thứ 2' },
    ],
    missing: [],
    included: [
      '✓ Offline hoàn toàn — mưa to, mất mạng vẫn bán được',
      '✓ Thuế HKD 2026 tích hợp sẵn — khoán + giảm trừ gia cảnh',
      '✓ Giọng nói AI không giới hạn',
      '✓ Menu kỹ thuật số QR qua Nexus — khách tự gọi món, đơn hàng đồng bộ real-time',
      '✓ Tích hợp GrabFood API qua Nexus — đồng bộ đơn tự động',
      '✓ Hóa đơn điện tử bắt buộc 2026 — sẵn trong gói',
      '✓ Không phí khởi tạo · Không phí ẩn',
    ],
    offlineSupport: true,
  },
]

function fmt(n: number): string {
  return n.toLocaleString('vi-VN') + 'K'
}

// ─── Feature comparison matrix ──────────────────────────────────────────────────
const FEATURES = [
  { label: 'POS bán hàng',                    kiotviet: true,  cukcuk: true,  maoi: true  },
  { label: 'Quản lý kho / nguyên vật liệu',   kiotviet: true,  cukcuk: true,  maoi: true  },
  { label: 'Màn hình bếp (KDS)',               kiotviet: true,  cukcuk: true,  maoi: true  },
  { label: 'Hóa đơn điện tử 2026',            kiotviet: true,  cukcuk: true,  maoi: true  },
  { label: 'Nhân sự & chấm công',             kiotviet: 'riêng', cukcuk: 'riêng', maoi: true },
  { label: 'Kê khai thuế TNCN HKD',           kiotviet: 'riêng', cukcuk: 'riêng', maoi: true },
  { label: 'Giảm trừ gia cảnh 2026',          kiotviet: false, cukcuk: false, maoi: true  },
  { label: 'AI giọng nói ra lệnh',            kiotviet: false, cukcuk: false, maoi: true  },
  { label: 'Menu kỹ thuật số QR',             kiotviet: false, cukcuk: 'riêng', maoi: true },
  { label: 'Tích hợp GrabFood',               kiotviet: false, cukcuk: false, maoi: true },
  { label: '⚡ Offline hoàn toàn (không cần mạng)', kiotviet: false, cukcuk: false, maoi: true },
  { label: '🌧 Bán được khi mất internet',     kiotviet: false, cukcuk: false, maoi: true  },
]

function FeatureCell({ val }: { val: boolean | string }) {
  if (val === true)    return <span className="text-[#1DB954] font-bold text-[0.85rem]">✓</span>
  if (val === false)   return <span className="text-[#E8381A]/50 text-[0.85rem]">✗</span>
  return <span className="text-[#F5A623] text-[0.72rem] font-semibold">{val}</span>
}

export default function CompetitorCompare() {
  const [showMatrix, setShowMatrix] = useState(false)

  const totals = competitors.map(c => ({
    name: c.name,
    color: c.color,
    monthly: c.items.reduce((s, i) => s + i.monthly, 0),
    yearly:  c.items.reduce((s, i) => s + i.monthly, 0) * 12,
  }))

  return (
    <section className="py-20 px-5 md:px-14 bg-[#0D0D0D]">
      <div className="max-w-[1100px] mx-auto">

        {/* Header */}
        <div className="text-center max-w-[640px] mx-auto reveal mb-12">
          <p className="text-[0.81rem] font-bold tracking-[0.13em] uppercase text-[#E8381A] mb-3">
            So sánh thị trường
          </p>
          <h2 className="font-display font-black text-[clamp(1.6rem,3vw,2.6rem)] tracking-tight leading-tight mb-4">
            Chi phí thực tế khi mua<br />
            <span className="text-[#F5A623]">nhiều phần mềm riêng lẻ</span>{' '}vs{' '}
            <span className="text-[#E8381A]">Má ơi</span>
          </h2>
          <p className="text-[#aaa] font-light text-[0.9rem] leading-relaxed">
            Kịch bản: Nhà hàng <strong className="text-white">3 Tỷ/năm</strong> · 8 nhân viên ·
            3 máy POS + 2 màn hình bếp + Edge Server
          </p>
        </div>

        {/* ── Offline killer feature banner ── */}
        <div className="reveal mb-8 bg-gradient-to-r from-[#E8381A]/10 via-[#E8381A]/5 to-transparent
          border border-[#E8381A]/25 rounded-2xl p-5 flex flex-col md:flex-row items-start md:items-center gap-4">
          <div className="text-4xl flex-shrink-0">🌧</div>
          <div className="flex-1">
            <div className="font-black text-[1.05rem] text-white mb-1">
              Trời mưa to, mạng chập chờn — đối thủ ngưng hoạt động. Má ơi vẫn chạy.
            </div>
            <p className="text-[0.82rem] text-[#888] leading-relaxed">
              KiotViet và MISA CukCuk đều là <strong className="text-[#F5A623]">cloud-only</strong> —
              không có internet là không bán được hàng. Má ơi dùng kiến trúc
              <strong className="text-white"> offline-first</strong>: toàn bộ dữ liệu
              nằm trên thiết bị. Mất mạng? Vẫn nhận đơn, in hoá đơn, quản lý bàn bình thường.
              Khi mạng phục hồi, tự đồng bộ lên cloud.
            </p>
          </div>
          <div className="flex-shrink-0 text-center bg-[#E8381A]/10 border border-[#E8381A]/25 rounded-xl px-4 py-3">
            <div className="text-[0.65rem] font-black uppercase tracking-widest text-[#E8381A]/70 mb-1">Uptime thực tế</div>
            <div className="font-display font-black text-2xl text-white">100%</div>
            <div className="text-[0.65rem] text-[#666] mt-0.5">kể cả mất mạng</div>
          </div>
        </div>

        {/* ── Cost comparison cards ── */}
        <div className="grid md:grid-cols-3 gap-5 reveal mb-6">
          {competitors.map((c, ci) => {
            const total = totals[ci]
            const isMaOi = c.name === 'Má ơi'
            return (
              <div key={c.name}
                className={`rounded-2xl overflow-hidden border-2 transition-all
                  ${isMaOi ? 'border-[#E8381A]/60' : 'border-white/[0.08]'}`}>

                {/* Header */}
                <div className={`px-5 py-4 ${isMaOi ? 'bg-[#1a0a06]' : 'bg-[#111]'}`}>
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <span className="text-[1.1rem] mr-2">{c.logo}</span>
                      <span className="font-black text-white text-[0.95rem]">{c.name}</span>
                    </div>
                    {!c.offlineSupport && (
                      <span className="text-[0.63rem] px-2 py-0.5 rounded-full bg-[#E8381A]/10
                        border border-[#E8381A]/25 text-[#E8381A] font-bold">
                        ☁️ Cloud only
                      </span>
                    )}
                    {c.offlineSupport && (
                      <span className="text-[0.63rem] px-2 py-0.5 rounded-full bg-[#1DB954]/10
                        border border-[#1DB954]/25 text-[#1DB954] font-bold">
                        ⚡ Offline-first
                      </span>
                    )}
                  </div>
                  <div className="text-[0.68rem] text-[#555] mb-3">{c.tagline}</div>
                  <div className="flex items-end gap-2">
                    <div>
                      <div className="font-display font-black text-[2rem] leading-none"
                        style={{ color: isMaOi ? '#E8381A' : '#aaa' }}>
                        {fmt(total.monthly)}
                      </div>
                      <div className="text-[0.72rem] text-[#555] mt-0.5">/tháng · tất cả gộp lại</div>
                    </div>
                    <div className="ml-auto bg-white/[0.04] border border-white/[0.06] rounded-lg px-3 py-1.5 text-right">
                      <div className="text-[0.6rem] text-[#444] uppercase tracking-wide">/ năm</div>
                      <div className="font-bold text-[0.88rem]" style={{ color: isMaOi ? '#E8381A' : '#777' }}>
                        ~{(total.yearly / 1000).toFixed(1)} Tr
                      </div>
                    </div>
                  </div>
                </div>

                {/* Line items */}
                <div className="bg-[#1C1C1C] p-4 space-y-2">
                  <div className="text-[0.62rem] font-black text-[#444] uppercase tracking-widest mb-3">
                    {isMaOi ? 'Tất cả trong 1 gói' : 'Phải mua riêng lẻ'}
                  </div>
                  {c.items.map(item => (
                    <div key={item.label} className="flex items-start justify-between gap-2 text-[0.73rem]">
                      <span className="text-[#666] leading-snug flex-1">{item.label}
                        {item.note && <span className="text-[#444] ml-1 text-[0.63rem]">({item.note})</span>}
                      </span>
                      <span className="font-bold flex-shrink-0" style={{ color: c.color }}>{fmt(item.monthly)}</span>
                    </div>
                  ))}
                  <div className="pt-2.5 mt-1 border-t border-white/[0.05] flex justify-between text-[0.78rem] font-bold">
                    <span className="text-[#aaa]">Tổng / tháng</span>
                    <span style={{ color: c.color }}>{fmt(total.monthly)}</span>
                  </div>

                  {/* Missing features / included features */}
                  <div className="pt-2 mt-1 border-t border-white/[0.04] space-y-1.5">
                    {!isMaOi && c.missing.map(m => (
                      <div key={m} className="text-[0.68rem] text-[#E8381A]/60 flex items-start gap-1.5">
                        <span className="flex-shrink-0 mt-0.5">✗</span>{m}
                      </div>
                    ))}
                    {isMaOi && c.included && c.included.map(f => (
                      <div key={f} className="text-[0.68rem] text-[#1DB954]/80 flex items-start gap-1.5">
                        <span className="flex-shrink-0">{f.slice(0,1)}</span>
                        <span>{f.slice(2)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* ── Summary savings bar ── */}
        <div className="reveal mb-8 grid md:grid-cols-2 gap-4">
          {[
            { vs: 'KiotViet stack', their: totals[0].monthly, color: '#3b82f6' },
            { vs: 'MISA CukCuk stack', their: totals[1].monthly, color: '#f97316' },
          ].map(row => {
            const saving = row.their - totals[2].monthly
            const pct = Math.round((saving / row.their) * 100)
            return (
              <div key={row.vs} className="bg-[#1C1C1C] border border-white/[0.07] rounded-xl p-4">
                <div className="text-[0.7rem] text-[#555] mb-2">Má ơi vs {row.vs}</div>
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-2 flex-1 bg-white/[0.05] rounded-full overflow-hidden flex">
                    <div className="h-full rounded-full" style={{ width: `${100-pct}%`, backgroundColor: '#E8381A' }} />
                    <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: row.color, opacity: 0.3 }} />
                  </div>
                </div>
                <div className="flex justify-between text-[0.73rem]">
                  <span className="text-[#666]">{row.vs}: <strong style={{ color: row.color }}>{fmt(row.their)}/th</strong></span>
                  <span className="text-[#1DB954] font-bold">Tiết kiệm {fmt(saving)}/th ({pct}%)</span>
                </div>
              </div>
            )
          })}
        </div>

        {/* ── Feature matrix toggle ── */}
        <div className="reveal">
          <button onClick={() => setShowMatrix(v => !v)}
            className="w-full flex items-center justify-between px-5 py-3.5 rounded-xl
              bg-white/[0.03] border border-white/[0.07] hover:bg-white/[0.05] transition-all">
            <span className="text-[0.82rem] font-bold text-[#aaa]">
              📊 So sánh tính năng chi tiết (bảng đầy đủ)
            </span>
            <span className="text-[#555] text-[0.8rem]">{showMatrix ? '▲ Thu gọn' : '▼ Mở rộng'}</span>
          </button>

          {showMatrix && (
            <div className="mt-3 rounded-xl overflow-hidden border border-white/[0.07]">
              {/* Table header */}
              <div className="grid grid-cols-4 bg-[#111] border-b border-white/[0.06]">
                <div className="px-4 py-3 text-[0.7rem] font-black text-[#555] uppercase tracking-wide">Tính năng</div>
                {competitors.map(c => (
                  <div key={c.name} className="px-4 py-3 text-[0.7rem] font-black uppercase tracking-wide text-center"
                    style={{ color: c.color }}>
                    {c.name}
                  </div>
                ))}
              </div>
              {FEATURES.map((f, i) => (
                <div key={f.label}
                  className={`grid grid-cols-4 border-b border-white/[0.04] last:border-0
                    ${f.label.includes('⚡') || f.label.includes('🌧')
                      ? 'bg-[#E8381A]/[0.04]' : i % 2 === 0 ? 'bg-[#1C1C1C]' : 'bg-[#191919]'}`}>
                  <div className="px-4 py-2.5 text-[0.75rem] text-[#888]">{f.label}</div>
                  <div className="px-4 py-2.5 text-center"><FeatureCell val={f.kiotviet} /></div>
                  <div className="px-4 py-2.5 text-center"><FeatureCell val={f.cukcuk} /></div>
                  <div className="px-4 py-2.5 text-center"><FeatureCell val={f.maoi} /></div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Source note */}
        <div className="mt-5 reveal flex flex-wrap gap-x-4 gap-y-1 text-[0.67rem] text-[#444]">
          <span>📊 KiotViet: gói Cao cấp 490K/th (hiệu lực 01/05/2025)</span>
          <span>📊 MISA CukCuk: từ 199K/th + phí khởi tạo 1.5Tr</span>
          <span>📊 MISA AMIS HRM: Starter 35K/người/th (30 người tối thiểu)</span>
          <span>⚠️ Giá đối thủ có thể thay đổi · Tham khảo tại website chính thức</span>
        </div>
      </div>
    </section>
  )
}