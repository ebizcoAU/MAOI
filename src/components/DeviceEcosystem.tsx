export default function DeviceEcosystem() {
  const devices = [
    { emoji: '📱', name: 'Điện thoại Android cũ', sub: 'Thu ngân · Phục vụ · Kiểm kho', price: '0đ — dùng máy có sẵn', highlight: false },
    { emoji: '📱', name: 'iPhone cũ', sub: 'Tất cả vai trò trừ DISPLAY', price: '0đ — dùng máy có sẵn', highlight: false },
    { emoji: '📟', name: 'Tablet Android cũ', sub: 'Kiosk · Màn hình khách · KDS', price: '0đ — dùng máy có sẵn', highlight: false },
    { emoji: '📺', name: 'Android TV Box', sub: 'KDS · Bảng số · Bảng giá', price: '~350–500K · cắm HDMI vào TV cũ', highlight: true },
    { emoji: '💻', name: 'Android Laptop', sub: 'PRIMARY WORKSTATION · 32 thiết bị', price: 'Hiệu năng tối đa', highlight: false },
    { emoji: '🖥️', name: 'Bất kỳ TV nào', sub: 'Gắn TV Box vào cổng HDMI', price: 'TV đang có · không mua thêm', highlight: false },
  ]

  return (
    <div className="hidden md:block">
    <section className="py-section-half px-page bg-[#fafaf9]">
      <div className="max-w-[1100px] mx-auto">
        <div className="text-center max-w-[560px] mx-auto reveal mb-10">
          <p className="text-[12px] font-black tracking-[0.15em] uppercase text-[#0F7B6C] mb-3">Thiết bị</p>
          <h2 className="font-sans font-black text-[clamp(2rem,3.5vw,3rem)] tracking-tight leading-tight text-[#1a1a1a]">
            Mọi thiết bị{' '}
            <span className="font-display font-normal italic text-[#0F7B6C]">đều dùng được</span>
          </h2>
          <p className="text-[#6b7280] font-light mt-3">
            Cài cùng một app — chọn vai trò khác nhau. Không cần mua thêm thiết bị chuyên dụng.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 reveal mb-6">
          {devices.map((d) => (
            <div key={d.name}
              className={`bg-white rounded-xl p-4 text-center border transition-all hover:-translate-y-1 hover:shadow-md
                ${d.highlight
                  ? 'border-[#F59E0B] ring-2 ring-[#F59E0B]/20'
                  : 'border-[#e5e7eb]'}`}>
              <div className="text-3xl mb-2">{d.emoji}</div>
              <div className="text-[15px] font-bold text-[#1a1a1a] mb-1">{d.name}</div>
              <div className="text-[13px] text-[#6b7280] mb-2">{d.sub}</div>
              <div className={`text-[13px] font-bold ${d.highlight ? 'text-[#d97706]' : 'text-[#0F7B6C]'}`}>
                {d.price}
              </div>
              {d.highlight && (
                <div className="mt-2 text-[12px] font-black uppercase tracking-wider text-[#d97706] bg-[#fff8e6] rounded-full px-2 py-0.5">
                  Tính năng độc đáo
                </div>
              )}
            </div>
          ))}
        </div>

        {/* QR pairing note */}
        <div className="reveal bg-white border border-[#e5e7eb] rounded-2xl p-5 flex gap-4 items-start">
          <div className="text-3xl flex-shrink-0">💡</div>
          <div>
            <div className="text-[14px] font-bold text-[#1a1a1a] mb-2">Quét QR một lần — thiết bị tự biết vai trò của mình</div>
            <ul className="space-y-1 text-[15px] text-[#6b7280]">
              {[
                'Cài app trên điện thoại mới → quét QR từ máy chủ chính',
                'Chọn vai trò: Thu ngân / Phục vụ / Bếp / Kiosk / Màn hình',
                'Lần sau mở app tự kết nối lại — không cần quét lại',
                'Không cần IT, không cần cấu hình router, không cần internet',
              ].map(t => (
                <li key={t} className="flex items-start gap-1.5">
                  <span className="text-[#0F7B6C] font-bold mt-0.5">✓</span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Hardware cost comparison */}
        <div className="reveal mt-5 grid md:grid-cols-2 gap-4">
          <div className="bg-[#e8f5f3] border border-[#c5e8e3] rounded-xl p-5">
            <div className="text-[12px] font-black uppercase tracking-wider text-[#0F6E56] mb-3">
              Má ơi — dùng thiết bị sẵn có
            </div>
            <div className="space-y-2">
              {[
                ['Điện thoại Android cũ × 3', '0đ'],
                ['Tablet Android cũ × 1', '0đ'],
                ['Android TV Box × 2 (cắm TV cũ)', '~800K'],
                ['Máy quét mã vạch riêng', '0đ (dùng camera)'],
              ].map(([item, price]) => (
                <div key={item as string} className="flex justify-between text-[13px]">
                  <span className="text-[#0a5c51]">{item}</span>
                  <span className="font-bold text-[#0F7B6C]">{price}</span>
                </div>
              ))}
              <div className="flex justify-between pt-2 border-t border-[#c5e8e3] text-[14px] font-black">
                <span className="text-[#0a5c51]">Tổng phần cứng</span>
                <span className="text-[#0F7B6C]">~800K</span>
              </div>
            </div>
          </div>
          <div className="bg-[#f9fafb] border border-[#e5e7eb] rounded-xl p-5">
            <div className="text-[12px] font-black uppercase tracking-wider text-[#6b7280] mb-3">
              Setup phần cứng chuyên dụng tương đương
            </div>
            <div className="space-y-2">
              {[
                ['Máy POS chuyên dụng × 3', '12–18 Tr'],
                ['Màn hình khách riêng × 1', '3–5 Tr'],
                ['Màn hình bếp KDS × 2', '6–10 Tr'],
                ['Máy quét mã vạch × 2', '2–4 Tr'],
              ].map(([item, price]) => (
                <div key={item as string} className="flex justify-between text-[13px]">
                  <span className="text-[#6b7280]">{item}</span>
                  <span className="font-bold text-[#dc2626]">{price}</span>
                </div>
              ))}
              <div className="flex justify-between pt-2 border-t border-[#e5e7eb] text-[14px] font-black">
                <span className="text-[#374151]">Tổng phần cứng</span>
                <span className="text-[#dc2626]">~25–37 Tr</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    </div>
  )
}