// src/components/AIRevenue.tsx
'use client'
import { useState } from 'react'

// ─── Pricing from Pricing.tsx ─────────────────────────────────────────────────
// Kinh doanh plan tiers — [maxRevenue, khoánPrice, lợiNhuậnPrice]
const BUSSINESS_TIERS = [
  { max:  1000, khoan: 199, loiNhuan: 399 },
  { max:  1500, khoan: 299, loiNhuan: 599 },
  { max:  2000, khoan: 399, loiNhuan: 799 },
  { max:  2500, khoan: 499, loiNhuan: 999 },
  { max: Infinity, khoan: 599, loiNhuan: 1199 },  // >2.5Ty
]
const EXTRA_DEVICE_PRICE  = 100  // K/month per extra device
const EMPLOYEE_PRICE      = 40   // K/month per employee (employee #1 is FREE)
const WAGE_PER_PERSON_YR  = 82   // Tr/năm inclusive — 5.31Tr × 12 + 21% insurance/tax/month-13
const LABOUR_PCT_TRADE    = 0.25 // 25% of revenue for trade/product businesses
const LABOUR_PCT_SERVICE  = 0.50 // 50% of revenue for pure service businesses (no stock/COGS)

// Max employees by revenue:
// Trade/product: labour budget = revenue × 25% → employees = budget / 82Tr
// Service: labour budget = revenue × 50% → employees = budget / 82Tr
// Hard cap: 12 employees for <3B revenue (regulatory/practical)
function maxEmployees(revTr: number, isService: boolean): number {
  const labourPct  = isService ? LABOUR_PCT_SERVICE : LABOUR_PCT_TRADE
  const budget     = revTr * labourPct
  const raw        = Math.floor(budget / WAGE_PER_PERSON_YR)
  return Math.min(raw, revTr < 3000 ? 12 : 50)
}

// eInvoice free quota
// <1Ty: 50 free; then +50 per 500M above 1Ty
function freeInvoices(revTr: number): number {
  if (revTr <= 500)   return 0      // exempt — no eInvoice needed
  if (revTr <= 1000)  return 50
  // above 1Ty: 50 base + 50 per 500M increment
  const intervals = Math.floor((revTr - 1000) / 500)
  return 50 + (intervals + 1) * 50
}

const locationMultipliers = [
  { label: 'Quận 1–3 TP.HCM',     val: '1.3×', pct: 100, color: '#E8381A' },
  { label: 'Quận 4–12 TP.HCM',    val: '1.1×', pct: 80,  color: '#F5A623' },
  { label: 'Thành phố tỉnh',       val: '1.0×', pct: 65,  color: '#1DB954' },
  { label: 'Nông thôn / vùng xa',  val: '0.8×', pct: 45,  color: '#6496ff' },
]

function fmt(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)} Tỷ`
  return `${n} Tr`
}

export default function AIRevenue() {
  const [revenue,    setRevenue]    = useState(800)    // Tr/năm
  const [taxMethod,  setTaxMethod]  = useState<'khoan' | 'loinhuan'>('khoan')
  const [devices,    setDevices]    = useState(1)      // POS devices
  const [displays,   setDisplays]   = useState(0)      // kitchen/display screens
  const [employees,  setEmployees]  = useState(2)      // staff count
  const [isService,  setIsService]  = useState(false)  // pure service (no stock)
  const [edgeServer, setEdgeServer] = useState(false)  // Edge Server add-on (enterprise only)

  const isExempt    = revenue <= 500
  const isFree      = isExempt
  const isEnterprise = revenue > 3000
  const extraUnits  = Math.max(0, (devices - 1) + displays)  // first device included
  const freeQty     = freeInvoices(revenue)
  const tier        = BUSSINESS_TIERS.find(t => revenue <= t.max) ?? BUSSINESS_TIERS[BUSSINESS_TIERS.length - 1]
  const basePrice   = isFree ? 0 : (taxMethod === 'khoan' ? tier.khoan : tier.loiNhuan)
  const extraEmp    = Math.max(0, employees - 1)          // first employee free
  const empPrice    = extraEmp * EMPLOYEE_PRICE
  const edgePrice   = (isEnterprise && edgeServer) ? 200 : 0
  const totalPrice  = basePrice + extraUnits * EXTRA_DEVICE_PRICE + empPrice + edgePrice

  // Employee affordability
  const maxEmp      = maxEmployees(revenue, isService)
  const empOverBudget = employees > maxEmp

  // Plan label
  const planName = isFree ? 'Cơ bản (Miễn phí)' : revenue > 3000 ? 'Doanh nghiệp' : 'Kinh doanh'

  return (
    <div className="hidden md:block">
    <section id="ai-pricing" className="py-section-half px-page bg-[#fafaf9]">
      <div className="max-w-[1100px] mx-auto">

        <div className="text-center max-w-[580px] mx-auto reveal mb-14">
          <p className="text-[0.875rem] font-bold tracking-[0.13em] uppercase text-[#0F7B6C] mb-3">
            Bảng giá thực tế
          </p>
          <h2 className="font-sans font-black text-[clamp(2rem,3.5vw,3rem)] tracking-tight leading-tight mb-4">
            Giá thuê bao theo<br />quy mô thực tế của bạn
          </h2>
          <p className="text-[#6b7280] font-light leading-relaxed">
            Chọn doanh thu, phương pháp thuế và số thiết bị — Má ơi tính giá ngay lập tức. Không ẩn phí.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 reveal">

          {/* ── LEFT: Interactive calculator ── */}
          <div className="md:col-span-2 space-y-4">

            {/* Revenue slider */}
            <div className="bg-white border border-[#e5e7eb] rounded-2xl p-5">
              <div className="flex justify-between items-end mb-3">
                <span className="text-[0.875rem] font-bold text-[#1a1a1a]">💰 Doanh thu ước tính / năm</span>
                <span className="font-sans font-black text-[1.6rem] leading-none text-[#0F7B6C]">
                  {fmt(revenue)}
                </span>
              </div>
              <input type="range" min={100} max={20000} step={100} value={revenue}
                onChange={e => setRevenue(Number(e.target.value))}
                className="w-full h-1.5 rounded-full cursor-pointer accent-[#E8381A]" />
              <div className="flex justify-between text-[0.8rem] text-[#9ca3af] mt-1.5">
                <span>100 Tr</span><span>20 Tỷ</span>
              </div>
              {/* Threshold pill */}
              <div className="mt-3">
                {isExempt ? (
                  <span className="text-[0.8rem] px-2.5 py-1 rounded-full bg-[#1DB954]/10 border border-[#1DB954]/25 text-[#1DB954] font-bold">
                    ✓ ≤ 500 Tr — Miễn thuế & miễn phí hoàn toàn
                  </span>
                ) : revenue > 3000 ? (
                  <span className="text-[0.8rem] px-2.5 py-1 rounded-full bg-[#6496ff]/10 border border-[#6496ff]/25 text-[#6496ff] font-bold">
                    ⚠ {'>'} 3 Tỷ — Gói Doanh nghiệp · Liên hệ tư vấn
                  </span>
                ) : (
                  <span className="text-[0.8rem] px-2.5 py-1 rounded-full bg-[#F59E0B]/10 border border-[#F5A623]/25 text-[#d97706] font-bold">
                    Gói Kinh doanh · {fmt(revenue)} / năm
                  </span>
                )}
              </div>
            </div>

            {/* Tax method + Devices — only show if revenue > 500M */}
            {!isExempt && revenue <= 3000 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                {/* Tax method toggle */}
                <div className="bg-white border border-[#e5e7eb] rounded-2xl p-5">
                  <div className="text-[0.875rem] font-bold text-[#6b7280] mb-3">📋 Phương pháp thuế TNCN</div>
                  <div className="flex flex-col gap-2">
                    {([
                      { val:'khoan',    label:'💰 Khoán (theo doanh thu)',   sub:'Đơn giản, không cần sổ sách' },
                      { val:'loinhuan', label:'📊 Lợi nhuận (khấu trừ GC)', sub:'Tối ưu thuế, cần sổ sách đầy đủ' },
                    ] as const).map(opt => (
                      <button key={opt.val} onClick={() => setTaxMethod(opt.val)}
                        className={`w-full text-left px-3.5 py-3 rounded-xl border transition-all
                          ${taxMethod === opt.val
                            ? 'bg-[#0F7B6C]/10 border-[#0F7B6C]/40 text-[#1a1a1a]'
                            : 'border-[#e5e7eb] text-[#6b7280] hover:border-white/15'}`}>
                        <div className="text-[0.875rem] font-semibold">{opt.label}</div>
                        <div className="text-[0.8rem] mt-0.5 opacity-70">{opt.sub}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Devices */}
                <div className="bg-white border border-[#e5e7eb] rounded-2xl p-5">
                  <div className="text-[0.875rem] font-bold text-[#6b7280] mb-3">📱 Số thiết bị & màn hình</div>
                  <div className="space-y-3">
                    {([
                      { label:'Máy POS chính',         val:devices,  set:setDevices,  max:10, note:'Thiết bị đầu tiên đã bao gồm' },
                      { label:'Màn hình bếp / phụ',    val:displays, set:setDisplays, max:10, note:'+100K/tháng mỗi màn hình' },
                    ] as const).map(row => (
                      <div key={row.label}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[0.8rem] text-[#9ca3af]">{row.label}</span>
                          <div className="flex items-center gap-1.5">
                            <button onClick={() => row.set(Math.max(row.label.includes('POS') ? 1 : 0, row.val - 1))}
                              className="w-6 h-6 rounded-md bg-[#f3f4f6] border border-[#e5e7eb] text-[#6b7280] text-xs font-bold hover:bg-white/10 transition-colors flex items-center justify-center">−</button>
                            <span className="w-5 text-center font-black text-[0.9375rem] text-[#d97706]">{row.val}</span>
                            <button onClick={() => row.set(Math.min(row.max, row.val + 1))}
                              className="w-6 h-6 rounded-md bg-[#f3f4f6] border border-[#e5e7eb] text-[#6b7280] text-xs font-bold hover:bg-white/10 transition-colors flex items-center justify-center">+</button>
                          </div>
                        </div>
                        <div className="text-[0.8rem] text-[#444]">{row.note}</div>
                      </div>
                    ))}
                    <div className="pt-2 border-t border-[#e5e7eb] text-[0.75rem] text-[#9ca3af]">
                      Tất cả dùng chung 1 tài khoản & sổ sách
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ── Employees — only show if revenue > 500M and ≤ 3B ── */}
            {!isExempt && revenue <= 3000 && (
              <div className="bg-white border border-[#e5e7eb] rounded-2xl p-5">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-[0.875rem] font-bold text-[#1a1a1a]">👥 Số nhân viên</div>
                    <div className="text-[0.8rem] text-[#9ca3af] mt-0.5">
                      Người đầu tiên miễn phí · +100K/người/tháng từ người thứ 2
                    </div>
                  </div>
                  {/* Service toggle */}
                  <button onClick={() => setIsService(v => !v)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[0.8rem] font-semibold transition-all
                      ${isService
                        ? 'bg-[#6496ff]/10 border-[#6496ff]/35 text-[#6496ff]'
                        : 'border-[#e5e7eb] text-[#6b7280] hover:border-white/15'}`}>
                    {isService ? '🧠 Dịch vụ (không hàng tồn)' : '🛒 Thương mại / Sản xuất'}
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Employee stepper */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[0.875rem] text-[#6b7280]">Tổng nhân viên</span>
                      <div className="flex items-center gap-2">
                        <button onClick={() => setEmployees(e => Math.max(1, e - 1))}
                          className="w-7 h-7 rounded-md bg-[#f3f4f6] border border-[#e5e7eb] text-[#6b7280]
                                     text-sm font-bold hover:bg-white/10 transition-colors flex items-center justify-center">−</button>
                        <span className="w-6 text-center font-black text-[1rem] text-[#d97706]">{employees}</span>
                        <button onClick={() => setEmployees(e => Math.min(20, e + 1))}
                          className="w-7 h-7 rounded-md bg-[#f3f4f6] border border-[#e5e7eb] text-[#6b7280]
                                     text-sm font-bold hover:bg-white/10 transition-colors flex items-center justify-center">+</button>
                      </div>
                    </div>

                    {/* Cost breakdown */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[0.8rem]">
                        <span className="text-[#9ca3af]">👤 Nhân viên 1</span>
                        <span className="text-[#1DB954] font-bold">Miễn phí</span>
                      </div>
                      {extraEmp > 0 && (
                        <div className="flex justify-between text-[0.8rem]">
                          <span className="text-[#9ca3af]">👥 +{extraEmp} nhân viên</span>
                          <span className="text-[#d97706] font-bold">+{empPrice}K/tháng</span>
                        </div>
                      )}
                      <div className="pt-1.5 mt-0.5 border-t border-[#f3f4f6] text-[0.8rem] text-[#444]">
                        Chi phí thực tế lương: ~{(employees * WAGE_PER_PERSON_YR).toFixed(0)} Tr/năm
                        <span className="ml-1 text-[#333]">(lương + BHXH + thưởng)</span>
                      </div>
                    </div>
                  </div>

                  {/* Affordability gauge */}
                  <div className={`rounded-xl p-3 border ${empOverBudget
                    ? 'bg-[#0F7B6C]/[0.06] border-[#0F7B6C]/20'
                    : 'bg-[#1DB954]/[0.05] border-[#1DB954]/15'}`}>
                    <div className="text-[0.8rem] font-black uppercase tracking-widest mb-2"
                      style={{ color: empOverBudget ? '#E8381A' : '#1DB954' }}>
                      {empOverBudget ? '⚠ Vượt ngân sách lao động' : '✓ Hợp lý với doanh thu'}
                    </div>

                    {/* Budget bar */}
                    <div className="mb-2">
                      <div className="flex justify-between text-[0.8rem] mb-1">
                        <span className="text-[#9ca3af]">{employees} / {maxEmp} người</span>
                        <span style={{ color: empOverBudget ? '#E8381A' : '#aaa' }}>
                          tối đa ~{maxEmp} người
                        </span>
                      </div>
                      <div className="h-1.5 bg-white/[0.15] rounded-full overflow-hidden">
                        <div className="h-full rounded-full transition-all"
                          style={{
                            width: `${Math.min(100, (employees / Math.max(maxEmp, 1)) * 100)}%`,
                            backgroundColor: empOverBudget ? '#E8381A' : '#1DB954'
                          }} />
                      </div>
                    </div>

                    <div className="text-[0.8rem] text-[#9ca3af] leading-relaxed space-y-0.5">
                      <div>Ngân sách lao động ({isService ? '50%' : '25%'} DT): {(revenue * (isService ? 0.5 : 0.25)).toFixed(0)} Tr/năm</div>
                      <div>Chi phí lương toàn đội: {(employees * WAGE_PER_PERSON_YR).toFixed(0)} Tr/năm</div>
                      {isService && <div className="text-[#6496ff]/70 mt-1">🧠 Dịch vụ = 50% DT cho lao động</div>}
                    </div>
                  </div>
                </div>

                {/* Competitor note */}
                <div className="mt-3 pt-3 border-t border-[#f3f4f6] flex flex-wrap gap-x-4 gap-y-1 text-[0.8rem] text-[#444]">
                  <span>📊 Thị trường VN: 1Office 40K · FastWork 60K · Sinnova 100K/người/tháng</span>
                  <span className="text-[#1DB954]/50">Má ơi: 40K (kèm POS + thuế + kế toán — ngang 1Office, rẻ hơn FastWork 33%)</span>
                </div>
              </div>
            )}


            <div className={`rounded-2xl overflow-hidden border-2
              ${isFree ? 'border-[#1DB954]/40' : revenue > 3000 ? 'border-[#6496ff]/35' : 'border-[#0F7B6C]/35'}`}>

              {/* Header */}
              <div className={`px-6 py-5 ${isFree ? 'bg-[#0F7B6C]/15' : 'bg-[#111]'}`}>
                <div className={`text-[0.8rem] font-black tracking-[0.16em] uppercase mb-2 ${isFree ? 'text-[#0F7B6C]/70' : 'text-white/40'}`}>
                  GÓI ĐỀ XUẤT
                </div>
                <div className="flex items-end justify-between">
                  <div>
                    <div className={`font-sans font-black text-[2.4rem] tracking-tight leading-none
                      ${isFree ? 'text-[#1DB954]' : 'text-white'}`}>
                      {isFree ? 'Miễn phí' : `${totalPrice}K`}
                    </div>
                    <div className={`text-[0.875rem] mt-1.5 ${isFree ? 'text-[#0a5c51]/70' : 'text-white/60'}`}>
                      {isFree ? 'Không cần thẻ tín dụng · Không giới hạn thời gian'
                        : revenue > 3000
                          ? `/tháng · Doanh Nghiệp${edgeServer ? ' + Edge Server' : ''}`
                          : '/tháng · ' + planName}
                    </div>
                  </div>
                  {!isFree && (
                    <div className="bg-white/[0.12] rounded-xl px-4 py-2.5 text-right">
                      <div className="text-white/50 text-[0.8rem] font-bold uppercase tracking-wide mb-0.5">NĂM</div>
                      <div className="font-sans font-black text-xl text-white">~{(totalPrice * 12 / 1000).toFixed(1)}Tr</div>
                    </div>
                  )}
                </div>
              </div>

              {/* Breakdown */}
              <div className="bg-white px-6 py-5">
                {isFree ? (
                  <div className="space-y-2">
                    {[
                      { icon:'✓', text:'1 thiết bị · 1 người dùng', color:'#1DB954' },
                      { icon:'✓', text:'Giọng nói AI 100 lệnh/ngày', color:'#1DB954' },
                      { icon:'✓', text:'Sổ sách cơ bản & quản lý công nợ', color:'#1DB954' },
                      { icon:'✓', text:'Kê khai thuế tháng/quý/năm', color:'#1DB954' },
                      { icon:'–', text:'Hóa đơn điện tử không cần thiết (miễn thuế)', color:'#555' },
                    ].map(t => (
                      <div key={t.text} className="flex items-center gap-2 text-[0.875rem]">
                        <span className="font-bold flex-shrink-0" style={{ color: t.color }}>{t.icon}</span>
                        <span style={{ color: t.color === '#555' ? '#555' : '#aaa' }}>{t.text}</span>
                      </div>
                    ))}
                  </div>
                ) : revenue > 3000 ? (
                  <div className="space-y-3">
                    {/* Edge Server toggle */}
                    <div className={`rounded-xl p-3 border flex items-center justify-between gap-3
                      ${edgeServer
                        ? 'bg-[#6496ff]/[0.08] border-[#6496ff]/30'
                        : 'bg-[#f9fafb] border-[#e5e7eb]'}`}>
                      <div>
                        <div className="text-[0.875rem] font-bold text-[#1a1a1a]">🖥 Edge Server Android</div>
                        <div className="text-[0.8rem] mt-0.5" style={{ color: edgeServer ? '#6496ff' : '#555' }}>
                          {edgeServer
                            ? '✓ Offline hoàn toàn · Menu QR kỹ thuật số khả dụng'
                            : 'Cloud only — menu QR không khả dụng'}
                        </div>
                      </div>
                      <button onClick={() => setEdgeServer(v => !v)}
                        className={`flex-shrink-0 px-3 py-1.5 rounded-lg border text-[0.8rem] font-bold transition-all
                          ${edgeServer
                            ? 'bg-[#6496ff]/15 border-[#6496ff]/40 text-[#6496ff]'
                            : 'border-white/[0.10] text-[#6b7280] hover:border-white/20'}`}>
                        {edgeServer ? '+200K/tháng ✓' : 'Thêm +200K/tháng'}
                      </button>
                    </div>

                    {/* Price breakdown */}
                    <div className="bg-[#f9fafb] border border-[#e5e7eb] rounded-xl p-3 space-y-1.5">
                      <div className="text-[0.8rem] font-black text-[#444] uppercase tracking-widest mb-2">Chi tiết giá / tháng</div>
                      {[
                        { label:`Gói ${taxMethod === 'khoan' ? 'Khoán' : 'Lợi nhuận'} (>${fmt(3000)})`, val:`${basePrice}K`, color:'#E8381A' },
                        ...(extraUnits > 0 ? [{ label:`+${extraUnits} thiết bị/màn hình`, val:`+${extraUnits * EXTRA_DEVICE_PRICE}K`, color:'#F5A623' }] : []),
                        ...(empPrice > 0   ? [{ label:`+${extraEmp} nhân viên`,           val:`+${empPrice}K`,                      color:'#1DB954' }] : []),
                        ...(edgeServer     ? [{ label:'Edge Server',                       val:'+200K',                              color:'#6496ff' }] : []),
                        { label:'Tổng / tháng', val:`${totalPrice}K`, color:'#F5F0E8' },
                        { label:'Tổng / năm',   val:`~${(totalPrice * 12 / 1000).toFixed(1)} Tr`, color:'#aaa' },
                      ].map(r => (
                        <div key={r.label} className={`flex justify-between text-[0.875rem] ${r.label.startsWith('Tổng') ? 'pt-1.5 border-t border-[#e5e7eb] font-bold' : ''}`}>
                          <span className="text-[#6b7280]">{r.label}</span>
                          <span className="font-bold" style={{ color: r.color }}>{r.val}</span>
                        </div>
                      ))}
                    </div>

                    {/* Feature list */}
                    {[
                      `Giá nền gói Kinh Doanh · ${devices} POS + ${displays} màn hình`,
                      edgeServer ? '🔗 Menu kỹ thuật số — khách quét QR → gọi món (Edge Server)' : '☁️ Cloud only — menu QR cần thêm Edge Server',
                      'Tối đa 32 thiết bị + màn hình',
                      'Đồng bộ Nexus Cloud thời gian thực',
                      'API riêng & tích hợp hệ thống hiện tại',
                      'Triển khai & đào tạo tại chỗ · SLA 99.9%',
                    ].map(t => (
                      <div key={t} className="flex items-center gap-2 text-[0.875rem] text-[#9ca3af]">
                        <span className="font-bold flex-shrink-0" style={{ color: edgeServer && t.includes('QR') ? '#6496ff' : '#6496ff' }}>–</span>{t}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {/* Price breakdown */}
                    <div className="space-y-2">
                      <div className="text-[0.8rem] font-black text-[#444] uppercase tracking-widest mb-2">Chi tiết giá</div>
                      {[
                        { label:`Gói ${taxMethod === 'khoan' ? 'Khoán' : 'Lợi nhuận'}`, val:`${basePrice}K`, color:'#E8381A' },
                        ...(extraUnits > 0 ? [{ label:`+${extraUnits} thiết bị/màn hình`, val:`+${extraUnits * EXTRA_DEVICE_PRICE}K`, color:'#F5A623' }] : []),
                        ...(empPrice > 0 ? [{ label:`+${extraEmp} nhân viên`, val:`+${empPrice}K`, color:'#6496ff' }] : []),
                        { label:'Tổng / tháng', val:`${totalPrice}K`, color:'#F5F0E8' },
                      ].map(r => (
                        <div key={r.label} className="flex justify-between text-[0.875rem]">
                          <span className="text-[#6b7280]">{r.label}</span>
                          <span className="font-bold" style={{ color: r.color }}>{r.val}</span>
                        </div>
                      ))}
                    </div>

                    {/* eInvoice quota */}
                    <div className="bg-[#f9fafb] border border-[#e5e7eb] rounded-xl p-3.5">
                      <div className="text-[0.8rem] font-black text-[#444] uppercase tracking-widest mb-2.5">🧾 Hóa đơn điện tử</div>
                      <div className="font-sans font-black text-2xl text-[#1DB954] leading-none mb-1">
                        {freeQty}
                      </div>
                      <div className="text-[0.75rem] text-[#6b7280] mb-2.5">hóa đơn miễn phí / tháng</div>
                      <div className="text-[0.8rem] text-[#9ca3af] leading-relaxed space-y-1">
                        <div>+500 VNĐ / hóa đơn vượt</div>
                        {revenue > 1000 && (
                          <div className="text-[#444]">
                            {fmt(revenue)}: {50}+{Math.floor((revenue-1000)/500+1)}×50 = {freeQty} free
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Features included */}
                    <div className="col-span-2 pt-3 border-t border-[#e5e7eb] space-y-1.5">
                      {[
                        `${devices} máy POS + ${displays} màn hình · dùng chung 1 tài khoản`,
                        'Giọng nói AI không giới hạn · Sổ sách đầy đủ',
                        taxMethod === 'loinhuan' ? 'Kê khai thuế TNCN theo lợi nhuận · Khấu trừ gia cảnh 2026' : 'Kê khai thuế theo phương pháp khoán',
                        `Nhân sự & lương ${employees} người · 1 miễn phí${extraEmp > 0 ? ` · +${extraEmp}×100K` : ''}`,
                        'Hỗ trợ ưu tiên',
                      ].map(t => (
                        <div key={t} className="flex items-center gap-2 text-[0.875rem] text-[#9ca3af]">
                          <span className="text-[#0F7B6C] font-bold flex-shrink-0">–</span>{t}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* eInvoice scale note */}
            {!isExempt && revenue <= 3000 && (
              <div className="bg-white border border-[#e5e7eb] rounded-xl px-5 py-3.5">
                <div className="text-[0.8rem] font-bold text-[#9ca3af] mb-2">📈 Hóa đơn điện tử tăng theo doanh thu</div>
                <div className="flex flex-wrap gap-2">
                  {[500,1000,1500,2000,2500,3000].map(r => (
                    <div key={r}
                      className={`px-2.5 py-1.5 rounded-lg border text-[0.8rem] transition-all
                        ${revenue >= r && revenue < r + 500
                          ? 'bg-[#0F7B6C]/10 border-[#0F7B6C]/35 text-[#0F7B6C] font-bold'
                          : 'border-[#e5e7eb] text-[#9ca3af]'}`}>
                      {fmt(r)}: <span className="font-bold">{freeInvoices(r)} free</span>
                    </div>
                  ))}
                  <div className="px-2.5 py-1.5 rounded-lg border border-[#e5e7eb] text-[0.8rem] text-[#9ca3af]">
                    +500vnd/hóa đơn vượt
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* ── RIGHT: Location multiplier + note ── */}
          <div className="space-y-4">
            <div className="bg-white border border-[#e5e7eb] rounded-2xl overflow-hidden">
              <div className="bg-[#111] px-4 py-3.5 border-b border-white/[0.08]">
                <div className="text-[0.8rem] font-black text-[#9ca3af] uppercase tracking-widest">Hệ số nhân vị trí</div>
                <div className="text-[0.8rem] text-white/50 mt-0.5">AI tự điều chỉnh theo địa chỉ kinh doanh</div>
              </div>
              <div className="p-5 space-y-3.5">
                {locationMultipliers.map(l => (
                  <div key={l.label} className="flex items-center gap-3">
                    <span className="text-[0.875rem] text-[#9ca3af] w-40 flex-shrink-0">{l.label}</span>
                    <div className="flex-1 h-1.5 bg-[#e5e7eb] rounded-full overflow-hidden">
                      <div className="h-full rounded-full transition-all" style={{ width:`${l.pct}%`, backgroundColor: l.color }} />
                    </div>
                    <span className="text-[0.875rem] font-black w-9 text-right" style={{ color: l.color }}>{l.val}</span>
                  </div>
                ))}
                <div className="pt-3 border-t border-[#e5e7eb] text-[0.75rem] text-[#9ca3af] leading-relaxed">
                  Hệ số vị trí ảnh hưởng đến ước tính doanh thu AI — không ảnh hưởng giá thuê bao thực tế.
                </div>
              </div>
            </div>

            {/* AI note */}
            <div className="bg-[#1DB954]/[0.06] border border-[#1DB954]/20 rounded-xl p-4">
              <div className="text-[0.875rem] font-bold text-[#1DB954] mb-2">🤖 AI học liên tục</div>
              <p className="text-[0.875rem] text-[#9ca3af] leading-relaxed">
                Mô hình được huấn luyện từ dữ liệu ẩn danh của hàng nghìn HKD Việt Nam — ước tính doanh thu ngày càng chính xác theo thời gian.
              </p>
            </div>

            {/* Quick summary for current selection */}
            <div className="bg-white border border-[#e5e7eb] rounded-xl p-4 space-y-2.5">
              <div className="text-[0.8rem] font-black text-[#444] uppercase tracking-widest">Tóm tắt lựa chọn</div>
              {[
                { label:'Doanh thu',   val: fmt(revenue) + '/năm',      color:'#E8381A' },
                { label:'Phương pháp', val: isExempt ? 'Miễn thuế' : taxMethod === 'khoan' ? 'Khoán' : 'Lợi nhuận', color:'#F5A623' },
                { label:'Thiết bị',    val: `${devices} POS + ${displays} màn hình`, color:'#aaa' },
                { label:'Nhân viên',   val: isExempt ? '–' : `${employees} người · ${empPrice > 0 ? `+${empPrice}K/th` : '1 miễn phí'}`, color:'#6496ff' },
                { label:'eInvoice',    val: isExempt ? 'Không cần' : `${freeQty} free/tháng`, color:'#1DB954' },
                { label:'Giá / tháng', val: isFree ? 'Miễn phí' : `${totalPrice}K`, color: isFree ? '#1DB954' : '#F5F0E8' },
              ].map(r => (
                <div key={r.label} className="flex justify-between text-[0.875rem]">
                  <span className="text-[#9ca3af]">{r.label}</span>
                  <span className="font-bold" style={{ color: r.color }}>{r.val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
    </div>
  )
}