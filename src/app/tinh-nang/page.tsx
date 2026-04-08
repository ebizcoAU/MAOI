import Link from 'next/link'
import PageShell from '@/components/PageShell'
import VideoChip from '@/components/VideoChip'

// video_series_id — maps each feature to its training video per D-307.
const sections = [
  {
    video_series_id: 'ivr-advanced',
    icon: '🎤', color: '#E8381A', title: 'Giọng nói AI (GPT-4o)',
    desc: 'Nói từ đánh thức tùy chỉnh — Má ơi tự phân tích món, số lượng, giá và phương thức thanh toán. Hỗ trợ 100 lệnh/ngày (Cơ bản) hoặc không giới hạn (Kinh doanh & Doanh nghiệp).',
    features: ['Từ đánh thức tùy chỉnh ("Má ơi", "Em ơi", tên riêng...)', 'Nhận diện giọng nói tiếng Việt địa phương', 'Xác nhận bằng giọng nói hoặc chạm', 'Tự lưu sau 5 giây nếu không có phản hồi'],
  },
  {
    video_series_id: 'ledger',
    icon: '📊', color: '#1DB954', title: 'Sổ sách & Báo cáo',
    desc: 'Toàn bộ giao dịch theo dòng thời gian. Lọc theo ngày, tuần, tháng. Tổng kết doanh thu, chi phí, lãi ròng tự động.',
    features: ['Lọc Bán / Mua / Thuế / Công nợ', 'Tổng kết tự động ngày, tuần, tháng, năm', 'Xuất báo cáo CSV / PDF', 'So sánh kỳ trước'],
  },
  {
    video_series_id: 'banhang',
    icon: '💸', color: '#F5A623', title: 'Quản lý công nợ',
    desc: 'Theo dõi khách mua chịu và nhà cung cấp chưa thanh toán. Nhắc nợ tự động, lịch sử chi tiết từng đối tượng.',
    features: ['Hồ sơ từng khách / nhà cung cấp', 'Lịch sử giao dịch đầy đủ', 'Nhắc nợ tự động', 'Tổng dư nợ thời gian thực'],
  },
  {
    video_series_id: 'tax',
    icon: '🧾', color: '#6496ff', title: 'Hóa đơn điện tử (E-Invoice)',
    desc: 'Phát hành hóa đơn điện tử đúng chuẩn Nghị định 123. Tích hợp với nhà cung cấp được Tổng cục Thuế chấp thuận.',
    features: ['Hóa đơn VAT và không VAT', 'Gửi qua email / Zalo tự động', 'Lưu trữ hóa đơn 10 năm', 'Tra cứu và in lại bất kỳ lúc nào'],
  },
  {
    video_series_id: 'tax',
    icon: '📋', color: '#E8381A', title: 'Kê khai thuế',
    desc: 'Kê khai tháng, quý, năm và quyết toán TNCN. Xuất file XML chuẩn để nộp eTax trực tiếp.',
    features: ['Mẫu 01/GTGT tháng / quý', 'Quyết toán thuế năm', 'Quyết toán TNCN (phương pháp lợi nhuận)', 'Xuất XML nộp eTax'],
  },
  {
    video_series_id: 'tax',
    icon: '👥', color: '#a78bfa', title: 'Nhân sự & Lương',
    desc: 'Quản lý đến 15 nhân viên (Kinh doanh) hoặc không giới hạn (Doanh nghiệp). Tính lương tự động theo BHXH/BHYT/BHTN 2026.',
    features: ['Phân ca, chấm công', 'Tính lương giờ hoặc tháng', 'Xuất phiếu lương PDF', 'File chuyển khoản ngân hàng (VCB, TCB, MB)'],
  },
  {
    video_series_id: 'multi-store',
    icon: '🏪', color: '#00b4d8', title: 'Đa cơ sở kinh doanh',
    desc: 'Một tài khoản CCCD, quản lý nhiều cửa hàng độc lập. Sổ sách và thuế tách biệt theo từng cơ sở.',
    features: ['Chuyển đổi cơ sở bằng một chạm', 'Báo cáo tổng hợp toàn HKD', 'Kê khai thuế độc lập mỗi cơ sở', 'Nhiều ngành nghề, nhiều địa điểm'],
  },
  {
    video_series_id: 'backup',
    icon: '📡', color: '#1DB954', title: 'Offline-first & Đồng bộ',
    desc: 'Dữ liệu lưu cục bộ trên thiết bị — hoạt động 100% khi mất internet. Đồng bộ tự động lên Nexus Cloud khi có mạng.',
    features: ['SQLite local — không cần kết nối server', 'Hàng chờ đồng bộ không mất dữ liệu', 'Khôi phục từ cloud bằng số điện thoại + CCCD', 'Edge Server cho chuỗi cửa hàng (Doanh nghiệp)'],
  },
  {
    video_series_id: 'menu',
    icon: '📷', color: '#F5A623', title: 'Quét QR & Chụp hóa đơn',
    desc: 'Quét mã vạch EAN-13 để thêm sản phẩm. Chụp hóa đơn giấy từ nhà cung cấp — OCR tự động nhập số liệu.',
    features: ['Quét EAN-13 / QR code', 'OCR hóa đơn nhà cung cấp', 'Tự thêm vào sổ sách mua hàng', 'Tạo QR thanh tra thuế (không lộ dữ liệu nội bộ)'],
  },
]

export default function FeaturesPage() {
  return (
    <PageShell>
      <section className="px-page py-section-half bg-white border-b border-[#e5e7eb]">
        <div className="max-w-[1100px] mx-auto">
          <p className="text-xs font-bold tracking-[0.13em] uppercase text-[#0F7B6C] mb-3">Tính năng</p>
          <h1 className="font-sans font-black text-[clamp(2rem,4vw,3.5rem)] tracking-tight leading-tight mb-4">
            Mọi thứ một tiểu thương cần
          </h1>
          <p className="text-[#9ca3af] font-light text-lg max-w-xl">
            Từ ghi chép bằng giọng nói đến kê khai thuế — Má ơi là hệ thống quản lý bán hàng hoàn chỉnh dành riêng cho hộ kinh doanh Việt Nam.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            <Link href="/#pricing"
              className="inline-flex items-center gap-2 bg-[#0F7B6C] text-white font-bold px-7 py-3 rounded-lg hover:opacity-90 transition-all">
              🎤 Dùng miễn phí ngay
            </Link>
            <Link href="/bang-gia"
              className="inline-flex items-center gap-2 border border-white/15 text-[#1a1a1a] font-medium px-6 py-3 rounded-lg hover:border-white/40 hover:bg-white/[0.04] transition-all">
              Xem bảng giá →
            </Link>
          </div>
        </div>
      </section>

      <section className="px-page py-section-half max-w-[1100px] mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {sections.map((s) => (
            <div key={s.title}
              className="group bg-white border border-[#e5e7eb] rounded-2xl p-7
                         hover:-translate-y-1 hover:border-opacity-30 transition-all duration-200 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background: `linear-gradient(to right, ${s.color}, transparent)` }} />
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-5 border"
                style={{ background: `${s.color}15`, borderColor: `${s.color}30` }}>
                {s.icon}
              </div>
              <h2 className="font-display font-bold text-[1.05rem] mb-2">{s.title}</h2>
              <p className="text-[0.8rem] text-[#777] font-light leading-relaxed mb-4">{s.desc}</p>
              <ul className="space-y-1.5 mb-4">
                {s.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[0.75rem] text-[#666]">
                    <span className="font-bold flex-shrink-0 mt-0.5" style={{ color: s.color }}>–</span>
                    {f}
                  </li>
                ))}
              </ul>
              {/* VideoChip — contextual training video link per D-307 */}
              <VideoChip seriesId={s.video_series_id} />
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  )
}