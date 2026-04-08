const menuItems = [
  { emoji: '🍜', name: 'Phở bò',      price: '65K',     selected: true  },
  { emoji: '☕', name: 'Cà phê sữa',  price: '25K',     selected: false },
  { emoji: '🥩', name: 'Thịt ba chỉ', price: '150K/kg', selected: true  },
  { emoji: '🫚', name: 'Dầu ăn',      price: '45K',     selected: false },
  { emoji: '🥬', name: 'Rau cải',     price: '12K',     selected: false },
  { emoji: '🍚', name: 'Gạo ST25',    price: '35K/kg',  selected: false },
]

const orderItems = [
  { name: 'Phở bò x2',       price: '130K' },
  { name: 'Thịt ba chỉ 2kg', price: '300K' },
  { name: 'Cà phê x1',       price: '25K'  },
]

export default function PhoneMockup() {
  return (
    <div className="relative w-[280px]">
      {/* Phone shell */}
      <div
        className="bg-[#111] border-2 border-white/10 rounded-[36px] overflow-hidden
                   shadow-[0_40px_100px_rgba(0,0,0,0.7),0_0_0_1px_rgba(255,255,255,0.04),0_0_60px_rgba(232,56,26,0.1)]"
      >
        {/* Notch */}
        <div className="bg-[#0a0a0a] h-7 flex items-center justify-center border-b border-white/[0.06]">
          <div className="w-20 h-1.5 bg-[#222] rounded-full" />
        </div>

        {/* Status bar */}
        <div className="bg-[#0d0d0d] px-4 py-1.5 flex justify-between text-[10px] text-[#555]">
          <span>9:41</span><span>●●●</span>
        </div>

        {/* App header */}
        <div className="bg-[#141414] px-3.5 py-2.5 border-b border-white/[0.06]">
          <div className="text-xs font-bold mb-2">🛒 Bán Hàng</div>
          <div className="flex gap-2">
            {[
              { val: '1.2M', lbl: 'Hôm nay', color: 'text-[#1DB954]' },
              { val: '47',   lbl: 'Giao dịch', color: 'text-[#1DB954]' },
              { val: '3',    lbl: 'Công nợ', color: 'text-[#F5A623]' },
            ].map((s) => (
              <div
                key={s.lbl}
                className="flex-1 bg-white/[0.04] border border-white/[0.06] rounded-md px-2 py-1"
              >
                <div className={`text-[10px] font-bold ${s.color}`}>{s.val}</div>
                <div className="text-[8px] text-[#555]">{s.lbl}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Category pills */}
        <div className="flex gap-1.5 px-3 py-2 bg-[#141414] border-b border-white/[0.04] overflow-x-auto">
          {['Tất cả', '☕ Uống', '🍜 Ăn', '🥗 Rau'].map((c, i) => (
            <span
              key={c}
              className={`whitespace-nowrap px-2.5 py-1 rounded-full text-[9px] font-semibold flex-shrink-0
                          border ${i === 0
                            ? 'bg-[#E8381A] border-[#E8381A] text-white'
                            : 'border-white/10 text-[#666]'}`}
            >
              {c}
            </span>
          ))}
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-3 gap-1.5 p-2.5 bg-[#111]">
          {menuItems.map((item) => (
            <div
              key={item.name}
              className={`rounded-lg p-2 text-center border transition-colors
                          ${item.selected
                            ? 'border-[#E8381A]/60 bg-[#E8381A]/8'
                            : 'border-white/[0.07] bg-[#1a1a1a]'}`}
            >
              <div className="text-base">{item.emoji}</div>
              <div className="text-[8px] font-medium mt-0.5">{item.name}</div>
              <div className="text-[9px] text-[#E8381A] font-bold">{item.price}</div>
            </div>
          ))}
        </div>

        {/* Order panel */}
        <div className="bg-[#0d0d0d] border-t border-white/[0.08] px-3 py-2">
          <div className="flex justify-between items-center text-[10px] font-bold mb-1.5">
            <span>🧾 Đơn hàng (3)</span>
            <span className="text-[#E8381A] text-[9px]">Xóa tất</span>
          </div>
          {orderItems.map((o) => (
            <div
              key={o.name}
              className="flex justify-between text-[9px] py-1 border-b border-white/[0.04] text-[#aaa]"
            >
              <span>{o.name}</span>
              <span className="text-[#1DB954] font-semibold">{o.price}</span>
            </div>
          ))}
          <button
            className="mt-2 w-full bg-[#1DB954] text-black border-none rounded-md py-2
                       text-[10px] font-black tracking-wide"
          >
            ⚡ THANH TOÁN 455K
          </button>
        </div>

        {/* Tab bar */}
        <div className="bg-[#0a0a0a] border-t border-white/[0.08] flex pt-2 pb-1">
          {[
            { icon: '🎤', label: 'Bán Hàng', active: true  },
            { icon: '📚', label: 'Sổ Sách',  active: false },
            { icon: '👤', label: 'Tôi',      active: false },
          ].map((t) => (
            <div key={t.label} className="flex-1 text-center">
              <div className="text-sm">{t.icon}</div>
              <div className={`text-[7px] mt-0.5 ${t.active ? 'text-[#E8381A]' : 'text-[#555]'}`}>
                {t.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating mic button */}
      <div
        className="absolute bottom-20 right-3.5 w-11 h-11 bg-[#E8381A] rounded-full
                   flex items-center justify-center text-lg mic-ring z-10"
      >
        🎤
      </div>
    </div>
  )
}
