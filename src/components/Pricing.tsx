// src/components/Pricing.tsx
// ─────────────────────────────────────────────────────────────────────────────
// 6-tier pricing structure based on revenue brackets.
// Tiers 1–3: flat monthly fee.
// Tiers 4–6: percentage of annual revenue, billed monthly.
//
// Staff limit formula: owner + floor(Revenue_ceiling / 3 / 100M)
// Device limit: staff + 1
// Min wage basis: 100M VND/year (2026)
// ─────────────────────────────────────────────────────────────────────────────

import Link from 'next/link'

// ─── Tier data ────────────────────────────────────────────────────────────────

const flatTiers = [
  {
    number: '01',
    name: 'Miễn Phí',
    revenue: '≤ 500 triệu / năm',
    price: '0đ',
    priceNote: 'Miễn phí 1 năm đầu',
    thereafter: 'Từ năm 2: 100K/tháng',
    maxStaff: 2,
    maxDevices: 2,
    staffLabel: 'Chủ + 1 nhân viên',
    color: '#1DB954',
    badge: 'Dành cho tiểu thương nhỏ',
    featured: false,
    erp: false,
    vip: false,
    edge: false,
    features: [
      '2 thiết bị · 2 tài khoản',
      'Giọng nói AI — 100 lệnh/ngày',
      'Sổ sách & công nợ',
      'Kê khai thuế tháng / quý / năm',
      'Máy tính thuế HKD 2026',
      'Hóa đơn điện tử cơ bản',
      'Hỗ trợ qua email',
    ],
    cta: 'Bắt đầu miễn phí',
    ctaStyle: 'border border-[#e5e7eb] text-[#1a1a1a] hover:bg-[#f3f4f6]',
  },
  {
    number: '02',
    name: 'Cơ Bản',
    revenue: '> 500 triệu – 1 tỷ / năm',
    price: '199K',
    priceNote: '/tháng',
    thereafter: null,
    maxStaff: 3,
    maxDevices: 4,
    staffLabel: 'Chủ + 2 nhân viên',
    color: '#F5A623',
    badge: '3 tháng miễn phí',
    featured: false,
    erp: false,
    vip: false,
    edge: false,
    features: [
      '4 thiết bị · 3 tài khoản',
      'Giọng nói AI không giới hạn',
      'Mua Hàng IVR — ghi chi phí giọng nói',
      'So sánh PP khoán vs lợi nhuận',
      'Quyết toán TNCN cuối năm',
      'Hóa đơn điện tử đầy đủ',
      'Nhân sự & lương — tối đa 2 người',
      'Hỗ trợ ưu tiên',
    ],
    cta: 'Dùng thử 3 tháng miễn phí',
    ctaStyle: 'bg-[#F5A623] border-[#F5A623] text-white hover:opacity-90',
  },
  {
    number: '03',
    name: 'Kinh Doanh',
    revenue: '> 1 tỷ – 3 tỷ / năm',
    price: '499K',
    priceNote: '/tháng',
    thereafter: null,
    maxStaff: 6,
    maxDevices: 7,
    staffLabel: 'Chủ + 5 nhân viên',
    color: '#0F7B6C',
    badge: 'Phổ biến nhất',
    featured: true,
    erp: true,
    erpPrice: '899K/tháng',
    vip: false,
    edge: true,
    features: [
      '7 thiết bị · 6 tài khoản',
      'Tất cả tính năng Cơ Bản',
      'Nhân sự & lương — tối đa 5 người',
      'Đa cơ sở kinh doanh',
      'Menu kỹ thuật số QR',
      'Màn hình bếp (KDS)',
      'Quick Receipts',
      'MAOI ERP tuỳ chọn: +400K/tháng',
    ],
    cta: 'Dùng thử 3 tháng miễn phí',
    ctaStyle: 'bg-[#0F7B6C] border-[#0F7B6C] text-white hover:opacity-90',
  },
]

const percentTiers = [
  {
    number: '04',
    name: 'Mở Rộng',
    revenueRange: '> 3 tỷ – 5 tỷ',
    revenueUnit: '/năm',
    rate: 0.01,       // 1.0%
    rateLabel: '1,0%',
    exampleRevenue: '4 tỷ',
    exampleMonthly: '3,3Tr',
    maxStaff: 12,
    maxDevices: 13,
    staffLabel: 'Chủ + 11 nhân viên',
    color: '#6496ff',
    erp: true,
    vip: true,
    edge: true,
    features: [
      '13 thiết bị · 12 tài khoản',
      'Tất cả tính năng Kinh Doanh',
      'MAOI ERP — bao gồm',
      'VIP support — phản hồi trong 2 giờ',
      'Edge Computer bắt buộc',
      'Triển khai & đào tạo tại chỗ',
    ],
    cta: 'Liên hệ tư vấn',
    ctaStyle: 'border border-[#6496ff] text-[#6496ff] hover:bg-[#6496ff]/5',
  },
  {
    number: '05',
    name: 'Cao Cấp',
    revenueRange: '> 5 tỷ – 10 tỷ',
    revenueUnit: '/năm',
    rate: 0.015,       // 1.5%
    rateLabel: '1,5%',
    exampleRevenue: '7 tỷ',
    exampleMonthly: '8,75Tr',
    maxStaff: 20,
    maxDevices: 21,
    staffLabel: 'Chủ + 19 nhân viên',
    color: '#a78bfa',
    erp: true,
    vip: true,
    edge: true,
    features: [
      '21 thiết bị · 20 tài khoản',
      'Tất cả tính năng Mở Rộng',
      'MAOI ERP — bao gồm',
      'VIP support + dedicated account manager',
      'Edge Computer bắt buộc',
      'SLA 99.9% uptime',
    ],
    cta: 'Liên hệ tư vấn',
    ctaStyle: 'border border-[#a78bfa] text-[#a78bfa] hover:bg-[#a78bfa]/5',
  },
  {
    number: '06',
    name: 'Doanh Nghiệp',
    revenueRange: '> 10 tỷ – 50 tỷ',
    revenueUnit: '/năm',
    rate: 0.02,       // 2.0%
    rateLabel: '2,0%',
    exampleRevenue: '20 tỷ',
    exampleMonthly: '33.3Tr',
    maxMonthly: 30,    // cap at 30M/month
    maxStaff: 32,
    maxDevices: 33,
    staffLabel: 'Chủ + 31 nhân viên',
    color: '#E8381A',
    erp: true,
    vip: true,
    edge: true,
    features: [
      '33 thiết bị · 32 tài khoản',
      'Tất cả tính năng Cao Cấp',
      'MAOI ERP — bao gồm',
      'VIP support + on-call hotline',
      'Edge Computer bắt buộc',
      'API riêng & tích hợp hệ thống',
      'Tối đa 30M/tháng dù doanh thu bao nhiêu',
    ],
    cta: 'Liên hệ tư vấn',
    ctaStyle: 'border border-[#E8381A] text-[#E8381A] hover:bg-[#E8381A]/5',
  },
]

// ─── Sub-components ───────────────────────────────────────────────────────────

function LimitBadge({ icon, label }: { icon: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1 bg-[#f3f4f6] rounded-lg px-2.5 py-1"
      style={{ fontSize: '13px', color: '#444' }}>
      <span>{icon}</span>
      <span className="font-semibold">{label}</span>
    </span>
  )
}

function FeaturePill({ label, color }: { label: string; color: string }) {
  return (
    <span className="inline-flex items-center rounded-full px-2.5 py-0.5 font-bold"
      style={{ fontSize: '13px', color, background: `${color}15`, border: `1px solid ${color}30` }}>
      {label}
    </span>
  )
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function Pricing() {
  return (
    <section id="pricing" className="py-section-half px-page bg-white">

      {/* ── Header ─────────────────────────────────────────────────────── */}
      <div className="text-center mb-12 reveal">
        <p className="text-xs font-bold tracking-[0.13em] uppercase text-[#0F7B6C] mb-3">Bảng giá</p>
        <h2 className="font-sans font-black text-[clamp(2rem,3.5vw,3rem)] tracking-tight leading-tight max-w-xl mx-auto mb-4">
          Minh bạch — không ràng buộc
        </h2>
        <p className="text-[#9ca3af] font-light max-w-lg mx-auto" style={{ fontSize: '17px' }}>
          Giá tự động phù hợp với quy mô doanh nghiệp của bạn.
          Số nhân viên và thiết bị tối đa được tính từ doanh thu khai báo.
        </p>
      </div>

      {/* ── How limits work ─────────────────────────────────────────────── */}
      <div className="max-w-[780px] mx-auto mb-14 bg-[#f9fafb] border border-[#e5e7eb] rounded-2xl p-6 reveal">
        <p className="font-bold mb-3" style={{ fontSize: '15px' }}>Cách tính giới hạn nhân viên & thiết bị</p>
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { icon: '💰', title: 'Doanh thu khai báo', desc: 'Bạn khai báo doanh thu hàng quý trong ứng dụng. Hệ thống tự xếp vào đúng gói.' },
            { icon: '👥', title: 'Nhân viên tối đa', desc: 'Tính từ ngân sách lương ≈ 1/3 doanh thu ÷ 100M lương tối thiểu/người/năm.' },
            { icon: '📱', title: 'Thiết bị tối đa', desc: 'Số nhân viên + 1 (thiết bị của chủ). Màn hình bếp tính trong hạn mức này.' },
          ].map(f => (
            <div key={f.title} className="flex gap-3">
              <span className="text-xl flex-shrink-0 mt-0.5">{f.icon}</span>
              <div>
                <p className="font-bold mb-1" style={{ fontSize: '14px' }}>{f.title}</p>
                <p className="text-[#777] font-light leading-relaxed" style={{ fontSize: '13px' }}>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Tiers 1–3: Flat fee cards ────────────────────────────────────── */}
      <div className="max-w-[1050px] mx-auto mb-6">
        <p className="font-bold tracking-[0.12em] uppercase text-[#9ca3af] mb-5 reveal"
          style={{ fontSize: '13px' }}>
          Gói phí cố định — Doanh thu dưới 3 tỷ
        </p>
        <div className="grid md:grid-cols-3 gap-5 reveal">
          {flatTiers.map((t) => (
            <div key={t.name}
              className={[
                'relative rounded-2xl p-6 text-left transition-all duration-200',
                'hover:-translate-y-1',
                t.featured
                  ? 'bg-white border-2 border-[#0F7B6C] shadow-[0_8px_32px_rgba(15,123,108,0.15)]'
                  : 'bg-white border border-[#e5e7eb]',
              ].join(' ')}
            >
              {t.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#0F7B6C] text-white
                                font-black px-3.5 py-1 rounded-full whitespace-nowrap uppercase tracking-widest"
                  style={{ fontSize: '11px' }}>
                  PHỔ BIẾN NHẤT
                </div>
              )}

              {/* Tier number + name */}
              <div className="flex items-center gap-2 mb-4">
                <span className="font-black text-white rounded-lg w-7 h-7 flex items-center justify-center flex-shrink-0"
                  style={{ fontSize: '12px', background: t.color }}>
                  {t.number}
                </span>
                <span className="font-black tracking-[0.12em] uppercase text-[#9ca3af]"
                  style={{ fontSize: '13px' }}>
                  {t.name}
                </span>
              </div>

              {/* Revenue range */}
              <p className="text-[#777] mb-3 font-light" style={{ fontSize: '14px' }}>
                Doanh thu {t.revenue}
              </p>

              {/* Price */}
              <div className="mb-1">
                <span className="font-black tracking-tight leading-none"
                  style={{ fontSize: '2.2rem', color: t.color }}>
                  {t.price}
                </span>
                <span className="text-[#9ca3af] ml-1" style={{ fontSize: '15px' }}>{t.priceNote}</span>
              </div>
              {t.thereafter && (
                <p className="text-[#9ca3af] italic mb-4" style={{ fontSize: '13px' }}>{t.thereafter}</p>
              )}
              {!t.thereafter && <div className="mb-4" />}

              {/* Badge */}
              <div className="mb-4">
                <FeaturePill label={`✓ ${t.badge}`} color={t.color} />
              </div>

              {/* Limits */}
              <div className="flex flex-wrap gap-2 mb-5">
                <LimitBadge icon="👥" label={t.staffLabel} />
                <LimitBadge icon="📱" label={`${t.maxDevices} thiết bị`} />
                {t.edge && <LimitBadge icon="🖥️" label="Edge Computer" />}
                {t.erp && <LimitBadge icon="📊" label="ERP tuỳ chọn" />}
              </div>

              {/* Features */}
              <ul className="space-y-2 mb-6">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2" style={{ fontSize: '15px', color: '#555' }}>
                    <span className="font-bold flex-shrink-0 mt-0.5" style={{ color: t.color }}>–</span>
                    {f}
                  </li>
                ))}
              </ul>

              <Link href="#"
                className={`block w-full text-center py-3 rounded-xl font-bold border transition-all ${t.ctaStyle}`}
                style={{ fontSize: '15px' }}>
                {t.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* ── Tiers 4–6: Percentage cards ─────────────────────────────────── */}
      <div className="max-w-[1050px] mx-auto mb-12">
        <p className="font-bold tracking-[0.12em] uppercase text-[#9ca3af] mb-2 reveal"
          style={{ fontSize: '13px' }}>
          Gói theo doanh thu — Doanh thu từ 3 tỷ trở lên
        </p>
        <p className="text-[#9ca3af] font-light mb-5 reveal" style={{ fontSize: '14px' }}>
          Giá tự động điều chỉnh theo doanh thu thực tế. Bao gồm MAOI ERP, VIP support và Edge Computer.
        </p>
        <div className="grid md:grid-cols-3 gap-5 reveal">
          {percentTiers.map((t) => (
            <div key={t.name}
              className="relative rounded-2xl p-6 text-left border border-[#e5e7eb] bg-white
                         transition-all duration-200 hover:-translate-y-1">

              {/* Tier number + name */}
              <div className="flex items-center gap-2 mb-4">
                <span className="font-black text-white rounded-lg w-7 h-7 flex items-center justify-center flex-shrink-0"
                  style={{ fontSize: '12px', background: t.color }}>
                  {t.number}
                </span>
                <span className="font-black tracking-[0.12em] uppercase text-[#9ca3af]"
                  style={{ fontSize: '13px' }}>
                  {t.name}
                </span>
              </div>

              {/* Revenue range */}
              <p className="text-[#777] mb-3 font-light" style={{ fontSize: '14px' }}>
                Doanh thu {t.revenueRange}{t.revenueUnit}
              </p>

              {/* Rate */}
              <div className="mb-1">
                <span className="font-black tracking-tight leading-none"
                  style={{ fontSize: '2.2rem', color: t.color }}>
                  {t.rateLabel}
                </span>
                <span className="text-[#9ca3af] ml-1" style={{ fontSize: '15px' }}>doanh thu / năm</span>
              </div>

              {/* Example calculation */}
              <div className="mb-4 bg-[#f9fafb] border border-[#e5e7eb] rounded-xl px-3 py-2.5">
                <p className="text-[#777]" style={{ fontSize: '13px' }}>
                  Ví dụ: DT {t.exampleRevenue} →{' '}
                  <span className="font-bold" style={{ color: t.color }}>~{t.exampleMonthly}/tháng</span>
                  {t.maxMonthly && (
                    <span className="text-[#9ca3af]"> · tối đa {t.maxMonthly}M/tháng</span>
                  )}
                </p>
              </div>

              {/* Included badges */}
              <div className="flex flex-wrap gap-1.5 mb-5">
                <LimitBadge icon="👥" label={t.staffLabel} />
                <LimitBadge icon="📱" label={`${t.maxDevices} thiết bị`} />
                <LimitBadge icon="📊" label="ERP bao gồm" />
                <LimitBadge icon="⭐" label="VIP support" />
                <LimitBadge icon="🖥️" label="Edge Computer" />
              </div>

              {/* Features */}
              <ul className="space-y-2 mb-6">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2" style={{ fontSize: '15px', color: '#555' }}>
                    <span className="font-bold flex-shrink-0 mt-0.5" style={{ color: t.color }}>–</span>
                    {f}
                  </li>
                ))}
              </ul>

              <a href="https://zalo.me/84412783132" target="_blank" rel="noopener noreferrer"
                className={`block w-full text-center py-3 rounded-xl font-bold border transition-all ${t.ctaStyle}`}
                style={{ fontSize: '15px' }}>
                {t.cta}
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* ── Summary comparison table ─────────────────────────────────────── */}
      <div className="max-w-[1050px] mx-auto mb-10 reveal">
        <p className="font-bold tracking-[0.12em] uppercase text-[#9ca3af] mb-4"
          style={{ fontSize: '13px' }}>
          So sánh tất cả gói
        </p>
        <div className="rounded-2xl overflow-hidden border border-[#e5e7eb] bg-white">
          {/* Header — white bg, dark text, clear contrast */}
          <div className="grid bg-[#f3f4f6] border-b-2 border-[#e5e7eb]"
            style={{ gridTemplateColumns: '2fr 1.4fr 0.8fr 0.8fr 1.2fr 1fr' }}>
            {['Gói', 'Doanh thu / năm', 'N.viên', 'T.bị', 'Giá', 'ERP · VIP'].map((h, i) => (
              <div key={h}
                className={`px-4 py-3.5 font-black uppercase tracking-wide text-[#1a1a1a]
                  ${i === 0 ? '' : 'text-center'}`}
                style={{ fontSize: '13px' }}>
                {h}
              </div>
            ))}
          </div>

          {/* Flat tiers */}
          {flatTiers.map((t, i) => (
            <div key={t.name}
              className={[
                'grid border-b border-[#f0f0f0]',
                t.featured ? 'bg-[#0F7B6C]/[0.04]' : 'bg-white',
              ].join(' ')}
              style={{ gridTemplateColumns: '2fr 1.4fr 0.8fr 0.8fr 1.2fr 1fr' }}>
              <div className="px-4 py-3.5 flex items-center gap-2.5">
                <span className="font-black text-white rounded-md w-6 h-6 flex items-center justify-center flex-shrink-0"
                  style={{ fontSize: '11px', background: t.color }}>
                  {t.number}
                </span>
                <span className="font-bold text-[#1a1a1a]" style={{ fontSize: '14px' }}>{t.name}</span>
                {t.featured && (
                  <span className="font-black" style={{ fontSize: '13px', color: '#0F7B6C' }}>★</span>
                )}
              </div>
              <div className="px-4 py-3.5 text-center text-[#555] font-light" style={{ fontSize: '13px' }}>
                {t.revenue.replace(' / năm', '')}
              </div>
              <div className="px-4 py-3.5 text-center font-black" style={{ fontSize: '15px', color: t.color }}>
                {t.maxStaff}
              </div>
              <div className="px-4 py-3.5 text-center font-black" style={{ fontSize: '15px', color: t.color }}>
                {t.maxDevices}
              </div>
              <div className="px-4 py-3.5 text-center font-bold text-[#1a1a1a]" style={{ fontSize: '14px' }}>
                {t.number === '01' ? 'Miễn phí' : `${t.price}${t.priceNote}`}
              </div>
              <div className="px-4 py-3.5 text-center" style={{ fontSize: '13px', color: t.erp ? '#0F7B6C' : '#bbb' }}>
                {t.erp ? 'ERP+' : '–'}
              </div>
            </div>
          ))}

          {/* Percent tiers */}
          {percentTiers.map((t, i) => (
            <div key={t.name}
              className={[
                'grid',
                i < percentTiers.length - 1 ? 'border-b border-[#f0f0f0]' : '',
                'bg-white',
              ].join(' ')}
              style={{ gridTemplateColumns: '2fr 1.4fr 0.8fr 0.8fr 1.2fr 1fr' }}>
              <div className="px-4 py-3.5 flex items-center gap-2.5">
                <span className="font-black text-white rounded-md w-6 h-6 flex items-center justify-center flex-shrink-0"
                  style={{ fontSize: '11px', background: t.color }}>
                  {t.number}
                </span>
                <span className="font-bold text-[#1a1a1a]" style={{ fontSize: '14px' }}>{t.name}</span>
              </div>
              <div className="px-4 py-3.5 text-center text-[#555] font-light" style={{ fontSize: '13px' }}>
                {t.revenueRange}
              </div>
              <div className="px-4 py-3.5 text-center font-black" style={{ fontSize: '15px', color: t.color }}>
                {t.maxStaff}
              </div>
              <div className="px-4 py-3.5 text-center font-black" style={{ fontSize: '15px', color: t.color }}>
                {t.maxDevices}
              </div>
              <div className="px-4 py-3.5 text-center font-black" style={{ fontSize: '14px', color: t.color }}>
                {t.rateLabel} DT
              </div>
              <div className="px-4 py-3.5 text-center font-bold" style={{ fontSize: '13px', color: '#0F7B6C' }}>
                ERP + VIP
              </div>
            </div>
          ))}
        </div>
        <p className="text-[#9ca3af] mt-2.5 font-light" style={{ fontSize: '13px' }}>
          * Gói 04–06 yêu cầu Edge Computer (thiết bị riêng, liên hệ để báo giá). Tối đa 30M/tháng cho gói Doanh Nghiệp.
        </p>
      </div>

      {/* ── Bottom note ──────────────────────────────────────────────────── */}
      <p className="text-[#9ca3af] text-center mt-4 reveal" style={{ fontSize: '14px' }}>
        Tất cả gói bao gồm máy tính thuế 2026, cập nhật pháp lý tự động và offline 100%.
        Không phí ẩn. Huỷ bất kỳ lúc nào.
      </p>
    </section>
  )
}