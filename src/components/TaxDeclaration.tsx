import VideoChip from './VideoChip'
// src/components/TaxDeclaration.tsx
const periods = [
  {
    icon: '📅',
    title: 'Kê khai tháng',
    tag: 'Dành cho HKD lớn',
    tagColor: 'text-[#0F7B6C] bg-[#0F7B6C]/10 border-[#0F7B6C]/20',
    desc: 'Doanh thu trên 1 tỷ/tháng hoặc theo yêu cầu cơ quan thuế.',
    items: ['Mẫu 01/GTGT nộp trước ngày 20', 'VAT tháng tự động tổng hợp', 'Xuất file XML nộp eTax'],
    accent: '#E8381A',
  },
  {
    icon: '🗓️',
    title: 'Kê khai quý',
    tag: 'Phổ biến nhất',
    tagColor: 'text-[#F5A623] bg-[#F5A623]/10 border-[#F5A623]/20',
    desc: 'Phù hợp đa số HKD doanh thu dưới 1 tỷ/quý.',
    items: ['Quý I: nộp trước 30/4', 'Quý II: nộp trước 30/7', 'Quý III: nộp trước 30/10', 'Quý IV: nộp trước 30/1 năm sau'],
    accent: '#F5A623',
  },
  {
    icon: '📆',
    title: 'Quyết toán năm',
    tag: 'Bắt buộc cuối năm',
    tagColor: 'text-[#1DB954] bg-[#1DB954]/10 border-[#1DB954]/20',
    desc: 'Tổng kết doanh thu, chi phí, thuế cả năm. Nộp trước 31/3 năm sau.',
    items: ['Báo cáo doanh thu & chi phí đầy đủ', 'Đối chiếu số liệu kê khai quý', 'Nộp/hoàn thuế chênh lệch', 'Xuất hồ sơ thuế PDF/XML'],
    accent: '#1DB954',
  },
  {
    icon: '👤',
    title: 'Quyết toán TNCN',
    tag: 'Phương pháp lợi nhuận',
    tagColor: 'text-[#6496ff] bg-[#6496ff]/10 border-[#6496ff]/20',
    desc: 'Áp dụng nếu chủ HKD chọn kê khai theo lợi nhuận thực tế.',
    items: [
      'Bản thân: 15.5 Tr/tháng (186 Tr/năm)',
      'Người phụ thuộc: 6.2 Tr/tháng/người — vợ/chồng, cha mẹ, ông bà, anh chị em (nuôi trực tiếp), con dưới 18 tuổi hoặc đang đi học',
      'Y tế & sức khỏe: không giới hạn (≤ lợi nhuận nguyên năm)',
      'Học phí con: 52.8 Tr/năm/con (4.4 Tr × 12 tháng)',
      'Từ thiện & nhân đạo: không quá thu nhập chịu thuế năm',
      'Bảo hiểm nhân thọ / hưu trí tự nguyện: tối đa 12 Tr/năm (1 Tr/tháng)',
      'Khấu trừ khác: nhập theo Tr/năm',
      'Tính thuế 5 bậc lũy tiến 2026 — xuất mẫu QTT-TNCN',
    ],
    accent: '#6496ff',
  },
]

export default function TaxDeclaration() {
  return (
    <section id="tax" className="py-section-half px-page bg-[#fafaf9]">
      <div className="max-w-[1100px] mx-auto">
        <div className="text-center max-w-[560px] mx-auto reveal mb-14">
          <p className="text-xs font-bold tracking-[0.13em] uppercase text-[#0F7B6C] mb-3">Kê khai thuế</p>
          <h2 className="font-sans font-black text-[clamp(2rem,3.5vw,3rem)] tracking-tight leading-tight mb-4">
            Kê khai tháng, quý, năm & quyết toán TNCN
          </h2>
          <p className="text-[#6b7280] font-light leading-relaxed">
            Má ơi tự động tổng hợp số liệu từ sổ sách, xuất đúng mẫu biểu theo quy định — nộp eTax chỉ vài cú chạm.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 reveal">
          {periods.map(p => (
            <div key={p.title}
              className="group bg-white border border-[#e5e7eb] rounded-2xl p-6 hover:-translate-y-1 hover:border-opacity-40 transition-all duration-200 relative overflow-hidden"
              style={{ '--accent': p.accent } as any}>
              <div className="absolute top-0 left-0 right-0 h-[3px] opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background: p.accent }} />
              <div className="text-3xl mb-4">{p.icon}</div>
              <div className="font-sans font-black text-[1rem] mb-2">{p.title}</div>
              <span className={`text-[0.8rem] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full border ${p.tagColor} inline-block mb-3`}>
                {p.tag}
              </span>
              <p className="text-[0.875rem] text-[#6b7280] font-light leading-relaxed mb-4">{p.desc}</p>
              <ul className="space-y-1.5">
                {p.items.map(item => (
                  <li key={item} className="flex items-start gap-2 text-[0.8rem] text-[#9ca3af]">
                    <span className="font-bold flex-shrink-0 mt-0.5" style={{ color: p.accent }}>–</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom features strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8 reveal">
          {[
            { icon: '🤖', label: 'Tự động tổng hợp từ sổ sách' },
            { icon: '📤', label: 'Xuất XML nộp eTax trực tiếp' },
            { icon: '🔔', label: 'Nhắc deadline kê khai' },
            { icon: '📊', label: 'So sánh các kỳ trước' },
          ].map(f => (
            <div key={f.label} className="bg-white border border-[#e5e7eb] rounded-xl px-4 py-3 flex items-center gap-3">
              <span className="text-xl flex-shrink-0">{f.icon}</span>
              <span className="text-[0.8rem] text-[#9ca3af]">{f.label}</span>
            </div>
          ))}
        </div>
      </div>
      {/* D-307 — training video link */}
      <div className="flex justify-center mt-8">
        <VideoChip seriesId="tax" label="Video hướng dẫn · Kê khai thuế & Lương" />
      </div>
    </section>
  )
}