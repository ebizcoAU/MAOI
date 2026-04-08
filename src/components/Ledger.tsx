import VideoChip from './VideoChip'
// ── Purchase IVR demo data ────────────────────────────────────────────────────
const purchaseItems = [
  { emoji: '🥩', name: 'Thịt bò',   qty: '10 kg', unit: '' },
  { emoji: '🦴', name: 'Xương bò',  qty: '20 kg', unit: '' },
]

const purchaseChips = [
  { label: '📥 Nhập hàng',              style: 'bg-[#0F7B6C]/10 text-[#0F7B6C] border-[#0F7B6C]/25' },
  { label: '🥩 Thịt bò · 10kg',        style: 'bg-[#F59E0B]/10 text-[#d97706] border-[#F5A623]/25' },
  { label: '🦴 Xương bò · 20kg',       style: 'bg-[#F59E0B]/10 text-[#d97706] border-[#F5A623]/25' },
  { label: '💰 20.500.000đ',            style: 'bg-[#1DB954]/10 text-[#1DB954] border-[#1DB954]/25' },
  { label: '👩 Chị Hai bán thịt',      style: 'bg-[#6496ff]/10 text-[#6496ff] border-[#6496ff]/25' },
  { label: '💳 Trả tài khoản',         style: 'bg-[#6496ff]/10 text-[#6496ff] border-[#6496ff]/25' },
  { label: '🗂️ Chi phí: Nguyên liệu', style: 'bg-[#a855f7]/10 text-[#a855f7] border-[#a855f7]/25' },
]

// ── Ledger transaction data ───────────────────────────────────────────────────
const transactions = [
  { dot: 'bg-[#1DB954]', name: 'Thịt ba chỉ — 2kg', meta: 'Bán · Tiền mặt',          amt: '+300K', amtColor: 'text-[#1DB954]', time: '10:32' },
  { dot: 'bg-[#0F7B6C]', name: 'Gạo ST25 — 5kg',    meta: 'Mua · Chuyển khoản',      amt: '−150K', amtColor: 'text-[#0F7B6C]', time: '08:15' },
  { dot: 'bg-[#F59E0B]', name: 'Rau cải — 1 bó',    meta: 'Bán · Ghi nợ — Chị Lan', amt: 'Nợ 20K', amtColor: 'text-[#d97706]', time: '14:47' },
]

const checkItems = [
  'Lọc theo Bán / Mua / Chi phí / Thuế',
  'Tự động ghi nhận chi phí khi nhập hàng bằng giọng nói',
  'Tự động phân loại chi phí: nguyên liệu, vận chuyển, thuê mặt bằng…',
  'Tổng kết ngày, tuần, tháng tự động',
  'Xóa giao dịch vuốt trái',
  'Lưu trữ cục bộ — dữ liệu không rời thiết bị',
  'Xuất báo cáo để nộp thuế',
]

export default function Ledger() {
  return (
    <>
    <section id="ledger" className="py-section-half px-page bg-[#fafaf9]">
      <div className="grid md:grid-cols-2 gap-20 items-center max-w-[1100px] mx-auto reveal">

        {/* Left */}
        <div>
          <p className="text-xs font-bold tracking-[0.13em] uppercase text-[#0F7B6C] mb-3">
            Sổ sách điện tử
          </p>
          <h2 className="font-sans font-black text-[clamp(2rem,3.5vw,3rem)] tracking-tight leading-tight mb-4">
            Ghi chép thông minh,<br />báo cáo rõ ràng
          </h2>
          <p className="text-[#6b7280] font-light leading-relaxed">
            Không cần sổ tay, không cần bảng tính. Mọi giao dịch được lưu trữ theo dòng thời gian,
            lọc và xuất báo cáo chỉ bằng một chạm.
          </p>
          <ul className="mt-7 space-y-3">
            {checkItems.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-[0.9375rem] text-[#6b7280] font-light">
                <span
                  className="w-[18px] h-[18px] rounded-full bg-[#1DB954]/12 border border-[#1DB954]/30
                             flex items-center justify-center text-[#1DB954] text-[0.8rem] font-bold
                             flex-shrink-0 mt-0.5"
                >
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Right — ledger mockup */}
        <div className="bg-white border border-[#e5e7eb] rounded-2xl overflow-hidden
                        shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
          {/* Header */}
          <div className="bg-[#111] px-5 py-3.5 border-b border-white/[0.08] flex justify-between items-center">
            <span className="font-sans font-black text-[0.9375rem] text-white">📚 Sổ Sách</span>
            <span className="text-xs text-[#9ca3af]">Tháng 3 / 2026</span>
          </div>

          {/* Monthly summary */}
          <div className="grid grid-cols-3 gap-2.5 p-4 bg-white/[0.04] border-b border-white/[0.08]">
            {[
              { val: '12.4M', label: '💰 Doanh thu', color: 'text-[#1DB954]' },
              { val: '5.2M',  label: '💸 Chi phí',   color: 'text-[#0F7B6C]' },
              { val: '7.2M',  label: '✅ Lãi ròng',  color: 'text-[#d97706]' },
            ].map((s) => (
              <div key={s.label}>
                <div className={`font-sans font-black text-base tracking-tight ${s.color}`}>{s.val}</div>
                <div className="text-[0.8rem] text-[#6b7280] mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Filter tabs */}
          <div className="flex border-b border-[#e5e7eb]">
            {['Tất cả', 'Bán', 'Mua', 'Thuế'].map((f, i) => (
              <div
                key={f}
                className={`flex-1 py-2.5 text-center text-[0.8rem] font-semibold
                            border-r border-[#e5e7eb] last:border-r-0
                            ${i === 0 ? 'text-[#0F7B6C] bg-[#0F7B6C]/5' : 'text-[#6b7280]'}`}
              >
                {f}
              </div>
            ))}
          </div>

          {/* Day header */}
          <div className="flex justify-between px-4 py-2 bg-white/[0.02] text-[0.8rem] font-bold text-[#6b7280] uppercase tracking-wide">
            <span>📅 HÔM NAY · 8/3/2026</span>
            <span className="text-[#1DB954]">Tổng: 1.2M</span>
          </div>

          {/* Transactions */}
          {transactions.map((t) => (
            <div
              key={t.name}
              className="flex items-center gap-2.5 px-4 py-2.5 border-b border-[#f3f4f6]
                         hover:bg-white/[0.02] transition-colors"
            >
              <div className={`w-2 h-2 rounded-full flex-shrink-0 ${t.dot}`} />
              <div className="flex-1">
                <div className="text-[0.8rem] font-medium">{t.name}</div>
                <div className="text-[0.8rem] text-[#6b7280] mt-0.5">{t.meta}</div>
              </div>
              <div className="text-right">
                <div className={`text-[0.875rem] font-bold ${t.amtColor}`}>{t.amt}</div>
                <div className="text-[0.75rem] text-[#6b7280]">{t.time}</div>
              </div>
            </div>
          ))}

          {/* Yesterday header */}
          <div className="flex justify-between px-4 py-2 bg-white/[0.02] text-[0.8rem] font-bold text-[#6b7280] uppercase tracking-wide">
            <span>📅 HÔM QUA · 7/3/2026</span>
            <span className="text-[#1DB954]">Tổng: 980K</span>
          </div>
          <div className="flex items-center gap-2.5 px-4 py-2.5">
            <div className="w-2 h-2 bg-[#1DB954] rounded-full flex-shrink-0" />
            <div className="flex-1">
              <div className="text-[0.8rem] font-medium">Phở bò — 5 tô</div>
              <div className="text-[0.8rem] text-[#6b7280]">Bán · Tiền mặt</div>
            </div>
            <div className="text-right">
              <div className="text-[0.875rem] font-bold text-[#1DB954]">+325K</div>
              <div className="text-[0.75rem] text-[#6b7280]">07:30</div>
            </div>
          </div>
        </div>
      </div>
      {/* D-307 — training video link */}
      <div className="flex justify-center mt-8">
        <VideoChip seriesId="ledger" label="Video hướng dẫn · Sổ sách & Báo cáo" />
      </div>
    </section>
    {/* ── Purchasing IVR section ─────────────────────────────────────────────── */}
    <section id="purchase-voice" className="py-section-half px-page bg-[#fafaf9]">
      <div className="grid md:grid-cols-2 gap-20 items-center max-w-[1100px] mx-auto reveal">

        {/* Left — copy */}
        <div>
          <p className="text-xs font-bold tracking-[0.13em] uppercase text-[#d97706] mb-3">
            Nhập hàng & Chi phí bằng giọng nói
          </p>
          <h2 className="font-sans font-black text-[clamp(2rem,3.5vw,3rem)] tracking-tight leading-tight mb-4">
            Nói một câu — AI ghi chi phí,<br />tự phân loại cho bạn
          </h2>
          <p className="text-[#6b7280] font-light leading-relaxed mb-8">
            Đọc tên hàng, số lượng, tổng tiền, tên nhà cung cấp và phương thức thanh toán
            trong cùng một câu — AI tự động ghi nhận chi phí, phân loại đúng danh mục
            (nguyên liệu, vận chuyển, mặt bằng…) và đưa thẳng vào sổ sách mà không cần bạn
            chạm màn hình.
          </p>

          {/* Example cards */}
          <p className="font-bold text-sm mb-4">Ví dụ lệnh nhập hàng:</p>
          <div className="space-y-3">
            {[
              {
                text: '"Má ơi, mua 10kg thịt bò, 20kg xương bò, tổng 20tr500, của Chị Hai bán thịt, trả tài khoản"',
                tags: [
                  { label: '📥 Nhập hàng',  style: 'bg-[#0F7B6C]/10 text-[#0F7B6C] border-[#0F7B6C]/20' },
                  { label: '👩 Chị Hai',    style: 'bg-[#6496ff]/10 text-[#6496ff] border-[#6496ff]/20' },
                  { label: '💳 Tài khoản',  style: 'bg-[#6496ff]/10 text-[#6496ff] border-[#6496ff]/20' },
                ],
              },
              {
                text: '"Má ơi, mua 50 bó rau muống 300 nghìn, anh Tư rau củ giao sáng, tiền mặt"',
                tags: [
                  { label: '📥 Nhập hàng',  style: 'bg-[#0F7B6C]/10 text-[#0F7B6C] border-[#0F7B6C]/20' },
                  { label: '👨 Anh Tư',     style: 'bg-[#6496ff]/10 text-[#6496ff] border-[#6496ff]/20' },
                  { label: '💵 Tiền mặt',   style: 'bg-[#1DB954]/10 text-[#1DB954] border-[#1DB954]/20' },
                ],
              },
            ].map((c) => (
              <div
                key={c.text}
                className="bg-white border border-[#e5e7eb] rounded-xl p-4
                           hover:border-[#F5A623]/35 transition-colors"
              >
                <div className="text-xs text-[#d97706] font-bold tracking-wide mb-1">🎤 Má ơi…</div>
                <div className="text-[0.875rem] text-[#1a1a1a] italic font-light mb-2">{c.text}</div>
                <div className="flex gap-1.5 flex-wrap">
                  {c.tags.map((t) => (
                    <span key={t.label} className={`text-[0.8rem] px-2 py-0.5 rounded-full font-semibold border ${t.style}`}>
                      {t.label}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — parsed purchase card */}
        <div>
          <div className="bg-white border border-[#e5e7eb] rounded-2xl overflow-hidden
                          shadow-[0_24px_80px_rgba(0,0,0,0.5)]">

            {/* Header */}
            <div className="bg-[#111] px-5 py-3.5 border-b border-white/[0.08] flex items-center gap-3">
              <div className="w-8 h-8 bg-[#F59E0B] rounded-full flex items-center justify-center
                              text-sm flex-shrink-0 mic-ring">
                🎤
              </div>
              <div>
                <div className="font-bold text-[0.875rem] text-white">Trợ lý Má ơi</div>
                <div className="text-xs text-[#1DB954] font-semibold">🟢 Đang nghe…</div>
              </div>
            </div>

            {/* Transcript */}
            <div className="px-5 py-4 bg-white/[0.04] border-b border-white/[0.08]">
              <div className="text-[0.8rem] text-[#9ca3af] uppercase tracking-widest mb-1.5">
                Lời nói của bạn
              </div>
              <div className="text-[0.9375rem] italic font-light text-white/90 leading-relaxed">
                "Má ơi, mua 10kg thịt bò, 20kg xương bò, tổng 20tr500, của Chị Hai bán thịt, trả tài khoản"
                <span className="inline-block w-0.5 h-3.5 bg-[#F59E0B] ml-0.5 animate-blink align-middle" />
              </div>
            </div>

            {/* AI chips */}
            <div className="px-5 py-4 border-b border-white/[0.08]">
              <div className="text-[0.8rem] text-[#9ca3af] uppercase tracking-widest mb-3">
                AI đã nhận diện
              </div>
              <div className="flex flex-wrap gap-2">
                {purchaseChips.map((c) => (
                  <span key={c.label} className={`px-3 py-1 rounded-full text-xs font-semibold border ${c.style}`}>
                    {c.label}
                  </span>
                ))}
              </div>
            </div>

            {/* Parsed line items */}
            <div className="px-5 py-4 border-b border-white/[0.08]">
              <div className="text-[0.8rem] text-[#9ca3af] uppercase tracking-widest mb-3">
                Dòng hàng nhập
              </div>
              <div className="space-y-2">
                {purchaseItems.map((item) => (
                  <div key={item.name}
                    className="flex items-center justify-between bg-white/[0.06] border border-white/[0.10]
                               rounded-lg px-3.5 py-2.5">
                    <div className="flex items-center gap-2.5">
                      <span className="text-base">{item.emoji}</span>
                      <span className="text-[0.8rem] font-medium text-white/90">{item.name}</span>
                    </div>
                    <span className="text-[0.8rem] font-bold text-[#d97706]">{item.qty}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Summary row */}
            <div className="px-5 py-3.5 bg-[#F59E0B]/5 border-b border-[#F5A623]/15
                            flex items-center justify-between">
              <div>
                <div className="text-[0.8rem] text-[#9ca3af] mb-0.5">Nhà cung cấp</div>
                <div className="text-[0.8rem] font-semibold text-[#1a1a1a]">👩 Chị Hai bán thịt</div>
              </div>
              <div className="text-right">
                <div className="text-[0.8rem] text-[#9ca3af] mb-0.5">Tổng chi</div>
                <div className="text-[1rem] font-black text-[#0F7B6C]">−20.500.000đ</div>
              </div>
            </div>

            {/* Expense category row */}
            <div className="px-5 py-3 bg-[#a855f7]/5 border-b border-[#a855f7]/15
                            flex items-center justify-between">
              <div>
                <div className="text-[0.8rem] text-[#9ca3af] mb-0.5">Tự động phân loại chi phí</div>
                <div className="text-[0.8rem] font-semibold text-[#a855f7]">🗂️ Nguyên liệu · Thực phẩm tươi sống</div>
              </div>
              <span className="text-[0.8rem] px-2.5 py-1 rounded-full border bg-[#a855f7]/10 text-[#a855f7] border-[#a855f7]/25 font-semibold whitespace-nowrap">
                ✦ AI phân loại
              </span>
            </div>

            {/* Payment method + confirm bar */}
            <div className="mx-5 my-4 bg-[#1DB954]/8 border border-[#1DB954]/20 rounded-xl
                            px-3.5 py-2.5 flex items-center gap-3">
              <div className="flex-1">
                <div className="text-[0.8rem] text-[#6b7280] font-semibold mb-1">
                  💳 Trả tài khoản · Tự động lưu sau 5 giây
                </div>
                <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-[#1DB954] rounded-full animate-countdown w-full" />
                </div>
              </div>
              <div className="text-xs text-[#1DB954] font-semibold whitespace-nowrap">✓ Xác nhận</div>
            </div>
          </div>
        </div>

      </div>
    </section>
    </>
  )
}