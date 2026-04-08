'use client'
import { TaxDeadlinesPhone, TaxProfilePhone } from '@/components/FeaturePageScreens'
// src/app/luat-thue-2026/page.tsx
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const changes = [
  {
    icon: '📊', color: '#E8381A', title: 'Thuế GTGT — Ngưỡng 500 triệu',
    tag: 'Nghị định 68/2026/NĐ-CP — Điều 3',
    items: [
      'HKD/CNKD doanh thu năm ≤ 500 triệu đồng: KHÔNG chịu thuế GTGT',
      'Doanh thu > 500 triệu: tính thuế GTGT theo phương pháp trực tiếp (% × doanh thu)',
      'Doanh thu ≥ 1 tỷ/năm: bắt buộc hóa đơn điện tử có mã cơ quan thuế',
      'Doanh thu 500 triệu–1 tỷ: không bắt buộc hóa đơn điện tử có mã cơ quan thuế',
    ]
  },
  {
    icon: '👤', color: '#1DB954', title: 'Thuế TNCN — Ngưỡng 500 triệu',
    tag: 'Nghị định 68/2026/NĐ-CP — Điều 4',
    items: [
      'HKD/CNKD doanh thu năm ≤ 500 triệu đồng: MIỄN thuế TNCN',
      'Doanh thu 500 triệu–3 tỷ: chọn một trong hai phương pháp tính thuế (ổn định 2 năm)',
      'Doanh thu > 3 tỷ/năm: bắt buộc áp dụng phương pháp tính theo thu nhập thực tế',
      'Cá nhân không cư trú: tự khai/nộp theo Nghị định 117, không cần quyết toán TNCN',
    ]
  },
  {
    icon: '🧮', color: '#6496ff', title: 'Hai phương pháp tính thuế TNCN',
    tag: 'Nghị định 68/2026/NĐ-CP — Điều 5',
    items: [
      'Phương pháp 1 — Tỷ lệ % trên doanh thu: đơn giản, ít rủi ro kế toán, không cần chứng từ đầu vào',
      'Phương pháp 2 — Theo thu nhập (doanh thu trừ chi phí): áp dụng biểu thuế lũy tiến',
      'Áp dụng ổn định 02 năm liên tục kể từ năm đầu tiên lựa chọn',
      'Doanh thu > 3 tỷ: bắt buộc phương pháp thu nhập, không được chọn phương pháp 1',
    ]
  },
  {
    icon: '📈', color: '#a78bfa', title: 'Biểu thuế TNCN lũy tiến 2026 — 5 bậc mới',
    tag: 'Luật TNCN 109/2025/QH15 — Điều 22 (thay thế biểu 7 bậc cũ)',
    items: [
      'Bậc 1: Thu nhập tính thuế đến 10 triệu/tháng (120 Tr/năm) — thuế suất 5%',
      'Bậc 2: Từ 10 đến 30 triệu/tháng (120–360 Tr/năm) — thuế suất 10%',
      'Bậc 3: Từ 30 đến 60 triệu/tháng (360–720 Tr/năm) — thuế suất 20%',
      'Bậc 4: Từ 60 đến 100 triệu/tháng (720–1.200 Tr/năm) — thuế suất 30%',
      'Bậc 5: Trên 100 triệu/tháng (> 1.200 Tr/năm) — thuế suất 35%',
      'Áp dụng cho HKD PP2 (lợi nhuận thực) và tiền lương/tiền công — cùng một biểu',
      'Biểu 7 bậc cũ (Luật 04/2007) bị thay thế hoàn toàn từ 01/01/2026',
    ]
  },
  {
    icon: '🛒', color: '#E8381A', title: 'Mua Hàng — Ghi chi phí, chọn thuế tốt hơn',
    tag: 'NĐ 68/2026 — Điều 6: Chi phí được trừ khi tính PP2',
    items: [
      'Nguyên liệu, hàng hoá, bao bì — ghi bằng IVR giọng nói 10 giây',
      'Điện, nước, thuê mặt bằng, lương, phí sàn TMĐT — tất cả được trừ',
      'Máy móc > 30 triệu — nhắc nhập lịch khấu hao tài sản cố định',
      'MAOI so sánh PP1 (khoán DT) vs PP2 (lợi nhuận) và đề xuất phương án thấp hơn',
      'Lưu ý: lương/thu nhập của chủ hộ KHÔNG được trừ (Điều 6, K2c NĐ 68)',
    ]
  },
  {
    icon: '🧾', color: '#F5A623', title: 'Hóa đơn điện tử — Quy định mới',
    tag: 'Nghị định 68/2026 — Điều 8, khoản 5',
    items: [
      'Doanh thu ≥ 1 tỷ/năm: BẮT BUỘC dùng hóa đơn điện tử có mã cơ quan thuế hoặc khởi tạo từ máy tính tiền kết nối thuế',
      'Doanh thu 500 triệu–1 tỷ: không bắt buộc hóa đơn điện tử có mã nhưng được khuyến khích',
      'HKD năm trước DT < 1 tỷ nhưng trong năm vượt 1 tỷ: phải chuyển sang hóa đơn điện tử có mã ngay',
      'Căn cứ pháp lý bổ sung: Nghị định 70/2025/NĐ-CP về hóa đơn điện tử',
    ]
  },
  {
    icon: '🛒', color: '#00b4d8', title: 'Thương mại điện tử — Nghĩa vụ mới',
    tag: 'Nghị định 68/2026 — Điều 14',
    items: [
      'HKD bán hàng trên sàn TMĐT phải cung cấp mã số thuế / CCCD cho chủ sàn',
      'Chủ sàn TMĐT (Shopee, Lazada, TikTok Shop...) có trách nhiệm khấu trừ và nộp thuế thay',
      'Tổng hợp doanh thu TMĐT + truyền thống nếu tổng vượt 3 tỷ: bắt buộc quyết toán TNCN năm',
      'Số thuế đã bị chủ sàn khấu trừ nộp thay được trừ khi quyết toán TNCN cuối năm',
    ]
  },
  {
    icon: '📅', color: '#2E7D32', title: 'Lịch kê khai và nộp thuế 2026',
    tag: 'Deadline quan trọng',
    items: [
      'Kê khai quý I/2026: nộp trước 30/04/2026',
      'Kê khai quý II/2026: nộp trước 30/07/2026',
      'Kê khai quý III/2026: nộp trước 30/10/2026',
      'Kê khai quý IV/2026: nộp trước 30/01/2027',
      'Quyết toán thuế năm 2026: nộp trước 31/03/2027',
      'Phạt nộp chậm: 0,03%/ngày trên số tiền thuế chậm nộp',
    ]
  },
  {
    icon: '🏢', color: '#F4A261', title: 'Bảo hiểm xã hội 2026',
    tag: 'Bắt buộc từ 1 lao động',
    items: [
      'BHXH nhân viên: 8% | chủ sử dụng: 17,5%',
      'BHYT nhân viên: 1,5% | chủ sử dụng: 3%',
      'BHTN nhân viên: 1% | chủ sử dụng: 1%',
      'Tổng nhân viên đóng: 10,5% lương',
      'Tổng chủ sử dụng đóng thêm: 21,5% lương',
      'Mức lương tối thiểu vùng 2026: áp dụng theo Nghị định hiệu lực từ 01/07/2026',
    ]
  },
]

const deadlines = [
  { date: '05/03/2026', event: 'ND68/2026 có hiệu lực', urgent: true },
  { date: '30/04', event: 'Kê khai thuế Quý I', urgent: true },
  { date: '30/07', event: 'Kê khai thuế Quý II', urgent: true },
  { date: '30/10', event: 'Kê khai thuế Quý III', urgent: true },
  { date: '30/01/2027', event: 'Kê khai thuế Quý IV' },
  { date: '31/03/2027', event: 'Quyết toán thuế năm 2026', urgent: true },
]

export default function TaxLawPage() {
  return (
    <div className="bg-[#fafaf9] text-[#1a1a1a]">
      <Navbar />
      <main className="pt-20 min-h-screen">
      {/* Header */}
      <section className="px-page py-section-half bg-white border-b border-[#e5e7eb]">
        <div className="max-w-[1100px] mx-auto">
          <p className="text-xs font-bold tracking-[0.13em] uppercase text-[#0F7B6C] mb-3">Pháp lý</p>
          <h1 className="font-sans font-black text-[clamp(2rem,4vw,3.5rem)] tracking-tight leading-tight mb-4">
            Luật Thuế 2026<br />
            <span className="text-[#0F7B6C]">Nghị định 68/2026/NĐ-CP</span>
          </h1>
          <p className="text-[#9ca3af] font-light text-lg max-w-2xl mb-4">
            Ban hành ngày 05/03/2026, có hiệu lực ngay. Quy định chính sách thuế GTGT, TNCN và quản lý thuế
            đối với hộ kinh doanh, cá nhân kinh doanh — bao gồm cả kinh doanh trên sàn TMĐT.
          </p>
          <div className="flex flex-wrap gap-3">
            <div className="inline-flex items-center gap-2 bg-[#0F7B6C]/[0.08] border border-[#E8381A]/25 text-[#0F7B6C] text-xs font-bold px-4 py-2 rounded-full">
              🆕 Ngưỡng miễn thuế mới: 500 triệu đồng/năm (thay vì 200 triệu)
            </div>
            <div className="inline-flex items-center gap-2 bg-white/[0.04] border border-white/10 text-[#9ca3af] text-xs font-bold px-4 py-2 rounded-full">
              ⚠️ Thông tin tham khảo. Xác nhận với cơ quan thuế địa phương.
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="px-page py-12 bg-[#fafaf9] border-b border-[#e5e7eb]">
        <div className="max-w-[1100px] mx-auto">
          <h2 className="font-sans font-black text-xl mb-6">📅 Lịch deadline thuế 2026</h2>
          <div className="flex flex-wrap gap-3">
            {deadlines.map((d) => (
              <div key={d.date}
                className={`px-4 py-3 rounded-xl border text-sm ${d.urgent
                  ? 'bg-[#0F7B6C]/[0.08] border-[#E8381A]/30 text-[#1a1a1a]'
                  : 'bg-white border-[#e5e7eb] text-[#9ca3af]'}`}>
                <div className={`font-black text-base ${d.urgent ? 'text-[#0F7B6C]' : 'text-[#555]'}`}>{d.date}</div>
                <div className="text-xs mt-0.5">{d.event}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── App screen previews ── */}
      <section className="px-page py-10 bg-[#fafaf9] border-b border-[#e5e7eb]">
        <div className="max-w-[1100px] mx-auto">
          <p className="text-xs font-bold tracking-[0.13em] uppercase text-[#0F7B6C] mb-2">Màn hình ứng dụng thực tế</p>
          <p className="text-[#9ca3af] font-light text-sm mb-7">Giao diện tái dựng từ TaxDeadlinesScreen.tsx và RevenueThresholdScreen.tsx — chính xác từng pixel.</p>
          <div className="flex gap-6 flex-wrap justify-center">
            <TaxDeadlinesPhone />
            <TaxProfilePhone />
          </div>
        </div>
      </section>

      {/* Changes grid */}
      <section className="px-page py-section-half max-w-[1100px] mx-auto">
        <h2 className="font-sans font-black text-2xl mb-2">Chi tiết Nghị định 68/2026/NĐ-CP</h2>
        <p className="text-[#666] text-sm mb-8">Hiệu lực từ ngày 05/03/2026 · Căn cứ Luật TNCN số 109/2025/QH15 và Nghị quyết 198/2025/QH15</p>
        <div className="grid md:grid-cols-2 gap-5">
          {changes.map((c) => (
            <div key={c.title}
              className="bg-white border border-[#e5e7eb] rounded-2xl p-7 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-0.5"
                style={{ background: `linear-gradient(to right, ${c.color}80, transparent)` }} />
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 border"
                  style={{ background: `${c.color}15`, borderColor: `${c.color}30` }}>
                  {c.icon}
                </div>
                <div>
                  <h3 className="font-bold text-[1rem] leading-snug">{c.title}</h3>
                  <span className="text-[0.62rem] font-bold px-2 py-0.5 rounded-full border mt-1.5 inline-block"
                    style={{ color: c.color, borderColor: `${c.color}40`, background: `${c.color}12` }}>
                    {c.tag}
                  </span>
                </div>
              </div>
              <ul className="space-y-2">
                {c.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-[0.78rem] text-[#9ca3af]">
                    <span className="font-bold flex-shrink-0 mt-0.5" style={{ color: c.color }}>–</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Source note */}
        <div className="mt-12 bg-white border border-[#e5e7eb] rounded-2xl p-6 text-center">
          <p className="text-[#666] text-sm font-light leading-relaxed">
            Nguồn: Nghị định 68/2026/NĐ-CP ngày 05/03/2026 · Luật TNCN số 109/2025/QH15 · Nghị quyết 198/2025/QH15<br />
            Thông tin mang tính tham khảo. Vui lòng xác nhận với cơ quan thuế hoặc kế toán địa phương trước khi áp dụng.
          </p>
        </div>
      </section>
      </main>
      <Footer />
    </div>
  )
}