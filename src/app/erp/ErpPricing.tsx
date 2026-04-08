import Link from 'next/link'

const plans = [
  {
    name: 'MAOI BIZ',
    subtitle: 'HKD chuyển đổi · Dưới 3 tỷ',
    price: 'Từ 599K',
    unit: '/tháng',
    color: '#0F7B6C',
    colorLight: '#e8f5f3',
    colorBorder: '#c5e8e3',
    featured: false,
    note: 'Tích hợp vào gói Kinh Doanh MAOI POS',
    features: [
      'HĐGTGT dual-mode B2B tại quầy',
      'OTP eSign — không cần USB token',
      'Kế toán TT133 cơ bản',
      '01/GTGT tổng hợp tự động',
      'Tất cả tính năng MAOI POS',
      'LAN server + offline-first',
    ],
    cta: 'Bắt đầu với MAOI BIZ',
    ctaStyle: 'border border-[#0F7B6C] text-[#0F7B6C] hover:bg-[#0F7B6C] hover:text-white',
  },
  {
    name: 'MAOI ERP',
    subtitle: 'Doanh nghiệp đã chuyển · Trên 3 tỷ',
    price: 'Từ 1.2Tr',
    unit: '/tháng',
    color: '#F5A623',
    colorLight: '#1a1200',
    colorBorder: 'rgba(245,166,35,0.3)',
    featured: true,
    note: 'Bao gồm kế toán đầy đủ TT133/TT200',
    features: [
      'Tất cả tính năng MAOI BIZ',
      'Kế toán TT133 / TT200 đầy đủ',
      'Sổ cái Nợ/Có · Tài khoản 111-811',
      'Báo cáo P&L · Balance Sheet',
      'Nhân sự BHXH · Quyết toán TNCN',
      'MAOI Make / Farm (nếu cần)',
      'API tích hợp hệ thống',
      'Triển khai & đào tạo tại chỗ',
    ],
    cta: 'Liên hệ tư vấn ERP',
    ctaStyle: 'bg-[#F5A623] text-black font-black hover:opacity-90',
  },
  {
    name: 'MAOI Enterprise',
    subtitle: 'Chuỗi · Nhiều chi nhánh',
    price: 'Theo nhu cầu',
    unit: '',
    color: '#6496ff',
    colorLight: 'rgba(100,150,255,0.08)',
    colorBorder: 'rgba(100,150,255,0.2)',
    featured: false,
    note: 'SLA 99.9% · Triển khai tận nơi',
    features: [
      'Tất cả tính năng MAOI ERP',
      'Multi-tenant (nhiều chi nhánh)',
      'Consolidation báo cáo toàn hệ thống',
      'Custom workflow theo ngành',
      'Tích hợp ngân hàng / cổng thanh toán',
      'SLA 99.9% · Hotline 24/7',
    ],
    cta: 'Liên hệ Enterprise',
    ctaStyle: 'border border-[#6496ff] text-[#6496ff] hover:bg-[#6496ff] hover:text-white',
  },
]

export default function ErpPricing() {
  return (
    <section id="erp-pricing" className="py-section-half px-page bg-[#0D0D0D] text-white">
      <div className="max-w-[1100px] mx-auto">
        <div className="text-center max-w-[500px] mx-auto reveal mb-12">
          <p className="text-[0.7rem] font-black tracking-[0.14em] uppercase text-[#F5A623] mb-3">
            Bảng giá ERP
          </p>
          <h2 className="font-sans font-black text-[clamp(2rem,3.5vw,3rem)] tracking-tight leading-tight">
            Giá theo quy mô doanh nghiệp
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-4 reveal">
          {plans.map((p) => (
            <div key={p.name}
              className={`rounded-2xl p-7 transition-all border ${
                p.featured
                  ? 'bg-[#111500]'
                  : 'bg-[#111]'
              }`}
              style={{ borderColor: p.colorBorder }}>
              {p.featured && (
                <div className="absolute -mt-10 left-1/2 -translate-x-1/2 bg-[#F5A623] text-black text-[0.65rem] font-black px-3 py-1 rounded-full tracking-widest uppercase">
                  PHỔ BIẾN NHẤT
                </div>
              )}

              <div className="text-[0.7rem] font-black tracking-[0.12em] uppercase mb-1"
                style={{ color: p.color }}>{p.name}</div>
              <div className="text-[0.75rem] text-[#555] mb-5">{p.subtitle}</div>

              <div className="font-sans font-black text-[2rem] tracking-tight leading-none mb-1"
                style={{ color: p.color }}>
                {p.price}
                <span className="text-[0.8rem] font-normal text-[#555]">{p.unit}</span>
              </div>
              <div className="text-[0.72rem] text-[#444] mb-6 italic">{p.note}</div>

              <ul className="space-y-2 mb-8">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[0.8rem] text-[#888]">
                    <span className="font-bold flex-shrink-0 mt-0.5" style={{ color: p.color }}>–</span>
                    {f}
                  </li>
                ))}
              </ul>

              <Link href="/lien-he"
                className={`block w-full text-center py-3 rounded-xl font-bold text-[0.85rem] transition-all ${p.ctaStyle}`}>
                {p.cta}
              </Link>
            </div>
          ))}
        </div>

        <p className="text-center text-[#444] text-[0.75rem] mt-6 reveal">
          Tất cả gói ERP bao gồm cập nhật pháp lý tự động khi luật thay đổi.
          Không phí ẩn. Dữ liệu thuộc về bạn — xuất bất kỳ lúc nào.
        </p>
      </div>
    </section>
  )
}
