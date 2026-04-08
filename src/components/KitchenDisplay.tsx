// src/components/KitchenDisplay.tsx — VN version

const screens = [
  {
    id: 'kds',
    icon: '📺',
    title: 'Màn Hình Bếp (KDS)',
    subtitle: 'Kitchen Display System',
    color: '#E8381A',
    desc: 'Đơn hàng từ quầy bán tự động hiển thị lên màn hình bếp ngay lập tức — không cần in phiếu, không cần la to. Bếp bấm "Xong" khi món ra.',
    tags: ['2–12 màn hình', 'Không cần máy in', 'Tự động sắp xếp ưu tiên'],
    orders: [
      { id: 'B04', items: ['Phở bò ×2', 'Bún bò ×1'], time: '2 phút', status: 'cooking', color: '#F5A623' },
      { id: 'B07', items: ['Cơm tấm ×3'], time: '5 phút', status: 'ready', color: '#1DB954' },
      { id: 'B11', items: ['Bánh mì ×2', 'Nước mía ×2'], time: 'Mới', status: 'new', color: '#E8381A' },
    ],
  },
  {
    id: 'customer',
    icon: '🪟',
    title: 'Màn Hình Khách Hàng',
    subtitle: 'Customer Facing Display',
    color: '#1DB954',
    desc: 'Khách hàng thấy đơn hàng của mình đang được xác nhận — giá, món, và trạng thái. Tăng tin tưởng, giảm hỏi lại.',
    tags: ['Hiện tổng tiền', 'Xác nhận từng món', 'Hỗ trợ quảng cáo'],
    orders: [
      { id: '', items: ['Phở bò — 65K', 'Nước ngọt — 15K'], time: '', status: 'confirm', color: '#1DB954' },
    ],
  },
  {
    id: 'queue',
    icon: '🔢',
    title: 'Bảng Số Thứ Tự',
    subtitle: 'Queue Display Board',
    color: '#F5A623',
    desc: 'Bảng số thứ tự lớn trên tường hoặc TV — khách tự biết khi nào đến lượt lấy đồ. Phù hợp quán đông, tự phục vụ.',
    tags: ['Hiện trên TV/màn hình lớn', 'Âm thanh báo số', 'Tự phục vụ'],
    orders: [
      { id: '47', items: ['Đang làm'], time: '', status: 'cooking', color: '#F5A623' },
      { id: '48', items: ['Sẵn sàng — lấy đồ!'], time: '', status: 'ready', color: '#1DB954' },
      { id: '49', items: ['Đang làm'], time: '', status: 'cooking', color: '#F5A623' },
    ],
  },
]

export default function KitchenDisplay() {
  return (
    <div className="hidden md:block">
    <section id="kitchen-display" className="py-section-half px-page bg-[#0F7B6C]">
      <div className="max-w-[1100px] mx-auto">

        {/* Header */}
        <div className="text-center max-w-[640px] mx-auto reveal mb-14">
          <p className="text-xs font-bold tracking-[0.13em] uppercase text-white/60 mb-3">
            Hệ thống màn hình thông minh
          </p>
          <h2 className="font-sans font-black text-[clamp(2rem,3.5vw,3rem)] tracking-tight
                         leading-tight mb-4 text-white">
            Bếp biết ngay. Khách biết ngay.
            <br />
            <span className="text-[#9FE1CB]">Không cần la to.</span>
          </h2>
          <p className="text-white/75 font-light leading-relaxed">
            Má ơi hỗ trợ tối đa 12 màn hình cùng lúc — màn hình bếp, màn hình khách,
            bảng số thứ tự. Tất cả đồng bộ thời gian thực qua WiFi nội bộ.
          </p>
        </div>

        {/* 3 screen types */}
        <div className="grid md:grid-cols-3 gap-6 reveal mb-10">
          {screens.map((s) => (
            <div key={s.id}
              className="bg-[#111] border border-white/[0.10] rounded-2xl overflow-hidden
                         hover:-translate-y-1 transition-all duration-200">

              {/* Screen mockup */}
              <div className="bg-[#0a0a0a] p-4 border-b border-white/[0.08]">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{s.icon}</span>
                    <div>
                      <div className="font-bold text-[0.875rem] text-white">{s.title}</div>
                      <div className="text-[0.8rem] text-white/60">{s.subtitle}</div>
                    </div>
                  </div>
                  <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: s.color }} />
                </div>

                {/* Mini order cards */}
                <div className="space-y-2">
                  {s.orders.map((o, i) => (
                    <div key={i}
                      className="rounded-lg px-3 py-2 flex items-center justify-between"
                      style={{ background: `${o.color}12`, border: `1px solid ${o.color}30` }}>
                      {o.id && (
                        <div className="font-sans font-black text-sm mr-3" style={{ color: o.color }}>
                          {o.id}
                        </div>
                      )}
                      <div className="flex-1">
                        {o.items.map((item, j) => (
                          <div key={j} className="text-[0.8rem] text-white/70">{item}</div>
                        ))}
                      </div>
                      {o.time && (
                        <div className="text-[0.8rem] font-bold ml-2" style={{ color: o.color }}>{o.time}</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div className="p-5">
                <p className="text-[0.875rem] text-white/60 leading-relaxed font-light mb-4">{s.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {s.tags.map((tag) => (
                    <span key={tag}
                      className="text-[0.8rem] font-semibold px-2.5 py-1 rounded-full border"
                      style={{ color: s.color, borderColor: `${s.color}40`, background: `${s.color}10` }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Photo row */}
        <div className="grid md:grid-cols-3 gap-4 reveal mb-10">
          {[
            { img: '/images/kitchen-display.jpg',  caption: 'Màn hình bếp — đơn hàng hiển thị theo thứ tự ưu tiên' },
            { img: '/images/customer-display.jpg', caption: 'Màn hình khách — xác nhận đơn, tổng tiền, quảng cáo' },
            { img: '/images/queue-display.jpg',    caption: 'Bảng số thứ tự — hiển thị trên TV, loa báo số' },
          ].map((p) => (
            <div key={p.img} className="rounded-2xl overflow-hidden relative group">
              <img
                src={p.img}
                alt={p.caption}
                className="w-full h-[180px] object-cover brightness-[0.85]
                           group-hover:brightness-[1.0] transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/80 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 px-4 pb-3">
                <p className="text-[0.8rem] text-white/80 leading-snug">{p.caption}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Specs row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 reveal">
          {[
            { val: '12',     unit: ' màn hình',  label: 'Tối đa đồng thời',   col: 'text-[#0F7B6C]' },
            { val: '<0.5',   unit: 's',           label: 'Độ trễ truyền lệnh', col: 'text-[#1DB954]' },
            { val: '100%',   unit: '',            label: 'Hoạt động offline',   col: 'text-[#d97706]' },
            { val: 'Android',unit: ' / TV',       label: 'Bất kỳ thiết bị nào', col: 'text-white' },
          ].map((s) => (
            <div key={s.label}
              className="bg-white/[0.12] border border-white/[0.15] rounded-2xl p-5 text-center">
              <div className={`font-sans font-black text-2xl mb-1 ${s.col}`}>
                {s.val}<span className="text-base">{s.unit}</span>
              </div>
              <div className="text-[0.875rem] text-white/60">{s.label}</div>
            </div>
          ))}
        </div>

      </div>
    </section>
    </div>
  )
}