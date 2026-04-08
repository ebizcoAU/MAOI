'use client'
import Link from 'next/link'

export default function ErpHero() {
  return (
    <section className="relative overflow-hidden bg-[#0D0D0D] text-white pt-20 pb-0">
      {/* Grid background */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: 'linear-gradient(rgba(255,184,0,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,184,0,0.04) 1px,transparent 1px)', backgroundSize: '64px 64px' }} />
      {/* Radial glow */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(232,184,75,0.08) 0%, transparent 70%)' }} />

      <div className="relative z-10 max-w-[1100px] mx-auto px-page">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-[0.75rem] text-[#555] mb-8 font-mono">
          <Link href="/" className="hover:text-[#F5A623] transition-colors">MAOI</Link>
          <span>/</span>
          <span className="text-[#F5A623]">ERP — Doanh Nghiệp</span>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-end">
          <div className="pb-20">
            {/* Eyebrow */}
            <div className="flex flex-wrap items-center gap-2 mb-6">
              <span className="inline-flex items-center gap-1.5 text-[0.7rem] font-black tracking-[0.12em] uppercase text-[#F5A623] border border-[rgba(245,166,35,0.3)] bg-[rgba(245,166,35,0.07)] px-3 py-1 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F5A623] animate-pulse-dot" />
                MAOI ERP
              </span>
              <span className="inline-flex items-center gap-1.5 text-[0.7rem] font-black tracking-[0.12em] uppercase text-[#E8381A] border border-[rgba(232,56,26,0.3)] bg-[rgba(232,56,26,0.07)] px-3 py-1 rounded-full">
                NQ 198/2025 · TT133/TT200
              </span>
            </div>

            <h1 className="font-display font-normal text-[clamp(2.4rem,5vw,4rem)] leading-[1.05] tracking-tight mb-5 text-white">
              HKD trở thành{' '}
              <span className="italic text-[#F5A623]">Công ty</span>
              <span className="block font-sans font-black mt-2">một công tắc.</span>
            </h1>

            <p className="text-[1rem] text-[#888] leading-relaxed mb-8 max-w-lg font-light">
              MAOI ERP là lớp doanh nghiệp đầy đủ — kế toán <strong className="text-white">TT133/TT200</strong>,
              hóa đơn GTGT, chữ ký số, nhân sự BHXH — bật sẵn trong ứng dụng.
              Không cần phần mềm mới. Không mất dữ liệu lịch sử.
            </p>

            {/* Reality note */}
            <div className="bg-[#1a1200] border border-[rgba(245,166,35,0.2)] border-l-2 border-l-[#F5A623] rounded-xl p-4 mb-8 max-w-lg">
              <p className="text-[0.82rem] text-[#bbb] leading-relaxed">
                <span className="text-[#F5A623] font-bold">Thực tế:</span> Doanh nghiệp dưới 3 tỷ thường{' '}
                <em>không muốn</em> dùng chữ ký số USB. MAOI ERP giải quyết bằng{' '}
                <strong className="text-white">OTP eSign</strong> — xác nhận bằng điện thoại, không cần token.
                Doanh nghiệp trên 3 tỷ <em>bị buộc</em> chuyển công ty theo luật —{' '}
                <strong className="text-white">MAOI BIZ</strong> là giải pháp chuyển đổi.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link href="#erp-pricing"
                className="inline-flex items-center gap-2 bg-[#F5A623] text-black font-bold px-6 py-3 rounded-full hover:opacity-90 transition-opacity text-[0.9rem] shadow-[0_0_30px_rgba(245,166,35,0.3)]">
                Xem bảng giá ERP →
              </Link>
              <Link href="#erp-switch"
                className="inline-flex items-center gap-2 bg-white/[0.06] text-white font-semibold px-6 py-3 rounded-full border border-white/[0.12] hover:border-[#F5A623] hover:text-[#F5A623] transition-all text-[0.9rem]">
                ▶ Xem luồng chuyển đổi
              </Link>
            </div>
          </div>

          {/* Hero phone mockup — Profile screen with company switch */}
          <div className="flex justify-center md:justify-end pb-0">
            <PhoneMockupSwitch />
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Pixel-accurate reconstruction of CompanyModeActivation inside EditProfileScreen ──
function PhoneMockupSwitch() {
  return (
    <div style={{ width: 280, fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif' }}>
      {/* Phone shell */}
      <div style={{
        background: '#1a1a1a', borderRadius: 40, padding: '10px 6px',
        boxShadow: '0 40px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.1)',
      }}>
        {/* Notch */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 6 }}>
          <div style={{ width: 80, height: 6, background: '#333', borderRadius: 3 }} />
        </div>

        {/* Screen */}
        <div style={{ background: '#faf7f2', borderRadius: 32, overflow: 'hidden', height: 540 }}>
          {/* Status bar */}
          <div style={{ background: '#fff', padding: '8px 14px 4px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 10, fontWeight: 700, color: '#1c1917' }}>9:41</span>
            <span style={{ fontSize: 9, color: '#a8a29e' }}>●●●● WiFi 🔋</span>
          </div>

          {/* Nav header */}
          <div style={{ background: '#fff', borderBottom: '1px solid #e8e2d9', padding: '6px 12px 8px', display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 13, color: '#a8a29e' }}>←</span>
            <span style={{ fontSize: 13, fontWeight: 800, color: '#1c1917' }}>Hồ sơ doanh nghiệp</span>
          </div>

          <div style={{ overflowY: 'auto', height: 'calc(100% - 68px)', background: '#faf7f2' }}>
            {/* Existing HKD fields summary */}
            <div style={{ padding: '8px 10px 0' }}>
              <div style={{ background: '#fff', borderRadius: 10, border: '1px solid #e8e2d9', padding: 10, marginBottom: 8 }}>
                <div style={{ fontSize: 8, fontWeight: 700, color: '#a8a29e', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 6 }}>Thông tin HKD hiện tại</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: 9, color: '#57534e' }}>Doanh thu ước tính</span>
                  <span style={{ fontSize: 9, fontWeight: 700, color: '#d97706' }}>3.2 tỷ/năm</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 9, color: '#57534e' }}>Phương án thuế</span>
                  <span style={{ fontSize: 9, fontWeight: 700, color: '#15803d' }}>Lợi nhuận thực</span>
                </div>
              </div>
            </div>

            {/* CompanyModeActivation component — expanded state */}
            <div style={{ padding: '0 10px 10px' }}>
              <div style={{ background: '#fff', borderRadius: 10, border: '1.5px solid #0F6E56', overflow: 'hidden' }}>
                {/* Header row */}
                <div style={{ padding: '10px 12px', background: '#f0fdf9', borderBottom: '1px solid #c5e8e3', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 28, height: 28, background: '#e0f5f0', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12 }}>🏢</div>
                    <div>
                      <div style={{ fontSize: 10, fontWeight: 800, color: '#0F6E56' }}>Đăng ký công ty</div>
                      <div style={{ fontSize: 8, color: '#57534e' }}>Doanh thu {'>'} 3 tỷ — chuyển đổi ngay</div>
                    </div>
                  </div>
                  <span style={{ fontSize: 10, color: '#0F6E56' }}>▲</span>
                </div>

                {/* Warning banner */}
                <div style={{ margin: '8px 10px', background: '#fef2f2', borderRadius: 6, border: '1px solid #fecaca', padding: '6px 8px', display: 'flex', gap: 6 }}>
                  <span style={{ fontSize: 10, flexShrink: 0, marginTop: 1 }}>🔒</span>
                  <span style={{ fontSize: 8, color: '#991b1b', lineHeight: 1.4 }}>Sau khi kích hoạt, không thể hoàn tác. Thuế TNCN sẽ chuyển sang chế độ doanh nghiệp.</span>
                </div>

                {/* Form fields */}
                <div style={{ padding: '0 10px 10px', display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <div>
                    <div style={{ fontSize: 8, fontWeight: 700, color: '#57534e', marginBottom: 3 }}>Tên công ty (pháp lý) <span style={{ color: '#dc2626' }}>*</span></div>
                    <div style={{ background: '#faf7f2', border: '1px solid #e8e2d9', borderRadius: 6, padding: '6px 8px', fontSize: 9, color: '#1c1917', fontWeight: 500 }}>
                      Công ty TNHH Thương Mại Vĩnh Phát
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: 8, fontWeight: 700, color: '#57534e', marginBottom: 3 }}>Mã số thuế (MST) <span style={{ color: '#dc2626' }}>*</span></div>
                    <div style={{ background: '#faf7f2', border: '1.5px solid #15803d', borderRadius: 6, padding: '6px 8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: 9, color: '#1c1917', fontWeight: 600 }}>0312456789</span>
                      <span style={{ fontSize: 8, fontWeight: 700, color: '#15803d' }}>✓ Hợp lệ</span>
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: 8, fontWeight: 700, color: '#57534e', marginBottom: 3 }}>Người đại diện pháp luật <span style={{ color: '#dc2626' }}>*</span></div>
                    <div style={{ background: '#faf7f2', border: '1px solid #e8e2d9', borderRadius: 6, padding: '6px 8px', fontSize: 9, color: '#1c1917' }}>Nguyễn Văn An</div>
                  </div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 8, fontWeight: 700, color: '#57534e', marginBottom: 3 }}>Chức vụ</div>
                      <div style={{ background: '#faf7f2', border: '1px solid #e8e2d9', borderRadius: 6, padding: '6px 8px', display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ fontSize: 9, color: '#1c1917' }}>Giám đốc</span>
                        <span style={{ fontSize: 9, color: '#a8a29e' }}>▾</span>
                      </div>
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 8, fontWeight: 700, color: '#57534e', marginBottom: 3 }}>Ngày thành lập</div>
                      <div style={{ background: '#faf7f2', border: '1px solid #e8e2d9', borderRadius: 6, padding: '6px 8px' }}>
                        <span style={{ fontSize: 9, color: '#1c1917' }}>01/03/2026</span>
                      </div>
                    </div>
                  </div>

                  {/* Activate button */}
                  <button style={{ background: '#0F6E56', border: 'none', borderRadius: 8, padding: '9px 0', color: '#fff', fontSize: 10, fontWeight: 800, cursor: 'pointer', marginTop: 4, letterSpacing: 0.3 }}>
                    🏢 Kích hoạt chế độ Công ty
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
