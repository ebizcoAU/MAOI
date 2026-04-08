export default function ErpWhyCompany() {
  const tiers = [
    {
      range: 'Dưới 500 triệu',
      tag: 'Miễn hoàn toàn',
      tagColor: 'text-[#15803d] bg-[#f0fdf4] border-[#bbf7d0]',
      bar: 'bg-[#15803d]',
      notes: ['Kê khai 2 lần/năm', 'Gần như không nộp thuế', 'MAOI POS — miễn phí 1 năm'],
      product: 'MAOI POS',
      productColor: 'text-[#15803d]',
    },
    {
      range: '500 triệu — 1 tỷ',
      tag: 'Nộp GTGT + TNCN',
      tagColor: 'text-[#d97706] bg-[#fffbeb] border-[#fde68a]',
      bar: 'bg-[#d97706]',
      notes: ['Kê khai quý', 'Có thể dùng HĐTĐT', 'Vẫn là HKD'],
      product: 'MAOI POS',
      productColor: 'text-[#d97706]',
    },
    {
      range: '1 tỷ — 3 tỷ',
      tag: 'Bắt buộc MTT',
      tagColor: 'text-[#E8381A] bg-[#fef2f2] border-[#fecaca]',
      bar: 'bg-[#E8381A]',
      notes: ['HĐTĐT từ MTT bắt buộc', 'NĐ 70/2025', 'Dual-mode B2B cần thiết'],
      product: 'MAOI POS + ERP',
      productColor: 'text-[#E8381A]',
    },
    {
      range: 'Trên 3 tỷ / 2 năm',
      tag: 'Phải chuyển Công ty',
      tagColor: 'text-[#F5A623] bg-[#1a1200] border-[rgba(245,166,35,0.3)]',
      bar: 'bg-[#F5A623]',
      notes: ['Luật bắt buộc', 'HĐGTGT đầy đủ', 'Miễn TNDN 3 năm (NQ 198)'],
      product: 'MAOI ERP',
      productColor: 'text-[#F5A623]',
      highlight: true,
    },
  ]

  return (
    <section className="py-section-half px-page bg-[#0D0D0D] text-white border-t border-white/[0.06]">
      <div className="max-w-[1100px] mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-[0.7rem] font-black tracking-[0.14em] uppercase text-[#F5A623] mb-3">
              Tại sao phải chuyển sang Công ty?
            </p>
            <h2 className="font-sans font-black text-[clamp(1.8rem,3.5vw,2.8rem)] tracking-tight leading-tight mb-5">
              Không phải lựa chọn —<br />
              <span className="text-[#F5A623]">đây là luật.</span>
            </h2>
            <p className="text-[#888] font-light leading-relaxed mb-6">
              Theo Nghị quyết 198/2025/QH15, hộ kinh doanh có doanh thu trên{' '}
              <strong className="text-white">3 tỷ VND trong 2 năm liên tiếp</strong>{' '}
              bắt buộc chuyển đổi thành doanh nghiệp. Đây là cơ chế nhà nước
              dùng để mở rộng nền kinh tế chính thức.
            </p>
            <div className="bg-[#111] border border-white/[0.08] rounded-xl p-5 space-y-3">
              <div className="text-[0.7rem] font-black tracking-widest uppercase text-[#555] mb-2">Ưu đãi chuyển đổi — NQ 198/2025</div>
              {[
                ['🟢', 'Miễn thuế TNDN 3 năm đầu kể từ ngày đăng ký DN'],
                ['🟢', 'Giữ nguyên lịch sử giao dịch, dữ liệu khách hàng'],
                ['🟡', 'Phải tuân thủ TT133 hoặc TT200 từ ngày đăng ký'],
                ['🟡', 'Kê khai VAT tháng, PIT tháng, BHXH bắt buộc'],
                ['🔴', 'Chữ ký số bắt buộc trên mọi HĐGTGT'],
              ].map(([icon, text]) => (
                <div key={text as string} className="flex items-start gap-2.5 text-[0.82rem] text-[#aaa]">
                  <span className="flex-shrink-0">{icon}</span>
                  <span>{text}</span>
                </div>
              ))}
            </div>

            <div className="mt-5 bg-[#1a1200] border border-[rgba(245,166,35,0.2)] rounded-xl p-4">
              <p className="text-[0.8rem] text-[#bbb] leading-relaxed">
                <span className="text-[#F5A623] font-bold">Thực tế của MAOI:</span>{' '}
                Doanh nghiệp dưới 3 tỷ thường <em>ngại</em> dùng chữ ký số USB phức tạp.
                MAOI ERP giải quyết bằng{' '}
                <strong className="text-white">OTP eSign qua điện thoại</strong>{' '}
                — xác nhận trong 30 giây, không cần token USB, không cần cài thêm phần mềm.
              </p>
            </div>
          </div>

          {/* Revenue tier stack */}
          <div className="space-y-2">
            <div className="text-[0.7rem] font-black tracking-widest uppercase text-[#444] mb-4">
              Bậc doanh thu & nghĩa vụ pháp lý 2026
            </div>
            {tiers.map((t) => (
              <div key={t.range}
                className={`rounded-xl border overflow-hidden transition-all ${t.highlight
                  ? 'border-[rgba(245,166,35,0.35)] bg-[#111500]'
                  : 'border-white/[0.07] bg-[#111]'}`}>
                <div className={`h-0.5 w-full ${t.bar}`} />
                <div className="p-4 flex items-start gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <span className="font-bold text-[0.88rem] text-white">{t.range}</span>
                      <span className={`text-[0.65rem] font-black px-2 py-0.5 rounded-full border ${t.tagColor}`}>
                        {t.tag}
                      </span>
                    </div>
                    <div className="space-y-1">
                      {t.notes.map((n) => (
                        <div key={n} className="text-[0.75rem] text-[#666] flex items-center gap-1.5">
                          <span className="text-[0.6rem]">–</span>{n}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className={`text-[0.7rem] font-black flex-shrink-0 ${t.productColor}`}>
                    {t.product}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
