export default function ErpOneSwitch() {
  return (
    <section id="erp-switch" className="py-section-half px-page bg-white">
      <div className="max-w-[1100px] mx-auto">
        <div className="text-center max-w-[600px] mx-auto reveal mb-14">
          <p className="text-[0.7rem] font-black tracking-[0.14em] uppercase text-[#F5A623] mb-3">
            Chuyển đổi không gián đoạn
          </p>
          <h2 className="font-sans font-black text-[clamp(2rem,3.5vw,3rem)] tracking-tight leading-tight mb-4">
            Từ HKD sang Công ty —<br />
            <span style={{ color: '#F5A623' }}>không đổi phần mềm.</span>
          </h2>
          <p className="text-[#6b7280] font-light leading-relaxed">
            Toàn bộ lịch sử giao dịch, danh sách khách hàng, nhà cung cấp đều giữ nguyên.
            Nâng cấp là một cú chạm trên màn hình Profile — không phải dự án IT tốn kém.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-start reveal">
          {/* Step 1 — HKD screen */}
          <div>
            <div className="text-center mb-4">
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#f5f0e8] border border-[#e8e2d9] text-[0.75rem] font-black text-[#57534e] mr-2">1</span>
              <span className="text-[0.82rem] font-bold text-[#374151]">Đang chạy MAOI POS (HKD)</span>
            </div>
            <PhonePos />
          </div>

          {/* Arrow + Switch */}
          <div className="flex flex-col items-center justify-center pt-20 gap-6">
            <div className="text-center">
              <div className="text-3xl mb-2">→</div>
              <div className="bg-[#1a1200] border border-[rgba(245,166,35,0.3)] rounded-xl p-4 max-w-[180px] mx-auto">
                <div className="text-[0.65rem] font-black tracking-widest uppercase text-[#F5A623] mb-2">Profile → Hồ sơ DN</div>
                <div className="bg-[#0F6E56] rounded-lg p-2.5 text-center">
                  <div className="text-[0.7rem] font-black text-white">🏢 Kích hoạt</div>
                  <div className="text-[0.7rem] font-black text-white">Chế độ Công ty</div>
                </div>
                <div className="mt-2 text-[0.65rem] text-[#888] text-center leading-relaxed">
                  Nhập MST · Tên công ty · Ngày thành lập
                </div>
              </div>
            </div>
            <div className="text-[0.7rem] text-[#9ca3af] text-center max-w-[160px] leading-relaxed">
              Dữ liệu lịch sử, khách hàng, NCC — giữ nguyên 100%
            </div>
          </div>

          {/* Step 2 — ERP screen */}
          <div>
            <div className="text-center mb-4">
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#1a1200] border border-[rgba(245,166,35,0.3)] text-[0.75rem] font-black text-[#F5A623] mr-2">2</span>
              <span className="text-[0.82rem] font-bold text-[#374151]">MAOI ERP kích hoạt tức thì</span>
            </div>
            <PhoneErp />
          </div>
        </div>

        {/* What changes / what stays */}
        <div className="grid md:grid-cols-2 gap-4 mt-14 reveal">
          <div className="bg-[#f0fdf4] border border-[#bbf7d0] rounded-2xl p-6">
            <div className="text-[0.75rem] font-black uppercase tracking-widest text-[#15803d] mb-4">
              ✓ Giữ nguyên từ MAOI POS
            </div>
            <div className="space-y-2">
              {[
                'Toàn bộ lịch sử giao dịch — không bị xoá',
                'Danh sách khách hàng + công nợ phải thu',
                'Danh sách nhà cung cấp + công nợ phải trả',
                'Thực đơn / hàng hoá / kho hiện tại',
                'Nhân viên, chấm công, bảng lương',
                'Thiết bị LAN server — không cần cài lại',
              ].map((item) => (
                <div key={item} className="flex items-start gap-2 text-[0.82rem] text-[#166534]">
                  <span className="font-bold flex-shrink-0">–</span>{item}
                </div>
              ))}
            </div>
          </div>
          <div className="bg-[#fffbeb] border border-[#fde68a] rounded-2xl p-6">
            <div className="text-[0.75rem] font-black uppercase tracking-widest text-[#d97706] mb-4">
              + Module mới được mở khoá
            </div>
            <div className="space-y-2">
              {[
                'Kế toán TT133 / TT200 — tự động',
                'HĐGTGT phát hành — OTP eSign, không USB',
                'Sổ cái kế toán đầy đủ (Nợ/Có)',
                '01/GTGT tổng hợp cuối quý tự động',
                'Nhân sự BHXH — đăng ký & kê khai',
                'Báo cáo tài chính: P&L, Balance Sheet',
              ].map((item) => (
                <div key={item} className="flex items-start gap-2 text-[0.82rem] text-[#92400e]">
                  <span className="text-[#d97706] font-bold flex-shrink-0">+</span>{item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ── POS screen (HKD mode) — reconstructed from CounterFoodTemplate + StatsBar + MenuGrid ──
function PhonePos() {
  return (
    <div style={{ maxWidth: 220, margin: '0 auto', fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif' }}>
      <div style={{ background: '#1a1a1a', borderRadius: 32, padding: '8px 5px', boxShadow: '0 20px 50px rgba(0,0,0,0.2)' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 5 }}>
          <div style={{ width: 60, height: 5, background: '#333', borderRadius: 3 }} />
        </div>
        <div style={{ background: '#faf7f2', borderRadius: 26, overflow: 'hidden', height: 440 }}>
          {/* Status */}
          <div style={{ background: '#fff', padding: '6px 10px 3px', display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 8, fontWeight: 700 }}>9:41</span>
            <span style={{ fontSize: 7, color: '#a8a29e' }}>🔋 WiFi</span>
          </div>
          {/* StatsBar */}
          <div style={{ background: '#fff', borderBottom: '1px solid #e8e2d9', display: 'flex' }}>
            {[['DOANH THU', '2.4M', '#15803d'], ['GIAO DỊCH', '28', '#d97706'], ['NỢ', '—', '#a8a29e']].map(([label, val, color]) => (
              <div key={label as string} style={{ flex: 1, padding: '5px 4px', textAlign: 'center', borderRight: label !== 'NỢ' ? '1px solid #e8e2d9' : 'none' }}>
                <div style={{ fontSize: 5.5, fontWeight: 700, color: '#a8a29e', letterSpacing: 0.5, textTransform: 'uppercase' }}>{label}</div>
                <div style={{ fontSize: 13, fontWeight: 800, color: color as string, letterSpacing: -0.3 }}>{val}</div>
              </div>
            ))}
            {/* IVR toggle */}
            <div style={{ width: 44, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2, padding: '5px 0' }}>
              <span style={{ fontSize: 5, fontWeight: 700, color: '#a8a29e', textTransform: 'uppercase', letterSpacing: 0.5 }}>MENU</span>
              <div style={{ width: 32, height: 17, borderRadius: 9, background: '#e7e5e4', border: '1.5px solid #e8e2d9', display: 'flex', alignItems: 'center', padding: '0 2px' }}>
                <div style={{ width: 11, height: 11, borderRadius: '50%', background: '#fff', boxShadow: '0 1px 2px rgba(0,0,0,0.2)' }} />
              </div>
            </div>
          </div>
          {/* Category tabs */}
          <div style={{ background: '#fff', borderBottom: '1px solid #e8e2d9', padding: '4px 6px', display: 'flex', gap: 3, overflowX: 'hidden' }}>
            {[['🍽️ Tất cả', true], ['☕ Nước', false], ['🍜 Món', false]].map(([label, active]) => (
              <div key={label as string} style={{ padding: '2px 7px', borderRadius: 12, background: active ? '#d97706' : '#f5f0e8', border: `1px solid ${active ? '#d97706' : '#e8e2d9'}`, fontSize: 7, fontWeight: 700, color: active ? '#fff' : '#57534e', whiteSpace: 'nowrap' }}>
                {label}
              </div>
            ))}
          </div>
          {/* Menu grid 4 cols */}
          <div style={{ background: '#fff', padding: '4px', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 3 }}>
            {[
              ['☕', 'Cà phê sữa', '25K', true],
              ['🧋', 'Trà sữa', '35K', true],
              ['🍜', 'Phở bò', '65K', false],
              ['🥖', 'Bánh mì', '20K', false],
              ['🍹', 'Sinh tố', '40K', false],
              ['🍚', 'Cơm tấm', '55K', false],
              ['🧃', 'Nước cam', '20K', false],
              ['🫖', 'Trà đào', '30K', false],
            ].map(([emoji, name, price, inCart]) => (
              <div key={name as string} style={{ border: `1.5px solid ${inCart ? '#15803d' : '#e8e2d9'}`, borderRadius: 7, padding: '5px 2px', textAlign: 'center', background: inCart ? '#f0fdf4' : '#fff', position: 'relative' }}>
                {inCart && <div style={{ position: 'absolute', top: -4, right: -4, width: 12, height: 12, borderRadius: 6, background: '#d97706', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 6, fontWeight: 800, color: '#fff' }}>2</div>}
                <div style={{ fontSize: 16, lineHeight: 1.2 }}>{emoji}</div>
                <div style={{ fontSize: 6.5, fontWeight: 700, color: '#1c1917', lineHeight: 1.2 }}>{name}</div>
                <div style={{ fontSize: 6.5, fontWeight: 700, color: inCart ? '#15803d' : '#d97706' }}>{price}</div>
              </div>
            ))}
          </div>
          {/* Order panel */}
          <div style={{ background: '#f5f0e8', borderTop: '1px solid #e8e2d9', padding: '5px 8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
              <span style={{ fontSize: 8, fontWeight: 800, color: '#1c1917' }}>🧾 Đơn hàng</span>
              <span style={{ fontSize: 7, fontWeight: 700, color: '#dc2626' }}>Xoá tất cả</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 3, padding: '3px 0', borderBottom: '1px solid #e8e2d9' }}>
              <span style={{ fontSize: 10 }}>☕</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 7, fontWeight: 700, color: '#1c1917' }}>Cà phê sữa</div>
                <div style={{ fontSize: 6, color: '#a8a29e' }}>25K / phần</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <div style={{ width: 14, height: 14, borderRadius: 4, background: '#fef2f2', border: '1px solid #fecaca', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 8, color: '#dc2626' }}>−</div>
                <span style={{ fontSize: 8, fontWeight: 800, color: '#1c1917' }}>2</span>
                <div style={{ width: 14, height: 14, borderRadius: 4, background: '#f0fdf4', border: '1px solid #bbf7d0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 8, color: '#15803d' }}>+</div>
              </div>
              <span style={{ fontSize: 8, fontWeight: 700, color: '#1c1917', minWidth: 22, textAlign: 'right' }}>50K</span>
            </div>
            {/* Total + pay */}
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0 3px', borderBottom: '1px solid #e8e2d9' }}>
              <span style={{ fontSize: 8, fontWeight: 700, color: '#57534e' }}>Tổng cộng</span>
              <span style={{ fontSize: 10, fontWeight: 800, color: '#1c1917' }}>120K</span>
            </div>
            <div style={{ display: 'flex', gap: 3, marginTop: 4 }}>
              {[['💵 Tiền mặt', '#f0fdf4', '#bbf7d0', '#15803d'], ['📱 Chuyển khoản', '#eff6ff', '#bfdbfe', '#1d4ed8']].map(([label, bg, border, color]) => (
                <div key={label as string} style={{ flex: 1, background: bg as string, border: `1px solid ${border}`, borderRadius: 6, padding: '4px 0', textAlign: 'center', fontSize: 6.5, fontWeight: 700, color: color as string }}>{label}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div style={{ textAlign: 'center', marginTop: 8, fontSize: 9, color: '#9ca3af', fontWeight: 500 }}>MAOI POS (HKD mode)</div>
    </div>
  )
}

// ── ERP screen — Sổ cái / kế toán after company activation ──
function PhoneErp() {
  return (
    <div style={{ maxWidth: 220, margin: '0 auto', fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif' }}>
      <div style={{ background: '#1a1a1a', borderRadius: 32, padding: '8px 5px', boxShadow: '0 20px 50px rgba(0,0,0,0.3)', border: '2px solid rgba(245,166,35,0.3)' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 5 }}>
          <div style={{ width: 60, height: 5, background: '#333', borderRadius: 3 }} />
        </div>
        <div style={{ background: '#faf7f2', borderRadius: 26, overflow: 'hidden', height: 440 }}>
          {/* Status */}
          <div style={{ background: '#fff', padding: '6px 10px 3px', display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 8, fontWeight: 700 }}>9:41</span>
            <span style={{ fontSize: 7, color: '#a8a29e' }}>🔋 WiFi</span>
          </div>
          {/* Header */}
          <div style={{ background: '#fff', borderBottom: '1px solid #e8e2d9', padding: '6px 10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: 9, fontWeight: 800, color: '#1c1917' }}>Sổ Cái Kế Toán</div>
              <div style={{ fontSize: 7, color: '#a8a29e' }}>TT133 · Tháng 3/2026</div>
            </div>
            <div style={{ background: '#1a1200', border: '1px solid rgba(245,166,35,0.4)', borderRadius: 6, padding: '2px 6px' }}>
              <span style={{ fontSize: 7, fontWeight: 800, color: '#F5A623' }}>🏢 DN</span>
            </div>
          </div>
          {/* Summary cards */}
          <div style={{ padding: '6px 8px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
            {[
              ['Doanh thu', '285.4M', '#15803d', '#f0fdf4', '#bbf7d0'],
              ['Chi phí', '142.1M', '#dc2626', '#fef2f2', '#fecaca'],
              ['Lợi nhuận', '143.3M', '#d97706', '#fffbeb', '#fde68a'],
              ['VAT phải nộp', '12.8M', '#2563eb', '#eff6ff', '#bfdbfe'],
            ].map(([label, val, color, bg, border]) => (
              <div key={label as string} style={{ background: bg as string, border: `1px solid ${border}`, borderRadius: 8, padding: '6px 8px' }}>
                <div style={{ fontSize: 6.5, fontWeight: 700, color: '#57534e', marginBottom: 2 }}>{label}</div>
                <div style={{ fontSize: 11, fontWeight: 800, color: color as string, letterSpacing: -0.3 }}>{val}</div>
              </div>
            ))}
          </div>
          {/* Journal entries */}
          <div style={{ padding: '0 8px' }}>
            <div style={{ fontSize: 7, fontWeight: 800, color: '#a8a29e', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 4 }}>Bút toán gần nhất</div>
            {[
              ['03/03', 'Doanh thu bán hàng', 'Có 511', '45.0M', '#15803d'],
              ['03/03', 'Thuế GTGT đầu ra', 'Có 333', '4.5M', '#2563eb'],
              ['02/03', 'Mua NVL nhà cung cấp', 'Nợ 152', '22.5M', '#dc2626'],
              ['01/03', 'Lương nhân viên T2', 'Nợ 334', '18.0M', '#dc2626'],
            ].map(([date, desc, tk, amount, color]) => (
              <div key={desc as string} style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '4px 0', borderBottom: '1px solid #f0ebe3' }}>
                <span style={{ fontSize: 6.5, color: '#a8a29e', flexShrink: 0, width: 22 }}>{date}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 7, fontWeight: 600, color: '#1c1917', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{desc}</div>
                  <div style={{ fontSize: 6, color: '#a8a29e' }}>{tk}</div>
                </div>
                <span style={{ fontSize: 7.5, fontWeight: 800, color: color as string, flexShrink: 0 }}>{amount}</span>
              </div>
            ))}
          </div>
          {/* 01/GTGT status */}
          <div style={{ margin: '6px 8px 0', background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 8, padding: '6px 8px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: 7, fontWeight: 800, color: '#1d4ed8' }}>Tờ khai 01/GTGT Q1</div>
              <div style={{ fontSize: 6.5, color: '#57534e' }}>Hạn nộp: 30/04/2026</div>
            </div>
            <div style={{ background: '#d97706', borderRadius: 5, padding: '3px 6px', fontSize: 6.5, fontWeight: 800, color: '#fff' }}>Sẵn sàng</div>
          </div>
        </div>
      </div>
      <div style={{ textAlign: 'center', marginTop: 8, fontSize: 9, color: '#F5A623', fontWeight: 600 }}>MAOI ERP (Công ty)</div>
    </div>
  )
}
