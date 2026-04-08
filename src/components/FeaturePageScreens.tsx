// src/components/FeaturePageScreens.tsx
// ─────────────────────────────────────────────────────────────────────────────
// Group C — tinh-nang and luat-thue-2026 page screen mockups.
// Pixel-faithfully reconstructed from TalkPOS source.
//
// SOURCES:
//   InventoryListPhone  → InventoryMenu.tsx (C.* palette: warm #f5f0e8, amber #d97706)
//   InventoryAddPhone   → InventoryMenu.tsx add screen (form inputs, catPill, station)
//   QRInspectionPhone   → QRInspectionScreen.tsx (#f5f5f5 bg, white qrContainer shadow)
//   TaxDeadlinesPhone   → TaxDeadlinesScreen.tsx (white cards, #007AFF, status badges)
//   TaxProfilePhone     → TaxProfileScreen.tsx (revenue bracket, PP selector)
// ─────────────────────────────────────────────────────────────────────────────
'use client'

// ─── Shared phone shell ───────────────────────────────────────────────────────
function Phone({
  children, label, accent = false,
}: {
  children: React.ReactNode; label: string; accent?: boolean
}) {
  return (
    <div style={{ width: 252, fontFamily: '-apple-system,BlinkMacSystemFont,sans-serif', flexShrink: 0 }}>
      <div style={{
        background: '#1a1a1a', borderRadius: 38, padding: '10px 6px',
        border: accent ? '1.5px solid rgba(215,119,6,0.45)' : '1.5px solid rgba(255,255,255,0.06)',
        boxShadow: '0 32px 64px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.04)',
      }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 6 }}>
          <div style={{ width: 72, height: 6, background: '#2a2a2a', borderRadius: 3 }} />
        </div>
        <div style={{ background: '#faf7f2', borderRadius: 30, overflow: 'hidden', minHeight: 430 }}>
          <div style={{ background: '#fff', padding: '7px 12px 5px', display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #e8e2d9' }}>
            <span style={{ fontSize: 9, fontWeight: 700, color: '#1c1917' }}>9:41</span>
            <span style={{ fontSize: 8, color: '#a8a29e' }}>●●●● WiFi 🔋</span>
          </div>
          {children}
        </div>
      </div>
      <div style={{ textAlign: 'center', marginTop: 10, fontSize: 10, fontWeight: 600, color: accent ? '#d97706' : '#6b7280' }}>{label}</div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// INVENTORY MENU LIST — InventoryMenu.tsx 'list' screen
// C.*: warm #f5f0e8, card #fff, border #e8e2d9, amber #d97706, teal #0d9488
// catWrap bg #fff; catPill borderRadius 20 border 1.5; catPillActive bg #d97706
// row: rowAccent width 3, rowEmoji 36×36 borderRadius 10
// price fontSize 15 fontWeight 800 color C.amber; stnTag bg blueBg borderRadius 5
// fab: 52×52 bg amber, position absolute
// ─────────────────────────────────────────────────────────────────────────────
export function InventoryListPhone() {
  return (
    <Phone label="InventoryMenu.tsx · Thực đơn list">
      {/* header — bg #fff border #e8e2d9 */}
      <div style={{ background: '#fff', borderBottom: '1px solid #e8e2d9', padding: '7px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#1c1917' }}>Thực đơn</div>
          <div style={{ fontSize: 7.5, color: '#a8a29e', marginTop: 1 }}>Quán Cà Phê · 8 món</div>
        </div>
        {/* addQuick: bg amberBg border amberBd borderRadius 14 */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 3, background: '#fffbeb', border: '1px solid #fde68a', borderRadius: 14, padding: '3px 9px' }}>
          <span style={{ fontSize: 11, color: '#d97706' }}>+</span>
          <span style={{ fontSize: 10, fontWeight: 600, color: '#d97706' }}>Thêm món</span>
        </div>
      </div>

      {/* catWrap — bg #fff borderBottom #e8e2d9 */}
      <div style={{ background: '#fff', borderBottom: '1px solid #e8e2d9', padding: '8px 10px', display: 'flex', gap: 6, overflowX: 'hidden' }}>
        {[
          { e: '🍽️', l: 'Tất cả', n: 8, on: true  },
          { e: '🥤', l: 'Uống',   n: 5, on: false },
          { e: '🍜', l: 'Ăn',     n: 2, on: false },
          { e: '🍮', l: 'Tráng',  n: 1, on: false },
        ].map(cat => (
          /* catPill: borderRadius 20 border 1.5; active: bg #d97706 */
          <div key={cat.l} style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '4px 10px', borderRadius: 20, border: `1.5px solid ${cat.on ? '#d97706' : '#e8e2d9'}`, background: cat.on ? '#d97706' : '#fff', flexShrink: 0 }}>
            <div style={{ width: 6, height: 6, borderRadius: 3, background: cat.on ? 'rgba(255,255,255,0.7)' : '#d97706' }} />
            <span style={{ fontSize: 9, fontWeight: cat.on ? 700 : 500, color: cat.on ? '#fff' : '#57534e' }}>{cat.e} {cat.l}</span>
            <span style={{ fontSize: 8, color: cat.on ? 'rgba(255,255,255,0.7)' : '#a8a29e' }}>{cat.n}</span>
          </div>
        ))}
      </div>

      {/* statsBar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 12px', background: '#f5f0e8' }}>
        <span style={{ fontSize: 9, color: '#a8a29e' }}>8 món · <span style={{ color: '#57534e', fontWeight: 600 }}>5 đang bán</span></span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 3, background: '#ccfbf1', border: '1px solid #99f6e4', borderRadius: 14, padding: '2px 8px' }}>
          <span style={{ fontSize: 9, fontWeight: 600, color: '#0d9488' }}>🌐 Menu web</span>
        </div>
      </div>

      {/* Item list — row: bg #fff, rowAccent width 3, rowEmoji 36×36 borderRadius 10 */}
      <div style={{ background: '#f5f0e8' }}>
        {[
          { e: '☕', accent: '#0d9488', bg: '#ccfbf1', name: 'Cà phê sữa đá', code: 'CF001', price: '25K', unit: 'ly', station: 'Bar', star: true  },
          { e: '🧋', accent: '#d97706', bg: '#fffbeb', name: 'Trà sữa trân châu', code: 'TS002', price: '35K', unit: 'ly', station: 'Bar', star: false },
          { e: '🍜', accent: '#dc2626', bg: '#fef2f2', name: 'Phở bò tái',     code: 'PH001', price: '65K', unit: 'tô', station: 'Bếp', star: true  },
          { e: '🥖', accent: '#d97706', bg: '#fffbeb', name: 'Bánh mì thịt',   code: 'BM001', price: '20K', unit: 'cái', station: 'Bếp', star: false },
          { e: '🍹', accent: '#7c3aed', bg: '#f5f3ff', name: 'Sinh tố xoài',  code: 'ST001', price: '40K', unit: 'ly', station: 'Bar', star: false },
        ].map((item, i) => (
          <div key={item.name} style={{ display: 'flex', alignItems: 'stretch', background: '#fff', marginBottom: 1 }}>
            {/* rowAccent: width 3 borderRadius 2 */}
            <div style={{ width: 3, background: item.accent, borderRadius: 2, flexShrink: 0 }} />
            {/* rowInner */}
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', padding: '10px 11px', gap: 9 }}>
              {/* rowEmoji: 36×36 borderRadius 10 */}
              <div style={{ width: 34, height: 34, borderRadius: 10, background: item.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>{item.e}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  {/* rowName fontSize 14 fontWeight 600 */}
                  <span style={{ fontSize: 11, fontWeight: 600, color: '#1c1917' }}>{item.name}</span>
                  {item.star && <span style={{ fontSize: 9, color: '#d97706' }}>★</span>}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 2 }}>
                  <span style={{ fontSize: 8, color: '#a8a29e' }}>{item.code}</span>
                  {/* stnTag: bg #cfe2ff border → blueBg */}
                  <div style={{ background: '#cfe2ff', borderRadius: 5, padding: '1px 5px' }}>
                    <span style={{ fontSize: 7.5, fontWeight: 600, color: '#0d6efd' }}>{item.station}</span>
                  </div>
                </div>
              </div>
              {/* price + unit */}
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 800, color: '#d97706' }}>{item.price}</div>
                <div style={{ fontSize: 8, color: '#a8a29e' }}>/{item.unit}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* FAB — 52×52 bg amber shadow */}
      <div style={{ position: 'relative', height: 32 }}>
        <div style={{ position: 'absolute', right: 14, bottom: -10, width: 40, height: 40, borderRadius: 20, background: '#d97706', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px rgba(217,119,6,0.5)', fontSize: 20, color: '#fff', fontWeight: 800 }}>+</div>
      </div>
    </Phone>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// INVENTORY ADD FORM — InventoryMenu.tsx 'add' screen
// header: bg #fff, closeBtn 32×32 borderRadius 16 bg #f0ebe3, saveBtn bg amber
// statsStrip: bg #fff; formBody padding 16
// input: bg #fff border 1.5 #e8e2d9 borderRadius 10 fontSize 14
// catPill: borderRadius 20; station grid 2×2
// ─────────────────────────────────────────────────────────────────────────────
export function InventoryAddPhone() {
  return (
    <Phone label="InventoryMenu.tsx · Thêm món mới" accent>
      {/* header */}
      <div style={{ background: '#fff', borderBottom: '1px solid #e8e2d9', padding: '7px 12px', display: 'flex', alignItems: 'center', gap: 8 }}>
        {/* closeBtn: 32×32 borderRadius 16 bg #f0ebe3 */}
        <div style={{ width: 28, height: 28, borderRadius: 14, background: '#f0ebe3', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, color: '#57534e' }}>×</div>
        <span style={{ flex: 1, textAlign: 'center', fontSize: 12, fontWeight: 700, color: '#1c1917' }}>Thêm món mới</span>
        {/* saveBtn: bg amber borderRadius 16 */}
        <div style={{ background: '#d97706', borderRadius: 16, padding: '4px 12px' }}>
          <span style={{ fontSize: 10, fontWeight: 700, color: '#fff' }}>Lưu</span>
        </div>
      </div>

      {/* statsStrip: bg #fff borderBottom */}
      <div style={{ background: '#fff', borderBottom: '1px solid #e8e2d9', display: 'flex', padding: '9px 14px' }}>
        {[
          { v: '8', l: 'Tổng món' },
          { v: '5', l: 'Đang bán' },
          { v: '3', l: 'Ẩn' },
        ].map((s, i) => (
          <div key={s.l} style={{ flex: 1, textAlign: 'center', borderRight: i < 2 ? '1px solid #f0ebe3' : 'none' }}>
            <div style={{ fontSize: 14, fontWeight: 800, color: '#1c1917' }}>{s.v}</div>
            <div style={{ fontSize: 8, color: '#a8a29e', textTransform: 'uppercase', letterSpacing: 0.4, marginTop: 1 }}>{s.l}</div>
          </div>
        ))}
      </div>

      {/* formBody: padding 16, bg #f5f0e8 */}
      <div style={{ background: '#f5f0e8', padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: 10 }}>

        {/* Section: Thông tin cơ bản */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontSize: 9, fontWeight: 700, color: '#78716c', textTransform: 'uppercase', letterSpacing: 0.7 }}>Thông tin cơ bản</span>
          <div style={{ flex: 1, height: 1, background: '#f0ebe3' }} />
        </div>

        {/* Tên món — input: bg #fff border 1.5 #e8e2d9 borderRadius 10 */}
        <div>
          <div style={{ fontSize: 9, fontWeight: 600, color: '#57534e', marginBottom: 4 }}>Tên món <span style={{ color: '#dc2626' }}>*</span></div>
          <div style={{ background: '#fff', border: '1.5px solid #e8e2d9', borderRadius: 10, padding: '8px 11px', fontSize: 11, color: '#1c1917' }}>Cà phê sữa đá</div>
        </div>

        {/* Danh mục — catPill row */}
        <div>
          <div style={{ fontSize: 9, fontWeight: 600, color: '#57534e', marginBottom: 6 }}>Danh mục</div>
          <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
            {[
              { e: '🥤', l: 'Uống',  on: true  },
              { e: '🍜', l: 'Ăn',    on: false },
              { e: '🍮', l: 'Tráng', on: false },
              { e: '⭐', l: 'Đặc',   on: false },
            ].map(c => (
              <div key={c.l} style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '4px 9px', borderRadius: 20, border: `1.5px solid ${c.on ? '#d97706' : '#e8e2d9'}`, background: c.on ? '#d97706' : '#fff' }}>
                <span style={{ fontSize: 10 }}>{c.e}</span>
                <span style={{ fontSize: 9, fontWeight: c.on ? 700 : 500, color: c.on ? '#fff' : '#57534e' }}>{c.l}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Price + Unit row */}
        <div style={{ display: 'flex', gap: 8 }}>
          <div style={{ flex: 2 }}>
            <div style={{ fontSize: 9, fontWeight: 600, color: '#57534e', marginBottom: 4 }}>Giá bán (VNĐ) <span style={{ color: '#dc2626' }}>*</span></div>
            <div style={{ background: '#fff', border: '1.5px solid #e8e2d9', borderRadius: 10, padding: '8px 11px', fontSize: 13, color: '#1c1917', fontWeight: 700 }}>25.000</div>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 9, fontWeight: 600, color: '#57534e', marginBottom: 4 }}>Đơn vị</div>
            <div style={{ background: '#fff', border: '1.5px solid #e8e2d9', borderRadius: 10, padding: '8px 11px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 11, color: '#1c1917' }}>ly</span>
              <span style={{ fontSize: 10, color: '#a8a29e' }}>▾</span>
            </div>
          </div>
        </div>

        {/* Section: Bếp/Trạm */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontSize: 9, fontWeight: 700, color: '#78716c', textTransform: 'uppercase', letterSpacing: 0.7 }}>Trạm chế biến</span>
          <div style={{ flex: 1, height: 1, background: '#f0ebe3' }} />
        </div>

        {/* Station grid 2×2 */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
          {[
            { e: '🥤', l: 'Bar · Đồ uống',  on: true  },
            { e: '🍳', l: 'Bếp nóng',        on: false },
            { e: '🔥', l: 'Bếp nướng',       on: false },
            { e: '🧊', l: 'Bếp lạnh',        on: false },
          ].map(st => (
            <div key={st.l} style={{ background: st.on ? '#fffbeb' : '#fff', border: `1.5px solid ${st.on ? '#d97706' : '#e8e2d9'}`, borderRadius: 10, padding: '7px 9px', display: 'flex', alignItems: 'center', gap: 5 }}>
              <span style={{ fontSize: 14 }}>{st.e}</span>
              <span style={{ fontSize: 9, fontWeight: st.on ? 700 : 500, color: st.on ? '#d97706' : '#57534e' }}>{st.l}</span>
            </div>
          ))}
        </div>

        {/* Featured toggle */}
        <div style={{ background: '#fff', borderRadius: 10, border: '1px solid #e8e2d9', padding: '8px 11px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 10, fontWeight: 600, color: '#1c1917' }}>Món nổi bật ★</div>
            <div style={{ fontSize: 8, color: '#a8a29e', marginTop: 1 }}>Hiển thị đầu danh sách</div>
          </div>
          <div style={{ width: 36, height: 20, borderRadius: 10, background: '#d97706', display: 'flex', alignItems: 'center', padding: '0 2px', justifyContent: 'flex-end' }}>
            <div style={{ width: 15, height: 15, borderRadius: '50%', background: '#fff' }} />
          </div>
        </div>

      </div>
    </Phone>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// QR INSPECTION — QRInspectionScreen.tsx
// bg #f5f5f5; content centered; qrContainer: bg white borderRadius 16 shadow
// buttonRow: two white buttons border #007AFF; urlText fontSize 14 color #666
// ─────────────────────────────────────────────────────────────────────────────
export function QRInspectionPhone() {
  return (
    <Phone label="QRInspectionScreen.tsx · QR Thanh tra">
      {/* header: bg white border #e0e0e0 */}
      <div style={{ background: '#fff', borderBottom: '1px solid #e0e0e0', padding: '8px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 10, color: '#007AFF' }}>‹</span>
        <span style={{ fontSize: 12, fontWeight: 600, color: '#333' }}>QR Thanh Tra</span>
        <div style={{ width: 28 }} />
      </div>

      {/* content: bg #f5f5f5 centered */}
      <div style={{ background: '#f5f5f5', flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '28px 18px 16px' }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#333', marginBottom: 5, textAlign: 'center' }}>Mã QR Thanh tra Thuế</div>
        <div style={{ fontSize: 10, color: '#666', marginBottom: 24, textAlign: 'center' }}>Cho thanh tra quét — dữ liệu nội bộ được ẩn</div>

        {/* qrContainer: bg white borderRadius 16 shadow padding 20 */}
        <div style={{ background: '#fff', borderRadius: 16, padding: 18, boxShadow: '0 2px 8px rgba(0,0,0,0.1)', marginBottom: 16 }}>
          {/* QR code grid simulation */}
          <div style={{ width: 140, height: 140, position: 'relative' }}>
            {/* QR pattern — simplified pixelated grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 2, width: '100%', height: '100%' }}>
              {[
                1,1,1,1,1,1,1,
                1,0,0,0,0,0,1,
                1,0,1,0,1,0,1,
                1,0,0,1,0,0,1,
                1,0,1,0,1,0,1,
                1,0,0,0,0,0,1,
                1,1,1,1,1,1,1,
              ].map((v, i) => (
                <div key={i} style={{ background: v ? '#1c1917' : '#fff', borderRadius: 1 }} />
              ))}
            </div>
            {/* center logo overlay */}
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 28, height: 28, background: '#fff', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>🧾</div>
          </div>
        </div>

        {/* urlText */}
        <div style={{ fontSize: 9, color: '#666', textAlign: 'center', marginBottom: 18, padding: '0 10px', lineHeight: 1.5 }}>
          maoi.app/inspect/0312456789<br />
          <span style={{ color: '#a8a29e' }}>Tóm tắt công khai · Không lộ giao dịch nội bộ</span>
        </div>

        {/* Info card — masked data */}
        <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e0e0e0', padding: '10px 14px', width: '100%', marginBottom: 14 }}>
          <div style={{ fontSize: 9, fontWeight: 700, color: '#666', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 8 }}>Thông tin hiển thị</div>
          {[
            ['Tên HKD', 'Quán Phở Vĩnh Phát'],
            ['MST', '031•••••••'],
            ['Ngành nghề', 'Nhà hàng / Ăn uống'],
            ['Doanh thu Q1', 'Đang hoạt động ✓'],
          ].map(([l, v]) => (
            <div key={l as string} style={{ display: 'flex', justifyContent: 'space-between', padding: '3px 0', borderTop: '0.5px solid #f5f5f4' }}>
              <span style={{ fontSize: 8.5, color: '#888' }}>{l}</span>
              <span style={{ fontSize: 8.5, fontWeight: 600, color: '#333' }}>{v}</span>
            </div>
          ))}
        </div>

        {/* buttonRow: two buttons border #007AFF */}
        <div style={{ display: 'flex', gap: 10, width: '100%' }}>
          {['📤 Chia sẻ', '🖨️ In QR'].map(btn => (
            <div key={btn} style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5, background: '#fff', border: '1px solid #007AFF', borderRadius: 10, padding: '8px 0', fontSize: 10, fontWeight: 600, color: '#007AFF' }}>{btn}</div>
          ))}
        </div>
      </div>
    </Phone>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// TAX DEADLINES — TaxDeadlinesScreen.tsx
// bg #f5f5f5; deadlineCard: bg white borderRadius 12 shadow padding 16
// deadlineStatusBadge: borderRadius 12; summaryCard: bg white
// actionButton: bg #f5f5f5 borderRadius 6
// ─────────────────────────────────────────────────────────────────────────────
export function TaxDeadlinesPhone() {
  return (
    <Phone label="TaxDeadlinesScreen.tsx · Hạn nộp thuế">
      {/* header */}
      <div style={{ background: '#fff', borderBottom: '1px solid #e0e0e0', padding: '8px 12px', textAlign: 'center' }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: '#333' }}>Hạn nộp thuế 2026</div>
        <div style={{ fontSize: 9, color: '#666', marginTop: 2 }}>NĐ 68/2026 · PP2 Lợi nhuận</div>
      </div>

      {/* yearSelectorCard */}
      <div style={{ background: '#fff', borderBottom: '1px solid #e0e0e0', padding: '8px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <div style={{ background: '#f0f8ff', borderRadius: 20, padding: '3px 10px', display: 'flex', alignItems: 'center', gap: 4 }}>
            <span style={{ fontSize: 9, color: '#007AFF', fontWeight: 600 }}>📊 PP2 · Lợi nhuận</span>
          </div>
        </div>
        <div style={{ background: '#E3F2FD', borderRadius: 6, padding: '3px 9px', display: 'flex', alignItems: 'center', gap: 3 }}>
          <span style={{ fontSize: 9, color: '#007AFF', fontWeight: 600 }}>2026 ▾</span>
        </div>
      </div>

      {/* summaryCard: bg white, summaryGrid */}
      <div style={{ background: '#fff', borderBottom: '1px solid #e0e0e0', padding: '10px 14px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          {[
            { n: '4', l: 'Kỳ kê khai' },
            { n: '1', l: 'Quá hạn' },
            { n: '3', l: 'Sắp tới' },
          ].map((s, i) => (
            <div key={s.l} style={{ flex: 1, textAlign: 'center', borderRight: i < 2 ? '1px solid #f0f0f0' : 'none' }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: '#333', marginBottom: 3 }}>{s.n}</div>
              <div style={{ fontSize: 8.5, color: '#666' }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* deadlinesList — bg #f5f5f5 */}
      <div style={{ background: '#f5f5f5', padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {[
          { title: 'Kê khai Quý I/2026', desc: 'Thuế GTGT + TNCN Q1', date: '30/04/2026', days: -5,  status: 'Quá hạn',  statusBg: '#fef2f2', statusC: '#dc2626', complete: false },
          { title: 'Kê khai Quý II/2026', desc: 'Thuế GTGT + TNCN Q2', date: '30/07/2026', days: 101, status: 'Sắp tới',  statusBg: '#fffbeb', statusC: '#d97706', complete: false },
          { title: 'Quyết toán TNCN 2026', desc: 'Nộp trước 31/03/2027', date: '31/03/2027', days: 375, status: 'Kế hoạch', statusBg: '#f5f5f5', statusC: '#666',    complete: false },
        ].map(d => (
          /* deadlineCard: bg white borderRadius 12 shadow padding 16 */
          <div key={d.title} style={{ background: '#fff', borderRadius: 12, padding: '12px 14px', boxShadow: '0 1px 2px rgba(0,0,0,0.08)' }}>
            {/* deadlineHeader */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
              <div style={{ display: 'flex', gap: 8, flex: 1 }}>
                {/* checkbox */}
                <div style={{ width: 18, height: 18, borderRadius: 9, border: '2px solid #e0e0e0', flexShrink: 0, marginTop: 1 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 11, fontWeight: 600, color: '#333', marginBottom: 2 }}>{d.title}</div>
                  <div style={{ fontSize: 9, color: '#666' }}>{d.desc}</div>
                </div>
              </div>
              {/* deadlineStatusBadge: borderRadius 12 */}
              <div style={{ background: d.statusBg, borderRadius: 12, padding: '3px 8px', flexShrink: 0, marginLeft: 6 }}>
                <span style={{ fontSize: 8.5, fontWeight: 600, color: d.statusC }}>{d.status}</span>
              </div>
            </div>

            {/* deadlineDetails */}
            <div style={{ paddingLeft: 26, display: 'flex', gap: 16 }}>
              {[
                { l: 'Hạn nộp', v: d.date },
                { l: d.days < 0 ? 'Trễ' : 'Còn lại', v: `${Math.abs(d.days)} ngày`, c: d.days < 0 ? '#dc2626' : '#333' },
              ].map(row => (
                <div key={row.l}>
                  <div style={{ fontSize: 8, color: '#666', marginBottom: 2 }}>{row.l}</div>
                  <div style={{ fontSize: 10, fontWeight: 600, color: (row as any).c || '#333' }}>{row.v}</div>
                </div>
              ))}
            </div>

            {/* deadlineActions */}
            <div style={{ display: 'flex', gap: 6, marginTop: 10, paddingLeft: 26 }}>
              {['📋 Kê khai', '📅 Nhắc nhở'].map(btn => (
                /* actionButton: bg #f5f5f5 borderRadius 6 */
                <div key={btn} style={{ display: 'flex', alignItems: 'center', gap: 3, padding: '5px 9px', background: '#f5f5f5', borderRadius: 6, fontSize: 8.5, color: '#444', fontWeight: 500 }}>{btn}</div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Phone>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// TAX PROFILE / REVENUE THRESHOLD — RevenueThresholdScreen.tsx
// Shows revenue group selector + PP1/PP2 method choice
// Palette from tax-legal.tsx: C.bg #f7f5f1, C.amber #b45309, C.green #15803d
// ─────────────────────────────────────────────────────────────────────────────
export function TaxProfilePhone() {
  return (
    <Phone label="RevenueThresholdScreen.tsx · Phương pháp thuế">
      {/* header */}
      <div style={{ background: '#fff', borderBottom: '1px solid #e5ddd2', padding: '8px 12px', display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontSize: 10, color: '#b45309' }}>‹</span>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#1c1917' }}>Hồ sơ thuế</div>
          <div style={{ fontSize: 8, color: '#a8a29e', marginTop: 1 }}>NĐ 68/2026 · Chọn phương pháp</div>
        </div>
      </div>

      <div style={{ background: '#f7f5f1', padding: '10px 11px', display: 'flex', flexDirection: 'column', gap: 9 }}>

        {/* Revenue bracket selector */}
        <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e5ddd2', overflow: 'hidden' }}>
          <div style={{ padding: '8px 12px', background: '#fffbeb', borderBottom: '1px solid #fde68a' }}>
            <div style={{ fontSize: 9, fontWeight: 700, color: '#78350f', textTransform: 'uppercase', letterSpacing: 0.5 }}>Doanh thu ước tính</div>
          </div>
          {[
            { label: '≤ 500 Tr/năm',    tag: 'Miễn hoàn toàn', tagBg: '#f0fdf4', tagBd: '#bbf7d0', tagC: '#15803d', on: false },
            { label: '500 Tr – 3 Tỷ',   tag: 'Chọn PP',        tagBg: '#fff3cd', tagBd: '#ffda6a', tagC: '#b45309', on: true  },
            { label: '3 Tỷ – 50 Tỷ',   tag: 'Bắt buộc PP2',   tagBg: '#eff6ff', tagBd: '#bfdbfe', tagC: '#1d4ed8', on: false },
            { label: '> 50 Tỷ',         tag: 'Bắt buộc PP2',   tagBg: '#fef2f2', tagBd: '#fecaca', tagC: '#dc2626', on: false },
          ].map((row, i) => (
            <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: row.on ? '#fffbeb' : '#fff', borderTop: i > 0 ? '0.5px solid #f5efe4' : 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <div style={{ width: 16, height: 16, borderRadius: 8, border: `2px solid ${row.on ? '#b45309' : '#e5ddd2'}`, background: row.on ? '#b45309' : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {row.on && <div style={{ width: 6, height: 6, borderRadius: 3, background: '#fff' }} />}
                </div>
                <span style={{ fontSize: 10, fontWeight: row.on ? 700 : 500, color: row.on ? '#78350f' : '#57534e' }}>{row.label}</span>
              </div>
              <div style={{ background: row.tagBg, border: `1px solid ${row.tagBd}`, borderRadius: 10, padding: '2px 7px' }}>
                <span style={{ fontSize: 7.5, fontWeight: 700, color: row.tagC }}>{row.tag}</span>
              </div>
            </div>
          ))}
        </div>

        {/* PP1 vs PP2 method cards */}
        <div style={{ fontSize: 9, fontWeight: 700, color: '#9c8f7a', textTransform: 'uppercase', letterSpacing: 0.7 }}>Chọn phương pháp tính thuế</div>

        {/* PP1 card */}
        <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e5ddd2', padding: '11px 13px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 7 }}>
            <div style={{ width: 16, height: 16, borderRadius: 8, border: '2px solid #e5ddd2', background: '#fff' }} />
            <span style={{ fontSize: 11, fontWeight: 600, color: '#57534e' }}>PP1 · Khoán doanh thu</span>
          </div>
          <div style={{ background: '#FFF3E0', borderRadius: 8, padding: '7px 10px', fontSize: 8.5, color: '#92400e', lineHeight: 1.5 }}>
            % cố định × DT · Không cần chứng từ chi phí · Ổn định 2 năm
          </div>
        </div>

        {/* PP2 card — selected with teal border */}
        <div style={{ background: '#fff', borderRadius: 12, border: '2px solid #15803d', padding: '11px 13px', position: 'relative' }}>
          <div style={{ position: 'absolute', top: -8, right: 10, background: '#15803d', borderRadius: 8, padding: '2px 8px', fontSize: 7, fontWeight: 800, color: '#fff' }}>✓ Đã chọn</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 7 }}>
            <div style={{ width: 16, height: 16, borderRadius: 8, border: '2px solid #15803d', background: '#15803d', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ width: 6, height: 6, borderRadius: 3, background: '#fff' }} />
            </div>
            <span style={{ fontSize: 11, fontWeight: 700, color: '#15803d' }}>PP2 · Lợi nhuận thực</span>
          </div>
          <div style={{ background: '#E3F2FD', borderRadius: 8, padding: '7px 10px', fontSize: 8.5, color: '#1e3a8a', lineHeight: 1.5 }}>
            (DT − Chi phí − Giảm trừ) × Biểu 5 bậc · Cần Mua Hàng để ghi chi phí
          </div>
        </div>

        {/* Save button */}
        <div style={{ background: '#15803d', borderRadius: 12, padding: '11px', textAlign: 'center' }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: '#fff' }}>✓ Lưu phương pháp thuế</span>
        </div>

      </div>
    </Phone>
  )
}