import Link from 'next/link'

export default function CtaBanner() {
  return (
    <section id="download" className="py-section-half px-page bg-[#1a1a1a] text-white text-center relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(15,123,108,0.25) 0%, transparent 70%)' }} />
      <div className="relative z-10 max-w-[560px] mx-auto">
        <h2 className="font-sans font-black text-[clamp(1.8rem,4vw,3rem)] tracking-tight leading-tight mb-3">
          Bắt đầu ngay hôm nay
          <br />
          <span className="font-display font-normal italic text-[#c5e8e3]">— miễn phí 1 năm</span>
        </h2>
        <p className="text-white/60 mb-8 font-light">
          Cài đặt chưa đến 5 phút. Không cần thẻ tín dụng. Không cần mua thêm thiết bị.
        </p>
        <div className="flex flex-wrap gap-3 justify-center mb-6">
          <Link href="#"
            className="inline-flex items-center gap-2 bg-white text-[#1a1a1a] font-bold
                       px-8 py-3.5 rounded-full hover:-translate-y-0.5 transition-transform text-[1rem]">
            🍎 App Store
          </Link>
          <Link href="#"
            className="inline-flex items-center gap-2 bg-transparent text-white font-semibold
                       px-8 py-3.5 rounded-full border border-white/30 hover:border-white transition-colors text-[1rem]">
            🤖 Google Play
          </Link>
        </div>
        <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 text-[12px] text-white/65">
          🎁 Miễn phí 1 năm · DT &lt; 500 Tr · Không cần thẻ
        </div>
      </div>
    </section>
  )
}
