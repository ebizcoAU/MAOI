// src/components/MultiBusiness.tsx
const features = [
  { icon: '⭐', color: '#F5A623', title: 'Một tài khoản, nhiều cửa hàng', desc: 'Đăng nhập một lần bằng CCCD, quản lý tất cả cơ sở — không cần nhiều app hay nhiều tài khoản.' },
  { icon: '🔀', color: '#E8381A', title: 'Chuyển đổi nhanh giữa cơ sở', desc: 'Chạm vào tên cửa hàng để chuyển ngay. Sổ sách, giao dịch và báo cáo tự động tách biệt.' },
  { icon: '📊', color: '#1DB954', title: 'Báo cáo tổng hợp toàn HKD', desc: 'Xem tổng doanh thu và lợi nhuận của toàn bộ cơ sở kinh doanh trong một màn hình duy nhất.' },
  { icon: '🧾', color: '#6496ff', title: 'Kê khai thuế độc lập mỗi cơ sở', desc: 'Mỗi cửa hàng có mã ngành VSIC và phương pháp tính thuế riêng — khoán hoặc lợi nhuận.' },
  { icon: '📍', color: '#a78bfa', title: 'Nhiều địa điểm, nhiều ngành nghề', desc: 'Quán phở + tạp hóa + nhà trọ — tất cả dưới cùng một chủ HKD, đúng quy định pháp luật.' },
  { icon: '🔒', color: '#00b4d8', title: 'Dữ liệu CCCD xác thực', desc: 'Thông tin chủ HKD được xác thực qua CCCD chip, không thể giả mạo hay thay đổi tuỳ tiện.' },
]

const bizTypes = [
  { icon: '🍜', name: 'Quán Phở Bà Năm', type: 'F&B', tax: 'Khoán', color: '#F5A623' },
  { icon: '🏪', name: 'Tạp Hóa Gia Đình', type: 'Bán lẻ', tax: 'Miễn thuế', color: '#1DB954' },
  { icon: '🏨', name: 'Nhà Trọ Quận 9', type: 'Cho thuê', tax: 'Lợi nhuận', color: '#6496ff' },
]

export default function MultiBusiness() {
  return (
    <section id="multi" className="py-section-half px-page bg-[#fafaf9]">
      <div className="max-w-[1100px] mx-auto">
        <div className="text-center max-w-[560px] mx-auto reveal mb-14">
          <p className="text-xs font-bold tracking-[0.13em] uppercase text-[#0F7B6C] mb-3">Quản lý đa cơ sở</p>
          <h2 className="font-sans font-black text-[clamp(2rem,3.5vw,3rem)] tracking-tight leading-tight mb-4">
            Nhiều cửa hàng,<br />một Hộ Kinh Doanh
          </h2>
          <p className="text-[#6b7280] font-light leading-relaxed">
            Chủ HKD đăng ký nhiều cơ sở kinh doanh dưới cùng một tài khoản CCCD — mỗi cơ sở hoạt động và kê khai thuế độc lập.
          </p>
        </div>

        {/* Example businesses strip */}
        <div className="flex flex-col sm:flex-row gap-3 max-w-[700px] mx-auto mb-10 reveal">
          {bizTypes.map((b, i) => (
            <div key={b.name} className={`flex-1 bg-white border rounded-2xl p-5 ${i === 0 ? 'border-[#F5A623]/35' : 'border-[#e5e7eb]'}`}>
              <div className="text-2xl mb-2">{b.icon}</div>
              <div className="font-bold text-[1.05rem] mb-1">{b.name}</div>
              <div className="flex gap-1.5 flex-wrap">
                <span className="text-[0.8rem] font-bold px-2 py-0.5 rounded-full border text-[#9ca3af] border-white/10">{b.type}</span>
                <span className="text-[0.8rem] font-bold px-2 py-0.5 rounded-full border" style={{ color: b.color, borderColor: `${b.color}30`, background: `${b.color}10` }}>{b.tax}</span>
                {i === 0 && <span className="text-[0.8rem] font-bold px-2 py-0.5 rounded-full bg-[#F59E0B]/10 border border-[#F5A623]/25 text-[#d97706]">★ Chính</span>}
              </div>
            </div>
          ))}
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 reveal">
          {features.map(f => (
            <div key={f.title}
              className="group bg-white border border-[#e5e7eb] rounded-2xl p-6 hover:-translate-y-0.5 hover:border-opacity-30 transition-all duration-200 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background: `linear-gradient(to right, ${f.color}, transparent)` }} />
              <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl mb-4 border"
                style={{ background: `${f.color}15`, borderColor: `${f.color}30` }}>
                {f.icon}
              </div>
              <div className="font-bold text-[1rem] mb-2">{f.title}</div>
              <p className="text-[0.8rem] text-[#6b7280] font-light leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 bg-[#0F7B6C]/[0.05] border border-[#0F7B6C]/15 rounded-xl px-5 py-4 text-center reveal">
          <span className="text-[0.8rem] text-[#6b7280]">
            ⚖️ Theo quy định: một cá nhân có thể đăng ký nhiều HKD tại các địa chỉ khác nhau.
            Mỗi HKD kê khai và nộp thuế độc lập theo địa điểm kinh doanh.
          </span>
        </div>
      </div>
    </section>
  )
}