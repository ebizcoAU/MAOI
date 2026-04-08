import Link from 'next/link'

export default function ErpCta() {
  return (
    <section className="py-section-half px-page bg-white">
      <div className="max-w-[900px] mx-auto reveal">
        <div className="relative bg-[#0D0D0D] rounded-3xl overflow-hidden p-16 text-center">
          {/* Glow */}
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse 60% 70% at 50% 100%, rgba(245,166,35,0.08) 0%, transparent 70%)' }} />
          {/* Grid */}
          <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
            style={{ backgroundImage: 'linear-gradient(rgba(245,166,35,1) 1px,transparent 1px),linear-gradient(90deg,rgba(245,166,35,1) 1px,transparent 1px)', backgroundSize: '40px 40px' }} />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-1.5 text-[0.7rem] font-black tracking-[0.12em] uppercase text-[#F5A623] border border-[rgba(245,166,35,0.3)] bg-[rgba(245,166,35,0.07)] px-3 py-1 rounded-full mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F5A623] animate-pulse-dot" />
              Thời điểm vàng — 2026
            </div>

            <h2 className="font-sans font-black text-white text-[clamp(2rem,4vw,3.2rem)] tracking-tight leading-tight mb-5">
              Chính phủ vừa tạo ra<br />
              một thị trường bắt buộc.<br />
              <span className="text-[#F5A623]">MAOI ERP là câu trả lời.</span>
            </h2>

            <p className="text-[#888] font-light leading-relaxed mb-8 max-w-[540px] mx-auto">
              500.000+ doanh nghiệp đang chuyển đổi không có công cụ phù hợp.
              0 đối thủ trực tiếp trong phân khúc dual-mode B2C+B2B.
              Thời điểm là bây giờ.
            </p>

            <div className="flex flex-wrap gap-3 justify-center">
              <Link href="/lien-he"
                className="inline-flex items-center gap-2 bg-[#F5A623] text-black font-bold px-7 py-3.5 rounded-full hover:opacity-90 transition-opacity text-[0.95rem] shadow-[0_0_30px_rgba(245,166,35,0.3)]">
                ✉ Liên hệ tư vấn ERP
              </Link>
              <Link href="/#download"
                className="inline-flex items-center gap-2 bg-white/[0.06] text-white font-semibold px-7 py-3.5 rounded-full border border-white/[0.12] hover:border-[#F5A623] hover:text-[#F5A623] transition-all text-[0.95rem]">
                📲 Tải MAOI POS trước
              </Link>
            </div>

            <p className="text-[#444] text-[0.75rem] mt-6">
              Bắt đầu với MAOI POS miễn phí · Nâng cấp lên ERP bất kỳ lúc nào · Không mất dữ liệu
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
