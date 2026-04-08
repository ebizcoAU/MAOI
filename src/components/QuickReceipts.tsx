// src/components/QuickReceipts.tsx
export default function QuickReceipts() {
  return (
    <section id="receipts" className="py-section-half px-page bg-white">
      <div className="max-w-[1100px] mx-auto">
        <div className="text-center max-w-[560px] mx-auto reveal mb-14">
          <p className="text-xs font-bold tracking-[0.13em] uppercase text-[#0F7B6C] mb-3">Quick Receipts</p>
          <h2 className="font-sans font-black text-[clamp(2rem,3.5vw,3rem)] tracking-tight leading-tight mb-4">
            Chứng từ mua hàng<br />từ nhà cung cấp không hóa đơn
          </h2>
          <p className="text-[#6b7280] font-light leading-relaxed">
            Mua hàng từ chợ, nông dân, tiểu thương — không có hóa đơn VAT? Má ơi tạo bằng chứng mua hàng hợp lệ để bảo vệ bạn và khấu trừ thuế.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 reveal">

          {/* Option A */}
          <div className="bg-white border border-[#1DB954]/25 rounded-2xl overflow-hidden">
            <div className="bg-[#166534] px-6 py-4">
              <div className="text-[0.8rem] font-bold tracking-[0.15em] uppercase text-white/50 mb-1">PHƯƠNG ÁN A</div>
              <div className="font-sans font-black text-xl text-white">Nhà cung cấp dùng Má ơi</div>
              <div className="text-white/60 text-[0.875rem] mt-1">Cả hai bên đều dùng app — bằng chứng hai chiều</div>
            </div>
            <div className="p-6 space-y-4">
              {[
                { n: '1', text: 'Người mua nhấn "Lấy chứng từ mua hàng"' },
                { n: '2', text: 'Má ơi tạo mã QR với chi tiết giao dịch' },
                { n: '3', text: 'Nhà cung cấp quét QR bằng Má ơi của họ' },
                { n: '4', text: 'Cả hai hệ thống ghi nhận hash đối xứng — chống giả mạo' },
              ].map(s => (
                <div key={s.n} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#1DB954]/15 border border-[#1DB954]/30 flex items-center justify-center text-[0.8rem] font-black text-[#1DB954] flex-shrink-0 mt-0.5">
                    {s.n}
                  </div>
                  <p className="text-[0.875rem] text-[#9ca3af] leading-relaxed">{s.text}</p>
                </div>
              ))}
              <div className="bg-[#1DB954]/8 border border-[#1DB954]/20 rounded-xl p-3 flex gap-3">
                <span>🔐</span>
                <div className="text-[0.8rem] text-[#6b7280]">
                  Kết quả: <span className="text-[#1DB954] font-bold">Hash lưu trữ bilateral</span> — bằng chứng không thể chỉnh sửa, tích hợp vào hóa đơn điện tử nếu cần.
                </div>
              </div>
            </div>
          </div>

          {/* Option B */}
          <div className="bg-white border border-[#F5A623]/25 rounded-2xl overflow-hidden">
            <div className="bg-[#92400e] px-6 py-4">
              <div className="text-[0.8rem] font-bold tracking-[0.15em] uppercase text-white/50 mb-1">PHƯƠNG ÁN B</div>
              <div className="font-sans font-black text-xl text-white">Nhà cung cấp không dùng app</div>
              <div className="text-white/60 text-[0.875rem] mt-1">Chụp CCCD + GPS + ảnh hàng hóa</div>
            </div>
            <div className="p-6 space-y-3">
              <div className="text-[0.8rem] font-bold text-[#d97706] mb-1">Người mua thu thập:</div>
              {[
                { icon: '🪪', label: 'Quét CCCD người bán', sub: 'Xác minh danh tính' },
                { icon: '📸', label: 'Chụp ảnh người bán cầm hàng', sub: 'Bằng chứng giao nhận' },
                { icon: '📍', label: 'GPS tự động', sub: 'Tọa độ giao dịch' },
                { icon: '⏰', label: 'Timestamp đóng dấu', sub: 'Thời gian không thể giả mạo' },
                { icon: '💰', label: 'Số tiền & mô tả hàng hóa', sub: 'Nhập hoặc nói bằng giọng' },
              ].map(f => (
                <div key={f.label} className="flex items-center gap-3 bg-[#111] rounded-xl px-4 py-2.5">
                  <span className="text-lg">{f.icon}</span>
                  <div>
                    <div className="text-[0.875rem] font-semibold text-white">{f.label}</div>
                    <div className="text-[0.8rem] text-[#9ca3af]">{f.sub}</div>
                  </div>
                </div>
              ))}
              <div className="bg-[#F59E0B]/8 border border-[#F5A623]/20 rounded-xl p-3 mt-2">
                <div className="text-[0.75rem] font-bold text-[#d97706] mb-1">⚖️ Bảo vệ pháp lý</div>
                <div className="text-[0.8rem] text-[#6b7280]">
                  Hash = SHA256(CCCD + timestamp + GPS + số tiền). Bằng chứng đủ điều kiện khấu trừ chi phí và chứng minh thiện chí mua hàng trước pháp luật.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}