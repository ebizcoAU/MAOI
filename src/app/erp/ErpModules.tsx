const modules = [
  {
    icon: '⚡',
    color: '#F5A623',
    bg: 'rgba(245,166,35,0.08)',
    border: 'rgba(245,166,35,0.2)',
    title: 'Dual-Mode Invoice Engine',
    desc: 'Một câu hỏi tại quầy → B2C phát MTT 10 giây, B2B phát HĐGTGT 45 giây. Hủy MTT → phát lại HĐGTGT. Độc quyền — không đối thủ nào có.',
    tag: 'HĐGTGT B2B',
  },
  {
    icon: '🔏',
    color: '#0F7B6C',
    bg: 'rgba(15,123,108,0.08)',
    border: 'rgba(15,123,108,0.2)',
    title: 'OTP eSign — Không cần USB',
    desc: 'Ký số qua OTP điện thoại — không cần USB token. Cloud CA qua EasyInvoice (Softdreams). Giải pháp cho doanh nghiệp ngại token truyền thống.',
    tag: 'eSign',
  },
  {
    icon: '📊',
    color: '#2563eb',
    bg: 'rgba(37,99,235,0.08)',
    border: 'rgba(37,99,235,0.2)',
    title: 'Kế toán TT133 / TT200',
    desc: 'Sổ cái đầy đủ (Nợ/Có). VAT đầu vào + ra tự động. 01/GTGT tổng hợp cuối quý tự động. Tài khoản kế toán từ 111–811.',
    tag: 'TT133',
  },
  {
    icon: '📋',
    color: '#7c3aed',
    bg: 'rgba(124,58,237,0.08)',
    border: 'rgba(124,58,237,0.2)',
    title: 'Nhân sự & BHXH đầy đủ',
    desc: 'Phân ca, chấm công, tính lương theo giờ/tháng. KPI chuyên cần. BHXH/BHYT tự động. Quyết toán TNCN. Đăng ký BHXH lần đầu.',
    tag: 'BHXH',
  },
  {
    icon: '🏭',
    color: '#d97706',
    bg: 'rgba(217,119,6,0.08)',
    border: 'rgba(217,119,6,0.2)',
    title: 'MAOI Make — Xưởng sản xuất',
    desc: 'BOM (Bill of Materials) · Chi phí sản xuất · VAT đầu vào NVL tự động vào 01/GTGT. Xưởng may, gia công, chế biến thực phẩm.',
    tag: 'SX',
  },
  {
    icon: '🌾',
    color: '#15803d',
    bg: 'rgba(21,128,61,0.08)',
    border: 'rgba(21,128,61,0.2)',
    title: 'MAOI Farm — Nông nghiệp & HTX',
    desc: 'Lô hàng · Cân · Phân loại · Chuỗi VAT nông sản. LAN server cho vùng nông thôn mất mạng. GDT kiểm toán chuỗi cung ứng đầy đủ.',
    tag: 'Nông nghiệp',
  },
  {
    icon: '📈',
    color: '#dc2626',
    bg: 'rgba(220,38,38,0.08)',
    border: 'rgba(220,38,38,0.2)',
    title: 'Báo cáo Tài chính',
    desc: 'P&L (Kết quả kinh doanh) · Balance Sheet (Bảng cân đối kế toán) · Cash Flow. Xuất PDF gửi kiểm toán. Cập nhật theo Thông tư mới nhất.',
    tag: 'Báo cáo',
  },
  {
    icon: '📡',
    color: '#0F7B6C',
    bg: 'rgba(15,123,108,0.08)',
    border: 'rgba(15,123,108,0.2)',
    title: 'LAN Server 32 thiết bị',
    desc: 'Offline-first không thay đổi. Edge Server Android mini. 32 thiết bị đồng thời. Cloud chỉ là lớp sync — không phụ thuộc internet.',
    tag: 'LAN',
  },
  {
    icon: '🔄',
    color: '#555',
    bg: 'rgba(0,0,0,0.04)',
    border: 'rgba(0,0,0,0.1)',
    title: 'Nâng cấp không gián đoạn',
    desc: 'HKD → Công ty bằng một cú chạm. Lịch sử giao dịch, khách hàng, NCC giữ nguyên. Không phải dự án IT, không mất dữ liệu.',
    tag: 'Migration',
  },
]

export default function ErpModules() {
  return (
    <section className="py-section-half px-page bg-[#0D0D0D] text-white">
      <div className="max-w-[1100px] mx-auto">
        <div className="text-center max-w-[560px] mx-auto reveal mb-12">
          <p className="text-[0.7rem] font-black tracking-[0.14em] uppercase text-[#F5A623] mb-3">
            Module hệ thống
          </p>
          <h2 className="font-sans font-black text-[clamp(2rem,3.5vw,3rem)] tracking-tight leading-tight">
            Một hệ thống —<br />
            <span className="text-[#F5A623]">mọi ngành nghề.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/[0.05] border border-white/[0.05] rounded-2xl overflow-hidden reveal">
          {modules.map((m) => (
            <div key={m.title}
              className="bg-[#0D0D0D] hover:bg-[#111] transition-colors p-7 relative group">
              <div className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background: `linear-gradient(90deg, ${m.color}, transparent)` }} />
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                  style={{ background: m.bg, border: `1px solid ${m.border}` }}>
                  {m.icon}
                </div>
                <div>
                  <span className="text-[0.65rem] font-black px-2 py-0.5 rounded-full border"
                    style={{ color: m.color, borderColor: m.border, background: m.bg }}>
                    {m.tag}
                  </span>
                </div>
              </div>
              <h3 className="font-sans font-bold text-[0.9rem] text-white mb-2">{m.title}</h3>
              <p className="text-[0.78rem] text-[#666] leading-relaxed">{m.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
