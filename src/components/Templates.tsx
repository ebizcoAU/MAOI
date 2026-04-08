const templates = [
  {
    icon: '☕',
    img: '/images/template-counter.jpg',
    name: 'Quầy Bán (Counter)',
    type: 'F&B · Quán ăn · Vỉa hè',
    desc: 'Lưới 4×3 nhanh, bảng đơn hàng tích hợp, thanh toán TM/TK/Nợ.',
    features: ['Phở, bánh mì, bún riêu', 'Quán cà phê, trà sữa', 'Hàng rong, sạp chợ'],
  },
  {
    icon: '🍽️',
    img: '/images/template-table.jpg',
    name: 'Bàn Ăn (Table)',
    type: 'Nhà hàng · Quán nhậu',
    desc: 'Sơ đồ bàn trực quan, gửi bếp thời gian thực, màn hình bếp riêng.',
    features: ['Nhà hàng, quán nhậu', 'Màn hình bếp 2–12 thiết bị', 'In bill, tách bàn'],
  },
  {
    icon: '🏪',
    img: '/images/template-retail.jpg',
    name: 'Bán Lẻ (Retail)',
    type: 'Cửa hàng · Tạp hóa',
    desc: 'Quét mã vạch, tìm kiếm theo SKU, theo dõi tồn kho tự động.',
    features: ['Tạp hóa, siêu thị mini', 'Quét barcode EAN-13', 'Xuất hóa đơn VAT'],
  },
  {
    icon: '✂️',
    img: '/images/template-service.jpg',
    name: 'Dịch Vụ (Service)',
    type: 'Spa · Sửa chữa · Giáo dục',
    desc: 'Lịch đặt hẹn, quản lý khách theo buổi, phát sinh dịch vụ thêm.',
    features: ['Tiệm tóc, nail, spa', 'Sửa xe, điện tử', 'Trung tâm dạy học'],
  },
  {
    icon: '🏨',
    img: '/images/template-rental.jpg',
    name: 'Cho Thuê (Rental)',
    type: 'Khách sạn · Nhà trọ',
    desc: 'Lưới phòng màu sắc, tính tiền điện/nước, check-in/check-out.',
    features: ['Khách sạn mini, motel', 'Nhà trọ, phòng thuê', 'Bảng tỷ lệ lấp đầy'],
  },
]

export default function Templates() {
  return (
    <section id="features" className="py-section-half px-page bg-[#fafaf9]">
      <div className="text-center max-w-2xl mx-auto mb-14 reveal">
        <p className="text-xs font-bold tracking-[0.13em] uppercase text-[#0F7B6C] mb-3">
          Phù hợp mọi ngành nghề
        </p>
        <h2 className="font-sans font-black text-[clamp(2rem,3.5vw,3rem)] tracking-tight leading-tight mb-4">
          5 giao diện — mỗi ngành một kiểu
        </h2>
        <p className="text-[#6b7280] font-light leading-relaxed">
          Mỗi mẫu được thiết kế riêng cho thói quen và quy trình bán hàng đặc thù — từ quán ăn đến nhà trọ.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 max-w-[1100px] mx-auto reveal">
        {templates.map((t) => (
          <div
            key={t.name}
            className="group bg-white border border-[#e5e7eb] rounded-2xl
                       hover:-translate-y-1 hover:border-[#0F7B6C]/30
                       transition-all duration-200 relative overflow-hidden"
          >
            {/* Template photo */}
            <div className="relative h-[130px] overflow-hidden">
              <img
                src={t.img}
                alt={t.name}
                className="w-full h-full object-cover brightness-[0.85]
                           group-hover:brightness-[1.0] group-hover:scale-105
                           transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C]/90 via-transparent to-transparent" />
              {/* Top accent line on hover */}
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#0F7B6C]
                              opacity-0 group-hover:opacity-100 transition-opacity" />
              {/* Icon badge over photo */}
              <div className="absolute bottom-3 left-4 text-2xl">{t.icon}</div>
            </div>

            <div className="p-5">
              <div className="font-sans font-black text-[1rem] mb-1">{t.name}</div>
              <div className="text-[0.75rem] text-[#0F7B6C] font-semibold uppercase tracking-wide mb-2.5">
                {t.type}
              </div>
              <p className="text-[0.875rem] text-[#6b7280] leading-relaxed font-light mb-3">{t.desc}</p>
              <ul className="space-y-1">
                {t.features.map((f) => (
                  <li key={f} className="flex items-center gap-1.5 text-[0.875rem] text-[#6b7280]">
                    <span className="text-[#1DB954] font-bold text-xs">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}