'use client'
import { useState } from 'react'

const steps = [
  { time: '05:30 — Mở cửa hàng',
    ot: 'Bật nhiều app khác nhau', ob: 'App bán hàng, app sổ sách, app kho. Đợi đồng bộ. Kiểm tra xem đêm qua có ai nhập sai không.', os: 'Mất ~15 phút',
    nt: 'Nói "Má ơi, mở hàng"', nb: 'App khởi động. Tồn kho từ hôm qua còn nguyên. Báo cáo đêm qua hiện lên ngay.', ns: 'Mất ~30 giây' },
  { time: '07:15 — Khách đầu tiên',
    ot: 'Gõ tay vào app bán hàng', ob: 'Mở app, tìm sản phẩm, nhập số lượng, chọn giá, xác nhận. Khách đứng chờ.', os: 'Mất ~45 giây/đơn',
    nt: '"Má ơi, bán 2 ly cà phê 60k"', nb: 'Xong. Đơn tạo, kho trừ, sổ sách ghi, màn hình khách cập nhật. Trong 3 giây.', ns: 'Mất ~3 giây/đơn' },
  { time: '09:00 — Nhập hàng',
    ot: 'Ghi tay, nhập lại vào app kho', ob: 'Ghi vào sổ tay trước. Lúc rảnh mới mở app kho nhập lại. Hay quên, dễ lệch số. Cuối năm không biết chi phí thực là bao nhiêu.', os: 'Dễ nhầm lẫn',
    nt: '"Má ơi, mua 5kg gạo 80K, 2L dầu 45K"', nb: 'Ghi một lần bằng giọng. Má ơi tự phân loại COGS/vận hành/tài sản. Chi phí ghi đủ → MAOI so được PP1 (khoán) với PP2 (lợi nhuận) để chọn phương án thuế thấp hơn.', ns: 'Không thể quên' },
  { time: '11:30 — Giờ cao điểm',
    ot: 'App bán hàng, bếp không biết', ob: 'Phục vụ ghi order bằng giấy, chạy ra bếp la. Bếp không nhớ thứ tự. Nhầm bàn.', os: 'Hỗn loạn',
    nt: 'Order tự lên màn hình bếp', nb: 'Phục vụ ghi bằng điện thoại cũ. Bếp thấy ngay trên TV Box. Bấm xong. Không ai la to.', ns: 'Trơn tru' },
  { time: '14:00 — Kiểm kho',
    ot: 'Đóng cửa, đếm tay', ob: 'Phải tạm ngừng bán để đếm kho. Ghi vào Excel. Đối chiếu thủ công. Mất 1–2 tiếng.', os: 'Mất ~2 tiếng',
    nt: 'Nhân viên quét khi xếp hàng', nb: 'Vừa xếp hàng lên kệ vừa quét mã vạch. Kho tự cập nhật. Bán hàng không bị gián đoạn.', ns: 'Không gián đoạn' },
  { time: '17:00 — Tính lương',
    ot: 'Tính lương bằng Excel', ob: 'Mở Excel, tính giờ làm, trừ nghỉ phép, cộng lương, tính BHXH. Dễ sai. Nhân viên thắc mắc.', os: 'Mất ~1 tiếng',
    nt: 'Má ơi tính tự động', nb: 'Hỏi "Má ơi, lương tháng này bao nhiêu?" — ra ngay. Xuất phiếu lương PDF gửi Zalo.', ns: 'Mất ~30 giây' },
  { time: '20:00 — Làm sổ',
    ot: 'Mở Excel, tổng hợp thủ công', ob: 'Copy doanh thu từ app bán hàng sang Excel. Tính chi phí tay. Lo không biết thuế bao nhiêu.', os: 'Mất 1–2 tiếng',
    nt: 'Báo cáo đã có sẵn', nb: '"Má ơi, hôm nay bán được bao nhiêu?" — doanh thu, chi phí, lãi ròng, thuế ước tính. Xong.', ns: 'Mất ~10 giây' },
  { time: 'Cuối quý — Khai thuế',
    ot: 'Gom hoá đơn, gọi kế toán', ob: 'Gom hoá đơn giấy, đối chiếu số liệu, gọi kế toán, trả 500K–2Tr. Không biết PP1 hay PP2 có lợi hơn. Lo thuế sai bị phạt.', os: 'Tốn tiền + lo lắng',
    nt: 'MAOI tính PP1 vs PP2 — chọn phương án thấp hơn', nb: 'Má ơi đã ghi hết bán hàng + mua hàng. Tự so PP1 (khoán DT) và PP2 (lợi nhuận thực). Xuất XML nộp eTax. Xong.', ns: 'Tiết kiệm hàng chục triệu' },
]

export default function DayStory() {
  const [cur, setCur] = useState(0)
  const s = steps[cur]

  return (
    <section id="ngay-lam-viec" className="py-section-half px-page bg-[#fafaf9]">
      <div className="max-w-[900px] mx-auto">
        <div className="text-center max-w-[560px] mx-auto reveal mb-10">
          <p className="text-[12px] font-black tracking-[0.15em] uppercase text-[#0F7B6C] mb-3">
            Một ngày làm việc
          </p>
          <h2 className="font-sans font-black text-[clamp(2rem,3.5vw,3rem)] tracking-tight leading-tight text-[#1a1a1a]">
            Nhiều app riêng lẻ vs{' '}
            <span className="font-display font-normal italic text-[#0F7B6C]">một app duy nhất</span>
          </h2>
          <p className="text-[#6b7280] font-light mt-3">Bấm từng bước để xem sự khác biệt.</p>
        </div>

        <div className="reveal bg-white border border-[#e5e7eb] rounded-2xl p-6">
          {/* Progress dots */}
          <div className="flex gap-1.5 mb-5 flex-wrap">
            {steps.map((_, i) => (
              <button key={i} onClick={() => setCur(i)}
                className="h-1 flex-1 min-w-[18px] rounded-full transition-colors"
                style={{ background: i < cur ? '#1D9E75' : i === cur ? '#0F7B6C' : '#e5e7eb' }} />
            ))}
          </div>

          {/* Time label */}
          <div className="text-[12px] font-bold text-[#6b7280] tracking-wide mb-4">{s.time}</div>

          {/* Two columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
            <div className="bg-[#f9fafb] border border-[#e5e7eb] rounded-xl p-4">
              <div className="text-[12px] font-black tracking-[1px] uppercase text-[#9ca3af] mb-3">
                Cách cũ — nhiều app riêng lẻ
              </div>
              <div className="text-[16px] font-bold text-[#1a1a1a] mb-2 leading-snug">{s.ot}</div>
              <div className="text-[15px] text-[#6b7280] leading-relaxed mb-3">{s.ob}</div>
              <span className="inline-flex items-center bg-[#fef2f2] text-[#b91c1c] border border-[#fecaca] rounded-full px-3 py-1 text-[12px] font-bold">
                {s.os}
              </span>
            </div>
            <div className="bg-[#e8f5f3] border border-[#c5e8e3] rounded-xl p-4">
              <div className="text-[12px] font-black tracking-[1px] uppercase text-[#0F6E56] mb-3">
                Má ơi — một app duy nhất
              </div>
              <div className="text-[16px] font-bold text-[#0a5c51] mb-2 leading-snug">{s.nt}</div>
              <div className="text-[15px] text-[#0F7B6C] leading-relaxed mb-3">{s.nb}</div>
              <span className="inline-flex items-center bg-[#e8f5f3] text-[#0a5c51] border border-[#c5e8e3] rounded-full px-3 py-1 text-[12px] font-bold">
                {s.ns}
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <button onClick={() => setCur(c => Math.max(0, c - 1))} disabled={cur === 0}
              className="px-5 py-2 rounded-lg border border-[#e5e7eb] bg-white text-[15px] font-semibold
                         text-[#374151] hover:border-[#0F7B6C] hover:text-[#0F7B6C] transition-colors
                         disabled:opacity-30 disabled:cursor-not-allowed">
              ← Trước
            </button>
            <span className="text-[15px] text-[#9ca3af]">{cur + 1} / {steps.length}</span>
            <button onClick={() => setCur(c => Math.min(steps.length - 1, c + 1))} disabled={cur === steps.length - 1}
              className="px-5 py-2 rounded-lg border border-[#e5e7eb] bg-white text-[15px] font-semibold
                         text-[#374151] hover:border-[#0F7B6C] hover:text-[#0F7B6C] transition-colors
                         disabled:opacity-30 disabled:cursor-not-allowed">
              Tiếp →
            </button>
          </div>

          {/* Final saving */}
          {cur === steps.length - 1 && (
            <div className="mt-4 bg-[#e8f5f3] border border-[#c5e8e3] rounded-xl px-5 py-4 flex justify-between items-center">
              <span className="text-[13px] font-semibold text-[#0a5c51]">Thời gian tiết kiệm được mỗi ngày</span>
              <span className="text-[22px] font-black text-[#0F7B6C]">~ 3–4 giờ</span>
            </div>
          )}
        </div>

        {/* Migration card */}
        <div className="mt-5 bg-[#fff8e6] border border-[#fde68a] rounded-2xl p-5 flex gap-4 items-start reveal">
          <div className="text-3xl flex-shrink-0">🔄</div>
          <div>
            <div className="text-[16px] font-bold text-[#d97706] mb-2">Đang dùng phần mềm khác? Chuyển sang Má ơi trong 1 ngày</div>
            <ul className="space-y-1 text-[15px] text-[#92400e]">
              {[
                'Nhập danh sách sản phẩm từ file CSV — hỗ trợ mọi định dạng phổ biến',
                'Danh mục khách hàng và công nợ chuyển được toàn bộ',
                'Nhân viên học dùng trong 30 phút — chủ yếu nói giọng nói',
                'Chạy song song 1 tuần trước khi cắt hẳn nếu muốn chắc chắn',
              ].map(t => <li key={t} className="flex items-start gap-1.5"><span className="font-bold mt-0.5">→</span>{t}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}