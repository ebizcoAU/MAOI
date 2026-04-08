import VideoChip from './VideoChip'

const commands = [
  {
    wake: '🎤 Má ơi…',
    text: '"Bán 2 ký thịt ba chỉ 300 nghìn tiền mặt"',
    tags: [
      { label: 'Bán hàng',   style: 'bg-[#1DB954]/10 text-[#1DB954] border-[#1DB954]/20' },
      { label: 'Tiền mặt',   style: 'bg-[#6496ff]/10 text-[#6496ff] border-[#6496ff]/20' },
    ],
  },
  {
    wake: '🎤 Má ơi…',
    text: '"Mua 5 ký gạo ST25 150 nghìn chuyển khoản"',
    tags: [
      { label: 'Nhập hàng',  style: 'bg-[#0F7B6C]/10 text-[#0F7B6C] border-[#0F7B6C]/20' },
      { label: 'Chuyển khoản', style: 'bg-[#6496ff]/10 text-[#6496ff] border-[#6496ff]/20' },
    ],
  },
  {
    wake: '🎤 Má ơi…',
    text: '"Bán rau cải 20 nghìn cho nợ"',
    tags: [
      { label: 'Bán hàng',   style: 'bg-[#1DB954]/10 text-[#1DB954] border-[#1DB954]/20' },
      { label: 'Ghi nợ',     style: 'bg-[#F59E0B]/10 text-[#d97706] border-[#F5A623]/20' },
    ],
  },
]

const chips = [
  { label: '🔴 Bán',       style: 'bg-[#0F7B6C]/15 border-[#0F7B6C]/30 text-[#0F7B6C]' },
  { label: '🥩 Thịt ba chỉ', style: 'bg-[#F59E0B]/10 border-[#F5A623]/30 text-[#d97706]' },
  { label: '📦 2 ký',      style: 'bg-[#1DB954]/10 border-[#1DB954]/30 text-[#1DB954]' },
  { label: '💰 300K',      style: 'bg-[#1DB954]/10 border-[#1DB954]/30 text-[#1DB954]' },
  { label: '💵 Tiền mặt',  style: 'bg-[#6496ff]/10 border-[#6496ff]/30 text-[#6496ff]' },
]

export default function VoiceSection() {
  return (
    <section id="voice" className="py-section-half px-page bg-[#fafaf9] relative overflow-hidden">
      {/* voice-demo.jpg — blurred atmospheric background, +15% brightness */}
      <img
        src="/images/voice-demo.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center
                   opacity-[0.27] brightness-[1.38] blur-sm scale-105 pointer-events-none"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0D0D0D]/45 via-transparent to-[#0D0D0D]/45 pointer-events-none" />

      <div className="relative z-10 grid md:grid-cols-2 gap-20 items-center max-w-[1100px] mx-auto reveal">

        {/* Left — copy + command examples */}
        <div>
          <p className="text-xs font-bold tracking-[0.13em] uppercase text-[#0F7B6C] mb-3">
            Trợ lý AI giọng nói
          </p>
          <h2 className="font-sans font-black text-[clamp(2rem,3.5vw,3rem)] tracking-tight leading-tight mb-4">
            Nói là xong.<br />Không cần gõ.
          </h2>
          <p className="text-[#6b7280] font-light leading-relaxed mb-8">
            Chỉ cần nói từ đánh thức{' '}
            <strong className="text-[#1a1a1a] font-semibold">"Má ơi"</strong>{' '}
            (hoặc tên tùy chỉnh), Má ơi sẽ tự nhận diện món hàng, số lượng, giá cả và
            phương thức thanh toán — nhờ AI GPT-4o.
          </p>

          <p className="font-bold text-sm mb-4">Ví dụ lệnh giọng nói:</p>
          <div className="space-y-3">
            {commands.map((c) => (
              <div
                key={c.text}
                className="bg-white border border-[#e5e7eb] rounded-xl p-4
                           hover:border-[#0F7B6C]/35 transition-colors"
              >
                <div className="text-xs text-[#0F7B6C] font-bold tracking-wide mb-1">{c.wake}</div>
                <div className="text-[0.9375rem] text-[#1a1a1a] italic font-light mb-2">{c.text}</div>
                <div className="flex gap-1.5 flex-wrap">
                  {c.tags.map((t) => (
                    <span
                      key={t.label}
                      className={`text-[0.8rem] px-2 py-0.5 rounded-full font-semibold border ${t.style}`}
                    >
                      {t.label}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — live demo card */}
        <div>
          <div className="bg-white border border-[#e5e7eb] rounded-2xl overflow-hidden
                          shadow-[0_24px_80px_rgba(0,0,0,0.5)]">
            {/* Header */}
            <div className="bg-[#111] px-5 py-3.5 border-b border-white/[0.08] flex items-center gap-3">
              <div className="w-8 h-8 bg-[#0F7B6C] rounded-full flex items-center justify-center
                              text-sm mic-ring flex-shrink-0">
                🎤
              </div>
              <div>
                <div className="font-bold text-[0.875rem] text-white">Trợ lý Má ơi</div>
                <div className="text-xs text-[#1DB954] font-semibold">🟢 Đang nghe…</div>
              </div>
            </div>

            {/* Transcript */}
            <div className="px-5 py-4 bg-white/[0.04] border-b border-white/[0.08] min-h-[80px]">
              <div className="text-[0.8rem] text-[#9ca3af] uppercase tracking-widest mb-1.5">
                Lời nói của bạn
              </div>
              <div className="text-[1rem] italic font-light text-white/90">
                "Má ơi, bán 2 ký thịt ba chỉ 300 nghìn tiền mặt"
                <span className="inline-block w-0.5 h-3.5 bg-[#0F7B6C] ml-0.5 animate-blink align-middle" />
              </div>
            </div>

            {/* AI result chips */}
            <div className="px-5 py-4">
              <div className="text-[0.8rem] text-[#9ca3af] uppercase tracking-widest mb-3">
                AI đã nhận diện
              </div>
              <div className="flex flex-wrap gap-2">
                {chips.map((c) => (
                  <span
                    key={c.label}
                    className={`px-3 py-1 rounded-full text-xs font-semibold border ${c.style}`}
                  >
                    {c.label}
                  </span>
                ))}
              </div>
            </div>

            {/* Countdown bar */}
            <div className="mx-5 mb-4 bg-[#1DB954]/8 border border-[#1DB954]/20 rounded-xl
                            px-3.5 py-2.5 flex items-center gap-3">
              <div className="flex-1">
                <div className="text-[0.8rem] text-[#6b7280] font-semibold mb-1">Tự động lưu sau 5 giây hoặc xác nhận đúng hay sai</div>
                <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-[#1DB954] rounded-full animate-countdown w-full" />
                </div>
              </div>
              <div className="text-xs text-[#1DB954] font-semibold whitespace-nowrap">✓ Xác nhận</div>
            </div>
          </div>
        </div>
      </div>
      {/* D-307 — training video link */}
      <div className="flex justify-center mt-8">
        <VideoChip seriesId="ivr-advanced" label="Video hướng dẫn · AI Giọng nói IVR" />
      </div>
    </section>
  )
}