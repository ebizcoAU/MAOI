'use client'
import { useState } from 'react'

const industries = [
  {
    id: 'fnb', label: '🍜 Quán ăn / F&B',
    benefit: 'Biến 3 điện thoại cũ + 1 TV Box thành hệ thống nhà hàng hoàn chỉnh',
    devices: [
      { color: '#7c3aed', bg: '#ede9fe', name: '📱 Phục vụ', sub: 'Ghi order tại bàn', detail: 'Điện thoại Android cũ' },
      { color: '#0F7B6C', bg: '#e8f5f3', name: '📱 Máy chủ chính', sub: 'Chủ quán · ERP · Thuế', detail: 'Tất cả dữ liệu lưu tại đây', primary: true },
      { color: '#d97706', bg: '#fff8e6', name: '📺 Màn hình khách', sub: 'Giỏ hàng live · Tổng tiền', detail: 'TV Box ~400K' },
      { color: '#dc2626', bg: '#fee2e2', name: '📺 Màn hình bếp KDS', sub: 'Đơn tự hiện · Bấm xong', detail: 'TV Box / tablet cũ' },
      { color: '#d97706', bg: '#fff8e6', name: '📲 Kiosk tự gọi món', sub: 'Khách tự đặt · QR payment', detail: 'Không cần nhân viên' },
      { color: '#2563eb', bg: '#dbeafe', name: '📺 Bảng số thứ tự', sub: 'Khách biết khi nào lấy', detail: 'TV bất kỳ + TV Box' },
    ],
  },
  {
    id: 'hotel', label: '🏠 Khách sạn / Nhà trọ',
    benefit: 'Không cần lễ tân trực đêm — khách tự check-in, khoá tự mở, doanh thu tự ghi',
    devices: [
      { color: '#d97706', bg: '#fff8e6', name: '📲 Self check-in', sub: 'Khách tự nhận phòng', detail: 'Quét CCCD · QR payment' },
      { color: '#0F7B6C', bg: '#e8f5f3', name: '📱 Máy chủ chính', sub: 'Điện · nước · lịch thuê', detail: 'Doanh thu · Thuế · Lương', primary: true },
      { color: '#7c3aed', bg: '#ede9fe', name: '🔐 Khoá cửa thông minh', sub: 'Mở tự động khi check-in', detail: 'Khoá khi check-out' },
      { color: '#2563eb', bg: '#dbeafe', name: '📺 Sơ đồ phòng', sub: 'Trống · Có khách · Dọn', detail: 'Real-time · TV Box' },
      { color: '#059669', bg: '#d1fae5', name: '🧹 Lịch dọn phòng', sub: 'Tự nhắc sau check-out', detail: 'Nhân viên xác nhận' },
      { color: '#dc2626', bg: '#fee2e2', name: '⚡ Điện · nước · dịch vụ', sub: 'Tự tính tiền · hoá đơn', detail: 'Nhập số khi check-out' },
    ],
  },
  {
    id: 'retail', label: '🛒 Tạp hoá / Bán lẻ',
    benefit: 'Camera điện thoại thay máy quét — 10,000 SKU tra cứu <50ms, offline 100%',
    devices: [
      { color: '#7c3aed', bg: '#ede9fe', name: '📱 Thu ngân', sub: 'Camera quét EAN-13', detail: 'Không mua máy quét riêng' },
      { color: '#0F7B6C', bg: '#e8f5f3', name: '📱 Máy chủ chính', sub: '10,000+ SKU offline', detail: 'Tra cứu <50ms', primary: true },
      { color: '#d97706', bg: '#fff8e6', name: '📺 Màn hình khách', sub: 'Giỏ hàng cập nhật live', detail: 'TV Box ~400K' },
      { color: '#059669', bg: '#d1fae5', name: '📱 Kiểm kho', sub: 'Quét khi xếp hàng lên kệ', detail: 'Đồng thời với thu ngân' },
      { color: '#dc2626', bg: '#fee2e2', name: '📲 Tự thanh toán', sub: 'Khách tự quét hàng', detail: 'QR · không cần thủ quỹ' },
      { color: '#2563eb', bg: '#dbeafe', name: '📱 Nhân viên', sub: 'Xem tồn kho · nhận hàng', detail: 'Báo hết hàng tức thì' },
    ],
  },
  {
    id: 'service', label: '✂️ Dịch vụ / Spa',
    benefit: 'Khách thấy số · Thợ thấy lịch · Chủ thấy tiền — tất cả real-time qua WiFi',
    devices: [
      { color: '#d97706', bg: '#fff8e6', name: '📲 Đặt lịch hẹn', sub: 'Khách tự chọn giờ · thợ', detail: 'Kiosk tablet tại quầy' },
      { color: '#0F7B6C', bg: '#e8f5f3', name: '📱 Máy chủ chính', sub: 'Lịch hẹn · Nhân viên', detail: 'Lương thợ · Thuế', primary: true },
      { color: '#7c3aed', bg: '#ede9fe', name: '📱 Nhân viên / Thợ', sub: 'Xem lịch của mình', detail: 'Cập nhật trạng thái' },
      { color: '#2563eb', bg: '#dbeafe', name: '📺 Bảng số chờ', sub: 'Số thứ tự · Thời gian chờ', detail: 'TV Box treo tường' },
      { color: '#059669', bg: '#d1fae5', name: '💳 Thu tiền', sub: 'Tiền mặt · QR · Ghi nợ', detail: 'Hoá đơn tự động' },
      { color: '#6b7280', bg: '#f3f4f6', name: '👤 Hồ sơ khách', sub: 'Lịch sử · Sở thích', detail: 'Nhắc lịch tiếp theo' },
    ],
  },
]

export default function IndustryTabs() {
  const [active, setActive] = useState(0)
  const ind = industries[active]

  return (
    <div className="hidden md:block">
    <section id="industries" className="py-section-half px-page bg-white">
      <div className="max-w-[1100px] mx-auto">
        <div className="text-center max-w-[560px] mx-auto reveal mb-8">
          <p className="text-[13px] font-black tracking-[0.15em] uppercase text-[#0F7B6C] mb-3">Ngành nghề</p>
          <h2 className="font-sans font-black text-[clamp(2rem,3.5vw,3rem)] tracking-tight leading-tight text-[#1a1a1a]">
            Mọi loại hình{' '}
            <span className="font-display font-normal italic text-[#0F7B6C]">kinh doanh</span>
          </h2>
          <p className="text-[#6b7280] font-light mt-3">
            Cài cùng một app — chọn vai trò khác nhau. Má ơi tự điều chỉnh theo từng ngành.
          </p>
        </div>

        {/* Tab bar */}
        <div className="flex gap-2 flex-wrap mb-6 reveal">
          {industries.map((ind, i) => (
            <button key={ind.id} onClick={() => setActive(i)}
              className={`px-4 py-2 rounded-full text-[15px] font-semibold border transition-all
                ${active === i
                  ? 'bg-[#0F7B6C] text-white border-[#0F7B6C]'
                  : 'bg-white text-[#6b7280] border-[#e5e7eb] hover:border-[#0F7B6C] hover:text-[#0F7B6C]'}`}>
              {ind.label}
            </button>
          ))}
        </div>

        {/* Device grid */}
        <div className="reveal">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
            {ind.devices.map((d) => (
              <div key={d.name}
                className={`rounded-xl p-4 border transition-all ${d.primary
                  ? 'border-[#0F7B6C] ring-2 ring-[#0F7B6C]/20'
                  : 'border-[#e5e7eb]'}`}
                style={{ background: d.bg }}>
                <div className="text-[15px] font-bold mb-1" style={{ color: d.color }}>{d.name}</div>
                <div className="text-[14px] font-medium mb-1" style={{ color: d.color }}>{d.sub}</div>
                <div className="text-[13px]" style={{ color: d.color, opacity: 0.7 }}>{d.detail}</div>
                {d.primary && (
                  <div className="mt-2 text-[12px] font-black uppercase tracking-wider text-[#0F7B6C] opacity-70">
                    SERVER CHÍNH
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="bg-[#e8f5f3] border border-[#c5e8e3] rounded-xl px-5 py-3 text-[15px] font-semibold text-[#0a5c51] text-center">
            ✓ {ind.benefit}
          </div>
        </div>
      </div>
    </section>
    </div>
  )
}