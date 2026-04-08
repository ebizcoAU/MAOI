// src/components/Testimonials.tsx
// Mobile: stacked single column, shorter quote visible
// Desktop: 3-column grid, full quotes
'use client'
const testimonials = [
  { initials: 'ML', name: 'Chị Mỹ Linh', role: 'Sạp thịt — Chợ Bến Thành, TP.HCM',
    text: 'Tui bán thịt chợ 20 năm nay. Từ hồi dùng Má ơi, chỉ cần nói là xong. Không cần mở điện thoại, không cần gõ gì hết. Con tui cài cho một buổi là chạy được.',
    color: '#0F7B6C' },
  { initials: 'VH', name: 'Anh Văn Hùng', role: 'Chủ nhà hàng — Quận 3, TP.HCM',
    text: 'Nhà hàng mình 8 bàn, 2 tablet phục vụ, 1 Android TV Box làm màn hình bếp. Cắm vào TV cũ là chạy luôn. Tiết kiệm hơn 20 triệu so với mua màn hình KDS riêng.',
    color: '#d97706' },
  { initials: 'TN', name: 'Cô Thanh Nga', role: 'Tạp hóa — Đà Nẵng',
    text: 'Tạp hoá cả ngàn mặt hàng. Dùng camera quét mã vạch, cuối tháng xuất báo cáo thuế luôn — không cần kế toán, tiết kiệm 1.5 triệu mỗi tháng.',
    color: '#7c3aed' },
]

export default function Testimonials() {
  return (
    <section id="reviews" className="py-section-half px-page bg-white">
      <div className="max-w-[1100px] mx-auto">
        <div className="text-center max-w-[500px] mx-auto reveal mb-10">
          <p className="text-[12px] font-black tracking-[0.15em] uppercase text-[#0F7B6C] mb-3">
            Khách hàng nói gì
          </p>
          <h2 className="font-sans font-black text-[clamp(1.8rem,3.5vw,2.9rem)] tracking-tight leading-tight text-[#1a1a1a]">
            Được tin dùng bởi{' '}
            <span className="font-display font-normal italic text-[#0F7B6C]">tiểu thương</span>{' '}
            khắp Việt Nam
          </h2>
        </div>

        {/* Mobile: show only first 2. Desktop: all 3. AU pattern: md:grid-cols-3 */}
        <div className="grid md:grid-cols-3 gap-5 reveal">
          {testimonials.map((t, i) => (
            <div key={t.name}
              className={`bg-[#fafaf9] border border-[#e5e7eb] rounded-2xl p-6
                         hover:border-[#c5e8e3] transition-colors
                         ${i === 2 ? 'hidden md:block' : ''}`}>
              <div className="text-[#F59E0B] text-xs tracking-[2px] mb-3">★★★★★</div>
              <p className="text-[1rem] text-[#374151] leading-relaxed font-light italic mb-5">
                "{t.text}"
              </p>
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full flex items-center justify-center font-black text-[0.8rem] flex-shrink-0 text-white"
                  style={{ background: t.color }}>
                  {t.initials}
                </div>
                <div>
                  <div className="text-[0.875rem] font-bold text-[#1a1a1a]">{t.name}</div>
                  <div className="text-[0.8rem] text-[#9ca3af] mt-0.5">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}