// src/components/TaxCalculator.tsx
'use client'
import { useState } from 'react'
import { TaxCalcPhone } from './HomepageScreens'

// ─── 2026 Tax Constants ───────────────────────────────────────────────────────
// Giảm trừ gia cảnh: Nghị quyết 110/2025/UBTVQH15 → luật hoá vào Luật 109/2025/QH15 Điều 10
const PERSONAL_ANNUAL      = 186     // 15.5 Tr/th × 12
const DEP_ANNUAL_EACH      = 74.4    // 6.2  Tr/th × 12
// Bảo hiểm nhân thọ: Thông tư 111/2013/TT-BTC
const LIFE_INS_MAX_ANNUAL  = 12      // Tr/năm — hard cap
// Bảo hiểm bắt buộc NLĐ: BHXH 8% + BHYT 1.5% + BHTN 1%
const BH_RATE              = 0.105
// Ngưỡng miễn: Điều 3 + Điều 4 NĐ 68/2026/NĐ-CP
const TAX_EXEMPT_THRESHOLD = 500     // Tr/năm — miễn cả GTGT + TNCN

// ─── Phân nhóm HKD theo NĐ 68/2026 Điều 4 + 5 ───────────────────────────────
// Nhóm 1: ≤ 500 Tr  → miễn
// Nhóm 2: 500 Tr – 3 Tỷ → chọn 1 trong 2 phương pháp; ổn định 2 năm nếu chọn PP2
// Nhóm 3: 3 Tỷ – 50 Tỷ  → bắt buộc PP2 (lợi nhuận), khai quý + quyết toán năm
// Nhóm 4: > 50 Tỷ        → bắt buộc PP2, khai tháng + quyết toán năm
function hkdGroup(revenue: number): 1|2|3|4 {
  if (revenue <= 500)  return 1
  if (revenue <= 3000) return 2
  if (revenue <= 50000) return 3
  return 4
}

// ─── Biểu lũy tiến 5 bậc — Điều 22 Luật 109/2025/QH15 ──────────────────────
// Phương pháp thu nhập (PP2) dùng biểu NÀY — không có tỷ lệ cố định riêng cho HKD.
// Thuế TNCN = (DT − Chi phí KD − Giảm trừ cá nhân) × biểu 5 bậc
const PIT_ANNUAL = [
  { max: 120,      rate: 0.05, label: '≤ 120 Tr'       },
  { max: 360,      rate: 0.10, label: '120 – 360 Tr'   },
  { max: 720,      rate: 0.20, label: '360 – 720 Tr'   },
  { max: 1200,     rate: 0.30, label: '720 – 1.200 Tr' },
  { max: Infinity, rate: 0.35, label: '> 1.200 Tr'     },
]

function calcPIT(taxable: number): number {
  if (taxable <= 0) return 0
  let tax = 0, prev = 0
  for (const b of PIT_ANNUAL) {
    if (taxable <= prev) break
    const top = Math.min(taxable, b.max)
    tax += (top - prev) * b.rate
    prev = b.max
  }
  return tax
}

// ─── 24 HKD Business Types — Thông tư 18/2026/TT-BTC (thay thế TT40/2021) ───
// Tỷ lệ khoán TNCN và GTGT theo nhóm ngành TT18 (kế thừa TT40 Phụ lục I)
const BIZ = [
  { emoji:'🛍️', name:'Bán online (Shopee / TikTok / Lazada)',      vat:0.01, pit:0.005, margin:0.18 },
  { emoji:'💍', name:'Bán trang sức vàng / Đá quý / Mỹ nghệ',     vat:0.01, pit:0.005, margin:0.03,
    note:'GTGT 1% · TNCN 0.5% theo TT18. Vàng miếng: GTGT 0% nhưng TNCN 0.5% vẫn áp — HKD không được kinh doanh vàng miếng (cần phép NHNN).' },
  { emoji:'☕', name:'Café / Trà sữa / Nước giải khát',            vat:0.03, pit:0.015, margin:0.55 },
  { emoji:'🏠', name:'Cho thuê mặt bằng / Nhà trọ / Kho bãi',     vat:0.05, pit:0.05,  margin:0.75 },
  { emoji:'💻', name:'Dịch vụ IT / Thiết kế web / Lập trình',     vat:0.05, pit:0.02,  margin:0.75 },
  { emoji:'🏨', name:'Dịch vụ lưu trú / Nhà nghỉ / Homestay',     vat:0.05, pit:0.02,  margin:0.65 },
  { emoji:'📱', name:'Điện tử / Điện thoại / Điện lạnh',          vat:0.01, pit:0.005, margin:0.08 },
  { emoji:'🏭', name:'Gia công / Sản xuất nhỏ lẻ',                vat:0.03, pit:0.015, margin:0.35 },
  { emoji:'📚', name:'Gia sư / Dạy học / Đào tạo',                vat:0.05, pit:0.02,  margin:0.70 },
  { emoji:'👕', name:'Giặt là / Vệ sinh / Dọn dẹp',               vat:0.05, pit:0.02,  margin:0.55 },
  { emoji:'🌸', name:'Hoa tươi / Cây cảnh / Florist',             vat:0.01, pit:0.005, margin:0.30 },
  { emoji:'💇', name:'Làm đẹp / Tóc / Nail / Spa',                vat:0.05, pit:0.02,  margin:0.60 },
  { emoji:'👗', name:'May mặc / Thời trang / Giày dép',           vat:0.01, pit:0.005, margin:0.25 },
  { emoji:'🍜', name:'Nhà hàng / Ăn uống / Quán cơm',             vat:0.03, pit:0.015, margin:0.30 },
  { emoji:'💊', name:'Nhà thuốc / Dược phẩm / TPCN',              vat:0.01, pit:0.005, margin:0.22 },
  { emoji:'🌿', name:'Nông nghiệp / Trồng trọt / Chăn nuôi',      vat:0.00, pit:0.005, margin:0.25 },
  { emoji:'🥬', name:'Nông sản / Thực phẩm tươi sống / Hải sản',  vat:0.01, pit:0.005, margin:0.10 },
  { emoji:'🔧', name:'Sửa chữa điện máy / Điện lạnh / Cơ khí',   vat:0.05, pit:0.02,  margin:0.45 },
  { emoji:'🏍️', name:'Sửa chữa xe máy / Gara ô tô',              vat:0.03, pit:0.015, margin:0.40 },
  { emoji:'🛒', name:'Tạp hóa / Bán lẻ tiêu dùng / Siêu thị nhỏ',vat:0.01, pit:0.005, margin:0.12 },
  { emoji:'🐾', name:'Thú y / Cửa hàng thú cưng / Pet shop',      vat:0.05, pit:0.02,  margin:0.50 },
  { emoji:'🚚', name:'Vận tải / Giao hàng / Chuyển nhà',          vat:0.03, pit:0.015, margin:0.20 },
  { emoji:'🧱', name:'Vật liệu xây dựng / Nội thất / Sắt thép',   vat:0.01, pit:0.005, margin:0.10 },
  { emoji:'🏗️', name:'Xây dựng / Nhà thầu thi công',              vat:0.03, pit:0.015, margin:0.15 },
]

// ─── Sub-components ───────────────────────────────────────────────────────────
function Stepper({ icon, label, sub, value, min = 0, max = 10, color = '#F5A623', onChange }: {
  icon: string; label: string; sub?: string
  value: number; min?: number; max?: number; color?: string
  onChange: (n: number) => void
}) {
  return (
    <div className="flex items-center justify-between gap-2 py-2.5 border-b border-white/[0.05] last:border-0">
      <div className="flex-1 min-w-0">
        <div className="text-[0.875rem] text-[#ddd] leading-snug">{icon} {label}</div>
        {sub && <div className="text-[0.7rem] text-[#888] mt-0.5 leading-tight">{sub}</div>}
      </div>
      <div className="flex items-center gap-1.5 flex-shrink-0">
        <button onClick={() => onChange(Math.max(min, value - 1))}
          className="w-7 h-7 rounded-md bg-white/[0.05] border border-white/[0.08] text-[#999]
                     text-sm font-bold hover:bg-white/10 transition-colors flex items-center justify-center">−</button>
        <span className="w-6 text-center font-black text-[1rem]" style={{ color }}>{value}</span>
        <button onClick={() => onChange(Math.min(max, value + 1))}
          className="w-7 h-7 rounded-md bg-white/[0.05] border border-white/[0.08] text-[#999]
                     text-sm font-bold hover:bg-white/10 transition-colors flex items-center justify-center">+</button>
      </div>
    </div>
  )
}

function SliderRow({ label, value, min = 0, max, step = 1, color, note, onChange }: {
  label: string; value: number; min?: number; max: number; step?: number
  color: string; note?: string; onChange: (n: number) => void
}) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between items-center">
        <span className="text-[0.875rem] text-[#aaa]">{label}</span>
        <span className="text-[0.875rem] font-bold" style={{ color }}>{value} Tr</span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value}
        onChange={e => onChange(Number(e.target.value))}
        className="w-full h-1 rounded-full cursor-pointer" style={{ accentColor: color }} />
      {note && <div className="text-[0.8rem] text-[#777] leading-tight">{note}</div>}
    </div>
  )
}

function fmt(n: number, dec = 1): string {
  if (n >= 1000) return `${(n / 1000).toFixed(dec)} Tỷ`
  return `${n.toFixed(dec)} Tr`
}

// ─── Group badge ──────────────────────────────────────────────────────────────
function GroupBadge({ revenue }: { revenue: number }) {
  const g = hkdGroup(revenue)
  const cfg = [
    null,
    { label:'Nhóm 1: ≤ 500 Tr',       sub:'Miễn cả GTGT & TNCN',                      color:'#1DB954', bg:'bg-[#1DB954]/10', border:'border-[#1DB954]/25' },
    { label:'Nhóm 2: 500 Tr – 3 Tỷ',  sub:'Chọn phương pháp · Ổn định 2 năm nếu chọn PP lợi nhuận', color:'#F5A623', bg:'bg-[#F5A623]/10', border:'border-[#F5A623]/25' },
    { label:'Nhóm 3: 3 Tỷ – 50 Tỷ',  sub:'Bắt buộc PP lợi nhuận · Khai quý + quyết toán năm',     color:'#6496ff', bg:'bg-[#6496ff]/10', border:'border-[#6496ff]/25' },
    { label:'Nhóm 4: > 50 Tỷ',        sub:'Bắt buộc PP lợi nhuận · Khai tháng + quyết toán năm',   color:'#E8381A', bg:'bg-[#E8381A]/10', border:'border-[#E8381A]/25' },
  ]
  const c = cfg[g]!
  return (
    <span className={`text-[0.8rem] px-2 py-0.5 rounded-full ${c.bg} border ${c.border} font-bold`} style={{ color: c.color }}>
      {c.label} — {c.sub}
    </span>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function TaxCalculator() {
  const [revenue,       setRevenue]       = useState(800)
  const [bizIdx,        setBizIdx]        = useState(1)

  // Người phụ thuộc — 3 nhóm, Điều 10 K4 Luật 109
  const [depsUnder18,   setDepsUnder18]   = useState(1)
  const [depsStudent,   setDepsStudent]   = useState(1)
  const [depsOther,     setDepsOther]     = useState(1)

  // Khấu trừ cá nhân
  const [medical,       setMedical]       = useState(15)  // Điều 11 K2 — trần chờ NĐ
  const [charity,       setCharity]       = useState(5)
  const [lifeIns,       setLifeIns]       = useState(12)
  const [otherDed,      setOtherDed]      = useState(0)

  const biz   = BIZ[bizIdx]
  const group = hkdGroup(revenue)
  const isExempt    = group === 1
  const mustProfit  = group === 3 || group === 4

  // ── PP1: Khoán doanh thu (TT18/2026/TT-BTC, kế thừa tỷ lệ TT40) ─────────
  const revVATtax = isExempt ? 0 : revenue * biz.vat
  const revPITtax = isExempt ? 0 : revenue * biz.pit
  const revTotal  = revVATtax + revPITtax

  // ── PP2: Phương pháp thu nhập — NĐ 68/2026 Điều 5, K2 ───────────────────
  // Bước 1: Chi phí kinh doanh hợp lệ (Điều 6 NĐ 68)
  // margin = lợi nhuận gộp ước tính → chi phí KD = DT × (1 − margin)
  // NB: Tiền lương/thu nhập của CHỦ HỘ không được trừ (Điều 6, K2c NĐ 68)
  const profitAnnual  = revenue * biz.margin  // = DT − chi phí KD
  // Bước 2: BHXH/BHYT/BHTN của chủ hộ tự đóng — được trừ (Điều 6, K1b)
  const bhDeduction   = profitAnnual * BH_RATE
  // Bước 3: Giảm trừ cá nhân (Điều 10 Luật 109) — áp khi quyết toán TNCN
  const totalDeps     = depsUnder18 + depsStudent + depsOther
  const depDeduction  = totalDeps * DEP_ANNUAL_EACH
  const lifeInsCapped = Math.min(lifeIns, LIFE_INS_MAX_ANNUAL)
  const medicalCapped = Math.min(medical, profitAnnual)
  const eduDeduction  = 0   // ⏳ Điều 11 K4 Luật 109 — chờ Nghị định Chính phủ
  const totalPersonalDed = PERSONAL_ANNUAL + depDeduction + bhDeduction
                         + medicalCapped + eduDeduction + charity + lifeInsCapped + otherDed
  // Bước 4: Thu nhập tính thuế = lợi nhuận − giảm trừ gia cảnh
  // Điều 5, K2 NĐ 68: được trừ 500 Tr nếu kinh doanh nhiều ngành/địa điểm
  // (Máy tính không áp tự động vì không biết số địa điểm — hiển thị ghi chú)
  const taxableAnnual = isExempt ? 0 : Math.max(0, profitAnnual - totalPersonalDed)
  // Bước 5: Áp biểu 5 bậc (Điều 22 Luật 109)
  const profitPIT     = calcPIT(taxableAnnual)
  const effectiveRate = profitAnnual > 0 ? (profitPIT / profitAnnual) * 100 : 0
  const tncnSavings   = Math.max(0, revPITtax - profitPIT)

  const activeBracket = PIT_ANNUAL.findIndex((b, i) => {
    const prev = i === 0 ? 0 : PIT_ANNUAL[i-1].max
    return taxableAnnual > prev && taxableAnnual <= b.max
  })

  return (
    <div className="hidden md:block">
    <section id="tax" className="py-section-half px-page bg-[#111]">
      <div className="max-w-[1100px] mx-auto">

        {/* ── Header ── */}
        <div className="text-center max-w-[700px] mx-auto reveal mb-10">
          <p className="text-[0.875rem] font-bold tracking-[0.13em] uppercase text-[#1DB954] mb-3">
            Máy tính thuế HKD 2026 · NĐ 68/2026/NĐ-CP
          </p>
          <h2 className="font-sans font-black text-[clamp(1.8rem,3vw,2.6rem)] tracking-tight leading-tight mb-4">
            <span className="text-[#F5A623]">Doanh thu</span>{' '}
            <span className="text-white/40">vs</span>{' '}
            <span className="text-[#1DB954]">Lợi nhuận</span>
          </h2>
          <p className="text-white/65 font-light leading-relaxed text-[1rem]">
            Nghị định 68/2026/NĐ-CP (hiệu lực 5/3/2026) chia HKD thành{' '}
            <strong className="text-white/80">4 nhóm doanh thu</strong> với cách tính thuế khác nhau.
            Phương pháp lợi nhuận áp{' '}
            <strong className="text-white/80">biểu lũy tiến 5 bậc</strong>{' '}
            trên (doanh thu − chi phí − giảm trừ gia cảnh).
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2 text-[0.8rem]">
            <span className="px-3 py-1 rounded-full bg-[#F5A623]/10 border border-[#F5A623]/25 text-[#F5A623]">
              📊 PP1: Khoán — % cố định × DT
            </span>
            <span className="px-3 py-1 rounded-full bg-[#1DB954]/10 border border-[#1DB954]/25 text-[#1DB954]">
              📋 PP2: Lợi nhuận − Giảm trừ gia cảnh ✓
            </span>
          </div>
        </div>

        {/* ══ ROW 1 — INPUTS ══════════════════════════════════════════════ */}
        <div className="bg-[#1C1C1C] border border-white/[0.08] rounded-2xl p-6 mb-5 reveal">
          <div className="text-[0.8rem] font-black tracking-[0.16em] uppercase text-[#888] mb-5">
            📋 Thông tin kinh doanh & gia cảnh
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

            {/* ── Col 1: Revenue + Business type ── */}
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-end mb-2">
                  <span className="text-[0.875rem] font-bold text-[#F5F0E8]">💰 Doanh thu ước tính</span>
                  <span className="font-display font-black text-[1.5rem] leading-none text-[#E8381A]">
                    {fmt(revenue, revenue >= 1000 ? 2 : 0)}
                    <span className="text-[0.7rem] font-normal text-[#777] ml-1">/năm</span>
                  </span>
                </div>
                <input type="range" min={100} max={20000} step={100} value={revenue}
                  onChange={e => setRevenue(Number(e.target.value))}
                  className="w-full h-1.5 rounded-full cursor-pointer accent-[#E8381A]" />
                <div className="flex justify-between text-[0.8rem] text-[#777] mt-1">
                  <span>100 Tr</span><span>20 Tỷ</span>
                </div>
                <div className="mt-2">
                  <GroupBadge revenue={revenue} />
                </div>
                {/* 500M multi-location note for groups 2/3/4 */}
                {!isExempt && (
                  <div className="mt-2 bg-[#1DB954]/[0.04] border border-[#1DB954]/15 rounded-lg px-2.5 py-1.5
                    text-[0.8rem] text-[#888] leading-snug">
                    💡 Kinh doanh nhiều ngành/địa điểm? Được trừ 500 Tr trước khi tính thuế TNCN
                    theo phương án có lợi nhất (Điều 5, K2 NĐ 68). Tư vấn kế toán để áp dụng.
                  </div>
                )}
              </div>

              {/* Business type */}
              <div>
                <div className="text-[0.875rem] font-bold text-[#aaa] mb-2">🏪 Loại hình kinh doanh</div>
                <div className="space-y-0.5 max-h-[230px] overflow-y-auto pr-1">
                  {BIZ.map((b, i) => (
                    <button key={i} onClick={() => setBizIdx(i)}
                      className={`w-full text-left px-3 py-1.5 rounded-lg text-[0.875rem] border transition-all
                        ${bizIdx === i
                          ? 'bg-[#E8381A]/10 border-[#E8381A]/45 text-[#F5F0E8] font-semibold'
                          : 'border-transparent text-[#777] hover:text-[#bbb] hover:bg-white/[0.03]'}`}>
                      {b.emoji} {b.name}
                    </button>
                  ))}
                </div>
                {(biz as typeof BIZ[number] & { note?: string }).note && (
                  <div className="mt-2 bg-[#F5A623]/[0.05] border border-[#F5A623]/20 rounded-lg px-3 py-2
                    text-[0.8rem] text-[#999] leading-snug">
                    ⚠️ {(biz as typeof BIZ[number] & { note?: string }).note}
                  </div>
                )}
                <div className="mt-2.5 grid grid-cols-3 gap-1.5 text-[0.8rem]">
                  {[
                    { label:'Lợi nhuận ≈', val:`${(biz.margin*100).toFixed(0)}%`, color:'#F5A623' },
                    { label:'GTGT (khoán)', val:`${(biz.vat*100).toFixed(0)}%`,   color:'#aaa'    },
                    { label:'TNCN (khoán)', val:`${(biz.pit*100).toFixed(1)}%`,   color:'#aaa'    },
                  ].map(t => (
                    <div key={t.label} className="bg-[#161616] border border-white/[0.05] rounded-lg px-2 py-1.5 text-center">
                      <div className="text-[#888] mb-0.5">{t.label}</div>
                      <div className="font-bold" style={{ color: t.color }}>{t.val}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-1.5 text-[0.8rem] text-[#777] leading-snug">
                  ↑ Tỷ lệ khoán (PP1) theo TT18/2026/TT-BTC. PP2 dùng biểu 5 bậc lũy tiến.
                </div>
              </div>
            </div>

            {/* ── Col 2: Dependents ── */}
            <div>
              <div className="text-[0.875rem] font-bold text-[#aaa] mb-1">
                👨‍👩‍👧 Người phụ thuộc
                <span className="text-[#888] font-normal ml-1">— 6.2 Tr/người/tháng</span>
              </div>
              <div className="text-[0.8rem] text-[#777] mb-2">Điều 10, Khoản 4 — Luật 109/2025/QH15</div>
              <div className="bg-[#161616] border border-white/[0.05] rounded-xl p-3.5">
                <Stepper
                  icon="👶" label="Con dưới 18 tuổi"
                  sub="Điều 10, K4a — tự động đủ điều kiện NPT"
                  value={depsUnder18} max={8} color="#1DB954"
                  onChange={setDepsUnder18}
                />
                <Stepper
                  icon="🎓" label="Con thành niên học ĐH/CĐ/nghề"
                  sub='Điều 10, K4b — "con thành niên đang học đại học, cao đẳng, trung học chuyên nghiệp hoặc học nghề"'
                  value={depsStudent} max={6} color="#a78bfa"
                  onChange={setDepsStudent}
                />
                <Stepper
                  icon="👨‍👩‍👦" label="Vợ/chồng · Cha/mẹ · Người khác"
                  sub="Điều 10, K4c–e — không có thu nhập hoặc thu nhập thấp"
                  value={depsOther} max={10} color="#F5A623"
                  onChange={setDepsOther}
                />
                {totalDeps > 0 && (
                  <div className="pt-2.5 mt-0.5 border-t border-white/[0.05]">
                    <div className="flex justify-between text-[0.8rem]">
                      <span className="text-[#888]">{totalDeps} NPT × 74.4 Tr/năm</span>
                      <span className="font-bold text-[#F5A623]">−{depDeduction.toFixed(0)} Tr/năm</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Education — pending */}
              <div className="mt-3 bg-[#1C1C1C] border border-[#F5A623]/20 rounded-xl p-3.5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">🎓</span>
                  <div>
                    <div className="text-[0.875rem] font-bold text-[#ddd]">Giảm trừ học phí</div>
                    <div className="text-[0.8rem] text-[#888]">Điều 11, Khoản 2 — Luật 109/2025/QH15</div>
                  </div>
                  <span className="ml-auto text-[0.8rem] font-black px-2 py-0.5 rounded-full bg-[#F5A623]/10 border border-[#F5A623]/30 text-[#F5A623]">
                    ⏳ CHƯA CÓ MỨC
                  </span>
                </div>
                <div className="bg-[#F5A623]/[0.06] border border-[#F5A623]/15 rounded-lg px-3 py-2.5">
                  <div className="text-[0.7rem] font-bold text-[#F5A623] mb-1">⏳ Nghị định chưa ban hành</div>
                  <p className="text-[0.8rem] text-[#777] leading-snug">
                    Luật 109 Điều 11 K2 cho phép giảm trừ học phí & y tế.
                    Điều 11 K4 uỷ quyền Chính phủ quy định <em>mức cụ thể</em>.
                    Tính đến 3/2026, Nghị định này <strong className="text-[#F5A623]">chưa ban hành</strong>.
                    Máy tính tính học phí = 0 cho đến khi có văn bản chính thức.
                  </p>
                </div>
              </div>

              {/* Deduction summary */}
              <div className="mt-3 bg-[#161616] border border-white/[0.05] rounded-xl p-3.5 space-y-2">
                <div className="text-[0.8rem] font-bold text-[#777] uppercase tracking-widest mb-1">Tóm tắt giảm trừ</div>
                {[
                  { label:'👤 Bản thân (15.5 Tr/th)', val: PERSONAL_ANNUAL, color:'#E8381A' },
                  { label:`👨‍👩‍👧 ${totalDeps} người phụ thuộc`, val: depDeduction, color:'#F5A623' },
                  { label:'🏥 BHXH/BHYT/BHTN (10.5%)', val: bhDeduction, color:'#1DB954' },
                ].filter(d => d.val > 0).map(d => (
                  <div key={d.label} className="flex justify-between text-[0.8rem]">
                    <span className="text-[#777]">{d.label}</span>
                    <span className="font-bold" style={{ color: d.color }}>−{d.val.toFixed(0)} Tr</span>
                  </div>
                ))}
              </div>
            </div>

            {/* ── Col 3: Other deductions ── */}
            <div>
              <div className="text-[0.875rem] font-bold text-[#aaa] mb-1">
                📑 Khấu trừ khác
                <span className="text-[#888] font-normal ml-1">(Tr/năm)</span>
              </div>
              <div className="text-[0.8rem] text-[#777] mb-2">Điều 10–11 Luật 109 · Thông tư 111</div>
              <div className="bg-[#161616] border border-white/[0.05] rounded-xl p-3.5 space-y-4">
                <div>
                  <SliderRow label="💊 Y tế & sức khoẻ (Điều 11 K2)" value={medical}
                    max={Math.max(50, Math.floor(profitAnnual))} step={1} color="#6496ff"
                    onChange={v => setMedical(v)} />
                  <div className="mt-1.5 bg-[#6496ff]/[0.05] border border-[#6496ff]/15 rounded-lg px-2.5 py-1.5
                    text-[0.8rem] text-[#777] leading-snug">
                    ⏳ Trần y tế cũng chờ Nghị định Chính phủ (cùng Điều 11 K4). Máy tính dùng mức bạn nhập.
                  </div>
                </div>

                <SliderRow label="❤️ Từ thiện & nhân đạo" value={charity}
                  max={100} step={1} color="#F5A623"
                  note="Điều 10 K3 — cần chứng từ tổ chức được NN công nhận"
                  onChange={setCharity} />

                <div>
                  <SliderRow label="🛡️ Bảo hiểm nhân thọ / hưu trí TN" value={lifeIns}
                    max={20} step={1} color="#00b4d8"
                    onChange={v => setLifeIns(v)} />
                  {lifeIns > LIFE_INS_MAX_ANNUAL ? (
                    <div className="text-[0.8rem] text-[#E8381A] mt-0.5">
                      ⚠ Tối đa 12 Tr/năm · {(lifeIns - LIFE_INS_MAX_ANNUAL).toFixed(0)} Tr vượt mức (TT111)
                    </div>
                  ) : (
                    <div className="text-[0.8rem] text-[#777] mt-0.5">Tối đa 12 Tr/năm · Thông tư 111/2013/TT-BTC</div>
                  )}
                </div>

                <SliderRow label="📦 Khấu trừ khác" value={otherDed}
                  max={50} step={1} color="#888"
                  onChange={setOtherDed} />
              </div>

              {/* Deductible business costs — Điều 6 NĐ 68 */}
              <div className="mt-3 bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-3.5">
                <div className="text-[0.8rem] font-black text-[#777] uppercase tracking-widest mb-2.5">
                  Chi phí KD được trừ — Điều 6 NĐ 68/2026
                </div>
                <div className="space-y-1.5 text-[0.8rem] leading-relaxed">
                  {[
                    'Chi phí nguyên liệu, vật liệu, hàng hoá',
                    'Tiền lương / công nhân viên (không gồm lương chủ hộ)',
                    'Khấu hao tài sản cố định',
                    'Điện, nước, điện thoại, vận chuyển, thuê mặt bằng',
                    'Lãi vay tổ chức tín dụng (theo lãi suất thực tế)',
                  ].map(t => (
                    <div key={t} className="flex items-start gap-2">
                      <span className="text-[#1DB954] flex-shrink-0 mt-0.5">✓</span>
                      <span className="text-[#888]">{t}</span>
                    </div>
                  ))}
                  <div className="flex items-start gap-2 mt-1 pt-1 border-t border-white/[0.04]">
                    <span className="text-[#E8381A] flex-shrink-0 mt-0.5">✗</span>
                    <span className="text-[#777]">Lương/thu nhập của bản thân chủ hộ (K2c Điều 6 NĐ 68)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ══ ROW 2 — RESULT CARDS ════════════════════════════════════════ */}
        <div className="grid md:grid-cols-2 gap-5 reveal">

          {/* Card 1: PP1 — Khoán doanh thu */}
          <div className={`bg-[#1C1C1C] rounded-2xl overflow-hidden border
            ${mustProfit ? 'border-white/[0.10]' : isExempt ? 'border-[#1DB954]/30' : 'border-[#F5A623]/30'}`}>
            <div className={`px-5 py-4 border-b border-white/[0.06] ${mustProfit ? 'bg-[#0a0a0a]' : 'bg-[#92400e]/40'}`}>
              <div className="text-[0.8rem] font-black tracking-[0.14em] uppercase text-[#F5A623]/60 mb-0.5">
                PP1 — KHOÁN DOANH THU
              </div>
              <div className="text-[0.8rem] text-[#888] mb-2">
                % cố định × DT · Không giảm trừ gia cảnh
              </div>
              {mustProfit ? (
                <div className="flex items-center gap-3 py-2">
                  <div className="text-3xl">🚫</div>
                  <div>
                    <div className="font-display font-black text-[1.6rem] text-[#E8381A] tracking-tight leading-none">
                      Không áp dụng được
                    </div>
                    <div className="text-[0.875rem] text-[#888] mt-1">
                      DT {'>'} 3 Tỷ — bắt buộc PP lợi nhuận (Điều 5, K3 NĐ 68)
                    </div>
                  </div>
                </div>
              ) : isExempt ? (
                <div>
                  <div className="font-display font-black text-[2.2rem] text-[#1DB954] tracking-tight leading-none">Miễn thuế</div>
                  <div className="text-[#999] text-[0.875rem] mt-1">DT ≤ 500 Tr — miễn cả GTGT & TNCN (Điều 3+4 NĐ 68)</div>
                </div>
              ) : (
                <div className="flex items-end justify-between">
                  <div>
                    <div className="font-display font-black text-[2.2rem] text-white tracking-tight leading-none">{fmt(revTotal, 1)}</div>
                    <div className="text-white/50 text-[0.875rem] mt-1">tổng thuế/năm (GTGT + TNCN)</div>
                  </div>
                  <div className="bg-white/8 rounded-xl px-3.5 py-2 text-right">
                    <div className="text-[#F5A623]/60 text-[0.8rem] font-bold uppercase tracking-wide mb-0.5">THÁNG</div>
                    <div className="font-display font-black text-lg text-white">{fmt(revTotal / 12, 1)}</div>
                  </div>
                </div>
              )}
            </div>

            <div className="p-5 space-y-3">
              {mustProfit ? (
                <div className="bg-[#E8381A]/[0.05] border border-[#E8381A]/15 rounded-xl p-4 space-y-2">
                  <div className="text-[0.875rem] font-bold text-[#E8381A] mb-1">Tại sao không áp dụng được?</div>
                  {[
                    `NĐ 68/2026 Điều 5, K3: DT > 3 Tỷ bắt buộc PP thu nhập`,
                    'Phải hạch toán đầy đủ DT, chi phí theo Điều 6 NĐ 68',
                    'TNCN = (DT − Chi phí − Giảm trừ gia cảnh) × biểu 5 bậc',
                    'Kê khai quý (3–50 Tỷ) hoặc khai tháng (> 50 Tỷ)',
                    '→ Xem kết quả bên phải (PP lợi nhuận)',
                  ].map(t => (
                    <div key={t} className="flex items-start gap-2 text-[0.875rem] text-[#777]">
                      <span className="text-[#E8381A] flex-shrink-0 mt-0.5">–</span>{t}
                    </div>
                  ))}
                </div>
              ) : !isExempt ? (
                <>
                  <div className="grid grid-cols-2 gap-2.5">
                    {[
                      { label:'Thuế GTGT', val:fmt(revVATtax,1), sub:`${(biz.vat*100).toFixed(0)}% × DT`, color:'#F5A623' },
                      { label:'Thuế TNCN', val:fmt(revPITtax,1), sub:`${(biz.pit*100).toFixed(1)}% × DT`, color:'#E8381A' },
                    ].map(s => (
                      <div key={s.label} className="bg-[#161616] border border-white/[0.05] rounded-xl p-3">
                        <div className="text-[0.8rem] text-[#888] uppercase tracking-wide mb-1">{s.label}</div>
                        <div className="font-bold text-[1rem]" style={{ color: s.color }}>{s.val}/năm</div>
                        <div className="text-[0.8rem] text-[#777] mt-0.5">{s.sub}</div>
                      </div>
                    ))}
                  </div>
                  <div className="bg-[#F5A623]/[0.04] border border-[#F5A623]/12 rounded-xl p-3.5 space-y-1.5">
                    {[
                      ['✓','Không cần sổ sách kế toán đầy đủ', true],
                      ['✓','Khai quý · Đơn giản, nhanh', true],
                      ['✗','Không áp dụng giảm trừ gia cảnh', false],
                      ['✗','Không khấu trừ người phụ thuộc', false],
                      ['✗','Không khấu trừ học phí, y tế, bảo hiểm', false],
                    ].map(([mark, text, good]) => (
                      <div key={text as string} className={`text-[0.875rem] ${good ? 'text-[#999]' : 'text-[#888]'}`}>
                        {mark} {text}
                      </div>
                    ))}
                  </div>
                </>
              ) : null}
            </div>
          </div>

          {/* Card 2: PP2 — Phương pháp thu nhập */}
          <div className={`bg-[#1C1C1C] rounded-2xl overflow-hidden border-2
            ${isExempt || profitPIT === 0 ? 'border-[#1DB954]/45' : 'border-white/[0.10]'}`}>
            <div className={`px-5 py-4 border-b border-white/[0.06]
              ${isExempt || profitPIT === 0 ? 'bg-[#166534]/35' : 'bg-[#1a1a1a]'}`}>
              <div className="text-[0.8rem] font-black tracking-[0.14em] uppercase text-[#1DB954]/60 mb-0.5">
                PP2 — LỢI NHUẬN + GIẢM TRỪ
                {mustProfit && <span className="ml-2 text-[#6496ff]/70">· BẮT BUỘC</span>}
              </div>
              <div className="text-[0.8rem] text-[#888] mb-2">
                (DT − Chi phí − Giảm trừ) × biểu 5 bậc · NĐ 68/2026
                {' · '}<span className="text-[#1DB954]/60 font-bold">✓ Giảm trừ gia cảnh áp dụng đầy đủ</span>
              </div>
              {isExempt ? (
                <div>
                  <div className="font-display font-black text-[2.2rem] text-[#1DB954] tracking-tight leading-none">Miễn thuế</div>
                  <div className="text-[#999] text-[0.875rem] mt-1">DT ≤ 500 Tr — không phải nộp TNCN</div>
                </div>
              ) : (
                <div className="flex items-end justify-between">
                  <div>
                    <div className={`font-display font-black text-[2.2rem] tracking-tight leading-none ${profitPIT === 0 ? 'text-[#1DB954]' : 'text-white'}`}>
                      {profitPIT === 0 ? 'Miễn' : fmt(profitPIT, 1)}
                    </div>
                    <div className="text-white/50 text-[0.875rem] mt-1">
                      {profitPIT === 0 ? 'Thu nhập tính thuế = 0 ✓' : 'thuế TNCN/năm'}
                    </div>
                  </div>
                  <div className="bg-white/8 rounded-xl px-3.5 py-2 text-right">
                    <div className="text-[#1DB954]/60 text-[0.8rem] font-bold uppercase tracking-wide mb-0.5">THUẾ SUẤT</div>
                    <div className="font-display font-black text-lg text-white">{effectiveRate.toFixed(1)}%</div>
                  </div>
                </div>
              )}
            </div>

            <div className="p-5 space-y-3">
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label:'Lợi nhuận ước', val:fmt(profitAnnual,1),    color:'#F5A623' },
                  { label:'Tổng giảm trừ', val:fmt(totalPersonalDed,1), color:'#1DB954' },
                  { label:'Chịu thuế',     val:fmt(taxableAnnual,1),   color: taxableAnnual===0?'#1DB954':'#E8381A' },
                ].map(s => (
                  <div key={s.label} className="bg-[#161616] border border-white/[0.05] rounded-xl p-2.5">
                    <div className="text-[0.8rem] text-[#888] uppercase tracking-wide mb-1 leading-tight">{s.label}</div>
                    <div className="font-bold text-[0.875rem]" style={{ color: s.color }}>{s.val}</div>
                  </div>
                ))}
              </div>

              {/* Deduction breakdown */}
              <div className="bg-[#161616] border border-white/[0.05] rounded-xl p-3 space-y-1.5">
                <div className="text-[0.8rem] font-bold text-[#777] uppercase tracking-widest mb-2">Chi tiết giảm trừ / năm</div>
                {[
                  { icon:'👤', label:'Bản thân',                   val:PERSONAL_ANNUAL, color:'#E8381A' },
                  { icon:'👨‍👩‍👧', label:`${totalDeps} người phụ thuộc`, val:depDeduction,   color:'#F5A623' },
                  { icon:'🏥', label:'BHXH/BHYT/BHTN 10.5%',       val:bhDeduction,     color:'#1DB954' },
                  { icon:'💊', label:'Y tế (chờ trần NĐ)',          val:medicalCapped,   color:'#6496ff' },
                  { icon:'❤️', label:'Từ thiện',                   val:charity,         color:'#F5A623' },
                  { icon:'🛡️', label:'Bảo hiểm nhân thọ',          val:lifeInsCapped,   color:'#00b4d8' },
                  ...(otherDed > 0 ? [{ icon:'📦', label:'Khác', val:otherDed, color:'#888' }] : []),
                ].filter(d => d.val > 0).map(d => (
                  <div key={d.label} className="flex justify-between text-[0.875rem]">
                    <span className="text-[#777]">{d.icon} {d.label}</span>
                    <span className="font-bold" style={{ color: d.color }}>−{d.val.toFixed(1)} Tr</span>
                  </div>
                ))}
                <div className="flex justify-between text-[0.875rem] opacity-60">
                  <span className="text-[#777]">🎓 Học phí (Điều 11 Luật 109)</span>
                  <span className="text-[#F5A623] font-bold">⏳ Chờ Nghị định</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-white/[0.05]">
                  <span className="text-[0.875rem] font-bold text-[#aaa]">Tổng giảm trừ</span>
                  <span className="text-[0.875rem] font-bold text-[#1DB954]">−{totalPersonalDed.toFixed(1)} Tr/năm</span>
                </div>
              </div>

              {/* 5-bracket visualiser */}
              {!isExempt && taxableAnnual > 0 && (
                <div className="bg-[#161616] border border-white/[0.05] rounded-xl p-3">
                  <div className="text-[0.8rem] font-bold text-[#777] uppercase tracking-widest mb-2">
                    Biểu lũy tiến 5 bậc · Điều 22 Luật 109/2025/QH15
                  </div>
                  <div className="space-y-1">
                    {PIT_ANNUAL.map((b, i) => {
                      const prev = i === 0 ? 0 : PIT_ANNUAL[i-1].max
                      const isActive = i === activeBracket
                      const contribution = taxableAnnual > prev
                        ? (Math.min(taxableAnnual, b.max) - prev) * b.rate
                        : 0
                      return (
                        <div key={i} className={`flex items-center gap-2 px-2 py-1 rounded-md transition-all
                          ${isActive ? 'bg-[#1DB954]/10 border border-[#1DB954]/25' : 'opacity-40'}`}>
                          <div className={`text-[0.8rem] font-bold w-[3.5rem] flex-shrink-0
                            ${isActive ? 'text-[#1DB954]' : 'text-[#777]'}`}>
                            {(b.rate*100).toFixed(0)}%
                          </div>
                          <div className="text-[0.8rem] text-[#888] flex-1">{b.label}</div>
                          {contribution > 0 && (
                            <div className="text-[0.8rem] font-bold text-[#1DB954]">
                              {contribution.toFixed(1)} Tr
                            </div>
                          )}
                          {isActive && <div className="text-[0.8rem] text-[#1DB954] font-black">← bậc này</div>}
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}

              {!isExempt && tncnSavings > 0 && (
                <div className="bg-[#1DB954]/7 border border-[#1DB954]/20 rounded-xl p-3 flex items-center justify-between">
                  <div>
                    <div className="text-[0.875rem] font-bold text-[#1DB954]">💚 Tiết kiệm TNCN nhờ giảm trừ gia cảnh</div>
                    <div className="text-[0.8rem] text-[#777] mt-0.5">So với khoán DT · Luật 109/2025 · NĐ 68/2026</div>
                  </div>
                  <div className="font-display font-black text-xl text-[#1DB954] whitespace-nowrap ml-3">{fmt(tncnSavings,1)}/năm</div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ══ BIBLIOGRAPHY ════════════════════════════════════════════════ */}
        <div className="mt-6 reveal bg-[#111111] border border-white/[0.06] rounded-2xl p-5">
          <div className="text-[0.8rem] font-black tracking-[0.16em] uppercase text-[#777] mb-4">
            📚 Nguồn pháp lý — Cơ sở tính toán
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              {
                num:'[1]', color:'#E8381A',
                title:'Nghị định 68/2026/NĐ-CP',
                meta:'Chính phủ · Ban hành & HH 05/03/2026 · 5 Chương, 19 Điều',
                points:[
                  'Điều 3+4: Ngưỡng miễn GTGT & TNCN ≤ 500 Tr/năm',
                  'Điều 5: 4 nhóm DT — nhóm 1 miễn; nhóm 2 chọn PP (ổn định 2 năm); nhóm 3 (3–50 Tỷ) bắt buộc PP lợi nhuận khai quý; nhóm 4 (>50 Tỷ) bắt buộc khai tháng',
                  'Điều 5, K2: TNCN PP lợi nhuận = (DT − Chi phí) × biểu 5 bậc; được trừ 500 Tr nếu nhiều ngành/địa điểm',
                  'Điều 6, K1: Chi phí được trừ — nguyên liệu, lương NV, khấu hao, dịch vụ, lãi vay',
                  'Điều 6, K2c: Lương/thu nhập chủ hộ KHÔNG được trừ',
                ],
              },
              {
                num:'[2]', color:'#F5A623',
                title:'Luật Thuế TNCN số 109/2025/QH15',
                meta:'Quốc hội · Ban hành 10/12/2025 · Kỳ tính thuế 2026',
                points:[
                  'Điều 10, K4: Người phụ thuộc — K4a con <18, K4b con thành niên học ĐH/CĐ/nghề, K4c–e vợ/chồng/cha mẹ',
                  'Điều 10: Giảm trừ bản thân 15.5 Tr/th, NPT 6.2 Tr/th (từ NQ 110)',
                  'Điều 11, K2: Cho phép giảm trừ học phí & y tế — cả HKD lẫn người đi làm',
                  'Điều 11, K4: Uỷ quyền Chính phủ quy định mức cụ thể học phí & y tế (chưa ban hành)',
                  'Điều 22: Biểu lũy tiến 5 bậc (5%→35%) — áp cho cả HKD PP2 và tiền lương',
                ],
              },
              {
                num:'[3]', color:'#1DB954',
                title:'Thông tư 18/2026/TT-BTC',
                meta:'Bộ Tài chính · Ban hành 3/2026 · Thay thế Thông tư 40/2021',
                points:[
                  'Bảng tỷ lệ khoán GTGT và TNCN theo ngành nghề (kế thừa TT40/2021)',
                  'Tỷ lệ TNCN khoán: Hàng hoá 0.5% · Dịch vụ 2% · SX/ăn uống/vận tải 1.5% · Cho thuê 5%',
                  'CHỈ áp cho Phương pháp 1 (khoán doanh thu) — KHÔNG áp cho PP2',
                ],
              },
              {
                num:'[4]', color:'#6496ff',
                title:'Nghị quyết 110/2025/UBTVQH15',
                meta:'UBTVQH · Ban hành 17/10/2025 · HH 1/1/2026',
                points:[
                  'Xác lập mức giảm trừ gia cảnh mới: bản thân 15.5 Tr/th, NPT 6.2 Tr/th',
                  'Đã được luật hoá vào Điều 10 Luật 109/2025/QH15',
                ],
              },
              {
                num:'[5]', color:'#00b4d8',
                title:'Thông tư 111/2013/TT-BTC',
                meta:'Bộ Tài chính · Còn hiệu lực một phần',
                points:[
                  'Cap bảo hiểm nhân thọ/hưu trí tự nguyện: 12 Tr/năm',
                ],
              },
              {
                num:'[6]', color:'#a78bfa',
                title:'⏳ Nghị định học phí & y tế (CHƯA BAN HÀNH)',
                meta:'Uỷ quyền tại Điều 11, Khoản 4 — Luật 109/2025/QH15',
                points:[
                  'Luật 109 Điều 11 K2 cho phép giảm trừ nhưng uỷ quyền Chính phủ quy định mức cụ thể',
                  'Tính đến tháng 3/2026: Nghị định CHƯA ban hành',
                  'Máy tính tính học phí = 0; y tế = mức bạn nhập (chưa có trần chính thức)',
                  'Má ơi sẽ cập nhật tự động khi Nghị định được ban hành',
                ],
              },
            ].map(s => (
              <div key={s.num} className="space-y-1.5">
                <div className="flex items-baseline gap-2">
                  <span className="text-[0.8rem] font-black flex-shrink-0" style={{ color: s.color }}>{s.num}</span>
                  <div>
                    <div className="text-[0.875rem] font-bold text-[#ccc]">{s.title}</div>
                    <div className="text-[0.8rem] text-[#777] italic mt-0.5">{s.meta}</div>
                  </div>
                </div>
                <ul className="ml-5 space-y-0.5">
                  {s.points.map(p => (
                    <li key={p} className="text-[0.8rem] text-[#888] leading-snug list-none flex items-start gap-1.5">
                      <span style={{ color: s.color }} className="flex-shrink-0 mt-0.5">·</span>{p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-5 pt-4 border-t border-white/[0.05] text-[0.8rem] text-[#888] leading-relaxed">
            ⚠️ <strong className="text-[#777]">Lưu ý:</strong> Máy tính chỉ mang tính tham khảo, không phải tư vấn thuế chuyên nghiệp.
            Tỷ suất lợi nhuận theo ngành là ước tính. Kết quả thực tế phụ thuộc chi phí thực phát sinh và được chấp nhận bởi cơ quan thuế.
            Khi Nghị định học phí & y tế được ban hành, Má ơi sẽ cập nhật. Vui lòng tham khảo kế toán hoặc cơ quan thuế địa phương.
          </div>
        </div>

        {/* ── App screen preview — PersonalIncomeScreen.tsx + RevenueThresholdScreen.tsx ── */}
        <div className="mt-8 reveal">
          <div className="text-center mb-6">
            <p className="text-[0.75rem] font-black tracking-[0.14em] uppercase text-[#1DB954] mb-2">
              Màn hình ứng dụng thực tế
            </p>
            <p className="text-[0.82rem] text-white/50">
              Giao diện tái dựng từ PersonalIncomeScreen.tsx — MAOI tự so PP1 vs PP2 và đề xuất phương án thấp hơn.
            </p>
          </div>
          <div className="flex justify-center">
            <TaxCalcPhone />
          </div>
        </div>

      </div>
    </section>
    </div>
  )
}