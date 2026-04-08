// src/components/TheProblem.tsx
export default function TheProblem() {
  return (
    <section className="py-section-half px-page bg-white">
      <div className="max-w-[1100px] mx-auto">
        <div className="text-center max-w-[560px] mx-auto reveal mb-10">
          <p className="text-[12px] font-black tracking-[0.15em] uppercase text-[#E8381A] mb-3">
            Bạn đang gặp điều này?
          </p>
          <h2 className="font-sans font-black text-[clamp(2rem,3.5vw,3rem)] tracking-tight leading-tight text-[#1a1a1a]">
            Bốn nỗi lo của tiểu thương — và câu trả lời tức thì
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-4 reveal">
          {[
            {
              pain:   '"Cuối tháng không biết nộp thuế bao nhiêu, lo lắm."',
              answer: 'Má ơi tính tự động theo NĐ 68/2026 — PP1 hay PP2, MAOI chọn cái nào ít hơn.',
              icon:   '😰', color: '#E8381A', bg: '#fef2f2', bd: '#fecaca',
            },
            {
              pain:   '"Ghi sổ tay tốn cả tiếng mỗi tối, hay nhầm lẫn."',
              answer: 'Nói một câu — Má ơi ghi sổ, cập nhật kho, tính lãi lỗ. Xong trong 5 giây.',
              icon:   '📝', color: '#d97706', bg: '#fffbeb', bd: '#fde68a',
            },
            {
              pain:   '"Trả kế toán 500K–2 triệu mỗi tháng mà vẫn lo sai."',
              answer: 'Má ơi thay hoàn toàn kế toán cho HKD — giá chỉ 100K/tháng sau năm đầu miễn phí.',
              icon:   '💸', color: '#0F7B6C', bg: '#f0fdf9', bd: '#c5e8e3',
            },
            {
              pain:   '"Nhân viên hay nhầm tiền, mình không biết thực ra lãi hay lỗ."',
              answer: 'Sổ sách real-time, lãi ròng hiện ngay cuối ngày. Không ai nhầm được.',
              icon:   '😤', color: '#6496ff', bg: '#eff6ff', bd: '#bfdbfe',
            },
          ].map((item) => (
            <div key={item.pain} className="bg-white border border-[#e5e7eb] rounded-2xl p-6 hover:border-[#0F7B6C]/25 transition-colors">
              <div className="flex items-start gap-4">
                {/* Pain icon */}
                <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0 border"
                  style={{ background: item.bg, borderColor: item.bd }}>
                  {item.icon}
                </div>
                <div className="flex-1">
                  {/* The pain */}
                  <p className="text-[0.9rem] text-[#374151] italic font-light leading-relaxed mb-3">
                    {item.pain}
                  </p>
                  {/* The answer */}
                  <div className="flex items-start gap-2">
                    <span className="font-black text-[0.9rem] flex-shrink-0" style={{ color: item.color }}>→</span>
                    <p className="text-[0.875rem] leading-relaxed font-medium" style={{ color: item.color }}>
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Single teaser linking to tax calculator */}
        <div className="mt-5 bg-[#fffbeb] border border-[#fde68a] rounded-2xl p-5 flex gap-4 items-center reveal">
          <div className="text-3xl flex-shrink-0">🧮</div>
          <div className="flex-1">
            <div className="text-[15px] font-bold text-[#d97706] mb-1">Thử ngay: Máy tính thuế HKD 2026 — miễn phí</div>
            <div className="text-[14px] text-[#92400e] leading-relaxed">
              Nhập doanh thu, số người phụ thuộc — biết ngay PP1 (khoán) hay PP2 (lợi nhuận) nào có lợi hơn. Dựa trên NĐ 68/2026.
            </div>
          </div>
          <a href="#tax" className="text-[13px] font-bold text-[#d97706] whitespace-nowrap hover:underline flex-shrink-0">
            Tính thử →
          </a>
        </div>
      </div>
    </section>
  )
}