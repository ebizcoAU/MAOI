// src/components/HowItWorks.tsx
// ─────────────────────────────────────────────────────────────────────────────
// 3-step explainer — AU HowItWorks pattern applied to VN context.
// One job: answer "how does this work?" in 30 seconds.
// One sentence per step. No feature lists. Story before product.
// ─────────────────────────────────────────────────────────────────────────────

const steps = [
  {
    num:      '01',
    icon:     '🎤',
    title:    'Nói bằng giọng',
    subtitle: 'Không cần gõ, không cần học',
    desc:     'Gọi "Má ơi" rồi nói giao dịch bình thường — Má ơi tự hiểu, ghi sổ, và xác nhận lại.',
    accent:   '#0F7B6C',
    bg:       'bg-[#f0fdf9]',
    border:   'border-[#0F7B6C]/20',
    pill:     'bg-[#0F7B6C]/8 text-[#0F7B6C] border-[#0F7B6C]/20',
    featured: false,
    demo:     '"Má ơi, bán 3 ly cà phê 25K tiền mặt"',
  },
  {
    num:      '02',
    icon:     '📋',
    title:    'Má ơi ghi hết',
    subtitle: 'Sổ sách, kho, thuế — tự động',
    desc:     'Doanh thu, chi phí, tồn kho cập nhật ngay lập tức — và tự cộng vào kỳ kê khai thuế cuối quý.',
    accent:   '#d97706',
    bg:       'bg-[#fffbeb]',
    border:   'border-[#d97706]/25',
    pill:     'bg-[#d97706]/10 text-[#92400e] border-[#d97706]/25',
    featured: true,
    featuredLabel: '⭐ Khác biệt',
    demo:     null,
  },
  {
    num:      '03',
    icon:     '🧾',
    title:    'Khai thuế 1 chạm',
    subtitle: 'Cuối quý — nhấn một nút, xong',
    desc:     'Toàn bộ dữ liệu đã sẵn sàng — nhấn "Xuất tờ khai", tải XML lên eTax. Không cần kế toán.',
    accent:   '#2563eb',
    bg:       'bg-[#eff6ff]',
    border:   'border-[#2563eb]/15',
    pill:     'bg-[#2563eb]/8 text-[#1d4ed8] border-[#2563eb]/20',
    featured: false,
    demo:     null,
  },
]

export default function HowItWorks() {
  return (
    <section id="how" className="py-section-half px-page bg-white">
      <div className="max-w-[1100px] mx-auto">

        {/* Heading */}
        <div className="text-center max-w-[620px] mx-auto reveal mb-12">
          <p className="text-xs font-bold tracking-[0.13em] uppercase text-[#0F7B6C] mb-3">
            Cách dùng
          </p>
          <h2 className="font-sans font-black text-[clamp(1.8rem,3.5vw,2.9rem)] tracking-tight leading-tight text-[#1a1a1a]">
            Ba bước.{' '}
            <span className="text-[#0F7B6C]">Không cần học gì thêm.</span>
          </h2>
          <p className="text-[#4b5563] font-light mt-4 leading-relaxed">
            Nếu bạn biết nói chuyện, bạn biết dùng Má ơi.
            Đó là toàn bộ yêu cầu.
          </p>
        </div>

        {/* Step cards */}
        <div className="grid md:grid-cols-3 gap-5 reveal">
          {steps.map((s) => (
            <div key={s.num}
              className={`relative rounded-2xl p-7 border-2 ${s.bg} ${s.border}
                          hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(0,0,0,0.08)]
                          transition-all duration-200
                          ${s.featured ? 'ring-2 ring-offset-2 ring-[#d97706]/30' : ''}`}
            >
              {/* Featured badge */}
              {s.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-white
                                text-[0.64rem] font-black px-3.5 py-1 rounded-full tracking-widest
                                whitespace-nowrap uppercase shadow-md bg-[#d97706]">
                  {s.featuredLabel}
                </div>
              )}

              {/* Number + icon */}
              <div className="flex items-start justify-between mb-5">
                <div className="text-[0.65rem] font-black tracking-[0.2em] text-[#6b7280]">{s.num}</div>
                <div className="text-3xl">{s.icon}</div>
              </div>

              {/* Title + subtitle pill */}
              <h3 className="font-sans font-bold text-xl text-[#1a1a1a] mb-1 leading-tight">
                {s.title}
              </h3>
              <div className={`inline-block text-[0.67rem] font-semibold px-2.5 py-1 rounded-full border mb-3 ${s.pill}`}>
                {s.subtitle}
              </div>

              {/* One-sentence description */}
              <p className="text-[0.875rem] text-[#4b5563] leading-relaxed font-light">
                {s.desc}
              </p>

              {/* Voice demo bubble — step 1 only */}
              {s.demo && (
                <div className="mt-4 bg-[#1a1a1a] text-white rounded-[14px_14px_4px_14px]
                                px-3.5 py-2.5 text-[0.78rem] font-medium italic">
                  {s.demo}
                </div>
              )}

              {/* Accent line */}
              <div className="mt-5 h-0.5 w-12 rounded-full" style={{ backgroundColor: s.accent }} />
            </div>
          ))}
        </div>

        {/* Connector — desktop only */}
        <div className="hidden md:flex items-center justify-center mt-7 reveal">
          <div className="flex items-center gap-3 text-sm text-[#6b7280]">
            <span className="font-semibold text-[#0F7B6C]">🎤 Nói</span>
            <div className="w-12 h-px bg-[#e5e7eb]" />
            <span className="font-semibold text-[#92400e]">📋 Má ơi ghi</span>
            <div className="w-12 h-px bg-[#e5e7eb]" />
            <span className="font-semibold text-[#1d4ed8]">🧾 Khai thuế</span>
            <div className="w-16 h-px bg-[#e5e7eb]" />
            <span className="font-bold text-[#1a1a1a]">✅ Xong — không cần kế toán</span>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-8 reveal">
          <a href="#pricing"
            className="inline-flex items-center gap-2 text-[#0F7B6C] font-bold text-sm
                       hover:gap-3 transition-all">
            Xem bảng giá →
          </a>
        </div>

      </div>
    </section>
  )
}