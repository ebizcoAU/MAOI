const features = [
  {
    icon: '🎤',
    iconBg: 'bg-[#0F7B6C]/10 border-[#0F7B6C]/20',
    title: 'Giọng nói AI (Từ đánh thức)',
    desc:  'Nói "Má ơi" (hoặc tên tùy chỉnh) để bắt đầu. AI GPT-4o tự phân tích món, số lượng, giá và phương thức thanh toán.',
  },
  {
    icon: '📊',
    iconBg: 'bg-[#1DB954]/10 border-[#1DB954]/20',
    title: 'Sổ sách theo dòng thời gian',
    desc:  'Xem lại mọi giao dịch theo ngày, lọc bán/mua/thuế. Tổng kết hàng tháng tự động: doanh thu, chi phí, lãi ròng.',
  },
  {
    icon: '👥',
    iconBg: 'bg-[#F59E0B]/10 border-[#F5A623]/20',
    title: 'Quản lý nhân viên và lương bổng',
    desc:  'Quản lý nhân viên, phân ca, tính lương tự động theo giờ hoặc tháng. Theo dõi ngày nghỉ phép, nghỉ bệnh, nửa ngày. Tính KPI tự động dựa trên chuyên cần — đi đủ thưởng, nghỉ nhiều trừ. Xuất bảng lương và báo cáo nhân sự hàng tháng.',
  },
  {
    icon: '💸',
    iconBg: 'bg-[#0F7B6C]/10 border-[#0F7B6C]/20',
    title: 'Quản lý công nợ',
    desc:  'Theo dõi khách mua chịu, nhà cung cấp chưa trả. Nhắc nợ tự động, lịch sử chi tiết từng đối tượng.',
  },
  {
    icon: '📋',
    iconBg: 'bg-[#1DB954]/10 border-[#1DB954]/20',
    title: 'Hồ sơ thuế & QR Thanh tra',
    desc:  'Xuất báo cáo thuế đúng chuẩn. Tạo mã QR để thanh tra quét và xem tóm tắt — không lộ dữ liệu nội bộ.',
  },
  {
    icon: '📷',
    iconBg: 'bg-[#F59E0B]/10 border-[#F5A623]/20',
    title: 'Quét QR & Chụp hóa đơn',
    desc:  'Quét mã vạch sản phẩm (EAN-13), chụp hóa đơn nhà cung cấp bằng camera để OCR tự nhập số liệu.',
  },
]

export default function Features() {
  return (
    <section id="tinh-nang" className="py-section-half px-page bg-white">
      <div className="text-center max-w-[560px] mx-auto reveal mb-10">
        <p className="text-xs font-bold tracking-[0.13em] uppercase text-[#0F7B6C] mb-3">
          Đầy đủ tính năng
        </p>
        <h2 className="font-sans font-black text-[clamp(2rem,3.5vw,3rem)] tracking-tight leading-tight">
          Mọi thứ một tiểu thương cần
        </h2>
      </div>

      <div
        className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#e5e7eb]
                   border border-[#e5e7eb] rounded-2xl overflow-hidden
                   max-w-[1100px] mx-auto mt-14 reveal"
      >
        {features.map((f) => (
          <div
            key={f.title}
            className="group bg-white hover:bg-[#f0fdf9] p-6 md:p-10 relative transition-colors"
          >
            <div
              className="absolute top-0 left-0 right-0 h-0.5
                         bg-gradient-to-r from-[#0F7B6C] to-transparent
                         opacity-0 group-hover:opacity-100 transition-opacity"
            />
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl
                            border mb-5 ${f.iconBg}`}>
              {f.icon}
            </div>
            <div className="font-sans font-semibold text-base mb-2">{f.title}</div>
            <p className="text-[1rem] text-[#6b7280] leading-relaxed font-light">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}