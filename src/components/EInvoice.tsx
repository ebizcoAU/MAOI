// src/components/EInvoice.tsx
const steps = [
  { n: '01', icon: '🛒', title: 'Hoàn thành giao dịch', desc: 'Bán hàng bằng giọng nói hoặc gõ tay — Má ơi tự ghi đơn hàng đầy đủ.' },
  { n: '02', icon: '📄', title: 'Tạo hóa đơn 1 chạm', desc: 'Nhấn "Xuất HĐ" — hệ thống điền sẵn thông tin, tự tính VAT đúng mã ngành.' },
  { n: '03', icon: '🔏', title: 'Ký điện tử & gửi', desc: 'Ký số tự động, gửi email hoặc Zalo cho khách ngay lập tức.' },
  { n: '04', icon: '☁️', title: 'Lưu trữ & báo cáo', desc: 'Tất cả hóa đơn lưu vĩnh viễn, tổng hợp tự động vào báo cáo thuế cuối kỳ.' },
]

const specs = [
  { icon: '📋', label: 'Chuẩn Thông tư 78/2021/TT-BTC' },
  { icon: '📱', label: 'Gửi qua Zalo / email khách hàng' },
  { icon: '🖨️', label: 'In trực tiếp từ điện thoại' },
  { icon: '☁️', label: 'Lưu trữ đám mây 10 năm' },
  { icon: '🔗', label: 'Kết nối hệ thống eTax' },
  { icon: '📊', label: 'Tổng hợp vào báo cáo thuế tự động' },
]

export default function EInvoice() {
  return (
    <section id="einvoice" className="py-section-half px-page bg-white">
      <div className="max-w-[1100px] mx-auto">
        <div className="text-center max-w-[560px] mx-auto reveal mb-14">
          <p className="text-xs font-bold tracking-[0.13em] uppercase text-[#0F7B6C] mb-3">Hóa đơn điện tử</p>
          <h2 className="font-sans font-black text-[clamp(2rem,3.5vw,3rem)] tracking-tight leading-tight mb-4">
            Xuất hóa đơn điện tử<br />ngay sau mỗi giao dịch
          </h2>
          <p className="text-[#6b7280] font-light leading-relaxed">
            Đúng chuẩn Thông tư 78/2021/TT-BTC. Ký số, gửi email, lưu trữ tự động — không cần phần mềm riêng.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 reveal">
          {/* Steps */}
          <div className="space-y-4">
            {steps.map((s) => (
              <div key={s.n} className="flex gap-5 bg-white border border-[#e5e7eb] rounded-2xl p-6 hover:border-[#0F7B6C]/25 transition-colors">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[#0F7B6C]/10 border border-[#0F7B6C]/20 flex flex-col items-center justify-center gap-0.5">
                  <span className="text-lg leading-none">{s.icon}</span>
                  <span className="text-[0.8rem] font-black text-[#0F7B6C] tracking-widest">{s.n}</span>
                </div>
                <div>
                  <div className="font-bold text-[1rem] mb-1.5">{s.title}</div>
                  <p className="text-[0.8rem] text-[#6b7280] font-light leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Specs grid */}
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-3">
              {specs.map(f => (
                <div key={f.label} className="bg-white border border-[#e5e7eb] rounded-xl p-4 flex items-start gap-3">
                  <span className="text-xl flex-shrink-0">{f.icon}</span>
                  <span className="text-[0.875rem] text-[#9ca3af] leading-relaxed">{f.label}</span>
                </div>
              ))}
            </div>

            <div className="bg-[#0F7B6C]/[0.06] border border-[#0F7B6C]/20 rounded-2xl p-6 flex-1">
              <div className="text-[0.8rem] font-black text-[#0F7B6C] uppercase tracking-widest mb-3">Theo quy định pháp luật</div>
              <p className="text-[0.875rem] text-[#9ca3af] leading-relaxed mb-4">
                Từ 1/7/2022, cơ quan thuế yêu cầu hộ kinh doanh sử dụng hóa đơn điện tử thay thế hóa đơn giấy. Má ơi giúp bạn tuân thủ đúng hạn, không bị phạt.
              </p>
              <div className="space-y-2">
                {['Mẫu 01GTKT — hóa đơn GTGT', 'Mẫu 02GTKT — hóa đơn bán hàng', 'Phiếu xuất kho điện tử'].map(t => (
                  <div key={t} className="flex items-center gap-2 text-[0.8rem] text-[#6b7280]">
                    <span className="text-[#0F7B6C] font-bold">–</span>{t}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}