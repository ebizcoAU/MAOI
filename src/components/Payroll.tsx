// src/components/Payroll.tsx
const insItems = [
  { label: 'BHXH (Xã hội)', employee: '7%', employer: '17.5%', color: '#E8381A' },
  { label: 'BHYT (Y tế)',    employee: '1.5%', employer: '3%',  color: '#1DB954' },
  { label: 'BHTN (Thất nghiệp)', employee: '1%', employer: '1%', color: '#6496ff' },
]

const features = [
  { icon: '🧮', color: '#E8381A', title: 'Tính lương tự động', desc: 'Nhập lương gộp — tự động tính BHXH, BHYT, BHTN và PIT theo bậc lũy tiến 2026.' },
  { icon: '📄', color: '#F5A623', title: 'Phiếu lương điện tử', desc: 'Xuất PDF, gửi Zalo/email. Nhân viên ký xác nhận điện tử ngay trên điện thoại.' },
  { icon: '🏦', color: '#1DB954', title: 'File chuyển khoản ngân hàng', desc: 'Xuất XML/CSV tương thích Vietcombank, Techcombank, MB — upload một lần, trả lương toàn bộ.' },
  { icon: '📊', color: '#6496ff', title: 'Báo cáo thuế nhân viên', desc: 'Tổng hợp thuế TNCN đã khấu trừ, xuất mẫu 05/KK-TNCN nộp cơ quan thuế.' },
  { icon: '👥', color: '#a78bfa', title: 'Tối đa 15 nhân viên', desc: 'Gói Kinh doanh hỗ trợ đến 15 nhân viên. Gói Doanh nghiệp không giới hạn số lượng.' },
  { icon: '🔔', color: '#00b4d8', title: 'Nhắc ngày thanh toán', desc: 'Tự động nhắc kỳ lương, deadline nộp BHXH và khai thuế TNCN hàng tháng.' },
]

export default function Payroll() {
  return (
    <section id="payroll" className="py-section-half px-page bg-white">
      <div className="max-w-[1100px] mx-auto">
        <div className="text-center max-w-[560px] mx-auto reveal mb-14">
          <p className="text-xs font-bold tracking-[0.13em] uppercase text-[#0F7B6C] mb-3">Quản lý nhân sự & lương</p>
          <h2 className="font-sans font-black text-[clamp(2rem,3.5vw,3rem)] tracking-tight leading-tight mb-4">
            Tính lương, bảo hiểm<br />và báo cáo thuế tự động
          </h2>
          <p className="text-[#6b7280] font-light leading-relaxed">
            Tối đa 15 nhân viên. Tự động tính đủ BHXH/BHYT/BHTN và PIT — xuất phiếu lương và file ngân hàng chỉ vài chạm.
          </p>
        </div>

        {/* Insurance table */}
        <div className="max-w-[700px] mx-auto mb-10 bg-white border border-[#e5e7eb] rounded-2xl overflow-hidden reveal">
          <div className="bg-[#111] px-5 py-3.5 border-b border-white/[0.08]">
            <div className="text-[0.8rem] font-black text-[#9ca3af] uppercase tracking-widest">Tỷ lệ bảo hiểm bắt buộc 2026</div>
          </div>
          <div className="grid grid-cols-3 gap-0 divide-x divide-[#e5e7eb] border-b border-[#e5e7eb] bg-[#fafaf9]">
            <div className="px-4 py-2 text-[0.8rem] font-black text-[#444] uppercase tracking-wide">Loại bảo hiểm</div>
            <div className="px-4 py-2 text-[0.8rem] font-black text-[#444] uppercase tracking-wide text-center">Nhân viên đóng</div>
            <div className="px-4 py-2 text-[0.8rem] font-black text-[#444] uppercase tracking-wide text-center">Chủ sử dụng đóng</div>
          </div>
          {insItems.map((ins, i) => (
            <div key={ins.label} className={`grid grid-cols-3 gap-0 divide-x divide-[#e5e7eb] ${i < insItems.length - 1 ? 'border-b border-[#e5e7eb]' : ''}`}>
              <div className="px-4 py-3.5 text-[0.8rem] text-[#6b7280]">{ins.label}</div>
              <div className="px-4 py-3.5 text-center font-sans font-black text-lg" style={{ color: ins.color }}>{ins.employee}</div>
              <div className="px-4 py-3.5 text-center font-bold text-[0.9375rem] text-[#6b7280]">{ins.employer}</div>
            </div>
          ))}
          <div className="grid grid-cols-3 gap-0 divide-x divide-[#e5e7eb] bg-[#0F7B6C]/[0.04] border-t border-[#0F7B6C]/15">
            <div className="px-4 py-3 text-[0.875rem] font-black text-[#1a1a1a]">Tổng cộng</div>
            <div className="px-4 py-3 text-center font-sans font-black text-lg text-[#0F7B6C]">9.5%</div>
            <div className="px-4 py-3 text-center font-bold text-[0.9375rem] text-[#9ca3af]">21.5%</div>
          </div>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 reveal">
          {features.map(f => (
            <div key={f.title}
              className="group bg-white border border-[#e5e7eb] rounded-2xl p-6 hover:-translate-y-0.5 transition-all duration-200 relative overflow-hidden">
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
      </div>
    </section>
  )
}