// src/components/HomepageScreens.tsx
// ─────────────────────────────────────────────────────────────────────────────
// Group B — Homepage phone screen mockups, pixel-faithfully reconstructed
// from real TalkPOS source code.
//
// SOURCES:
//   SellIVRPhone      → IVRMode.tsx (s.* palette: #faf7f2, #e8e2d9, #f97316 arc)
//   SellManualPhone   → MenuGrid.tsx + OrderPanel.tsx (AMBER #d97706, GREEN #15803d)
//   AISettingsPhone   → AIAssistantSettingsScreen.tsx (#f5f5f5 bg, white sections)
//   LedgerMonthPhone  → ledger.tsx (C.* palette: #faf7f2, #c8700a amber, #198754 green)
//   LedgerAnnualPhone → LedgerScreen2.tsx (heroBigNum fontSize 40, month grid 4×3)
//   TaxCalcPhone      → PersonalIncomeScreen.tsx + RevenueThresholdScreen.tsx
// ─────────────────────────────────────────────────────────────────────────────

// ─── Shared phone shell ───────────────────────────────────────────────────────
// Real: borderRadius 38, pill 72×6, inner bg #faf7f2, status bar white
function Phone({
  children, label, accent = false,
}: {
  children: React.ReactNode; label: string; accent?: boolean
}) {
  return (
    <div style={{ width: 252, fontFamily: '-apple-system,BlinkMacSystemFont,sans-serif', flexShrink: 0 }}>
      <div style={{
        background: '#1a1a1a', borderRadius: 38, padding: '10px 6px',
        border: accent ? '1.5px solid rgba(245,166,35,0.45)' : '1.5px solid rgba(255,255,255,0.06)',
        boxShadow: '0 32px 64px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.04)',
      }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 6 }}>
          <div style={{ width: 72, height: 6, background: '#2a2a2a', borderRadius: 3 }} />
        </div>
        <div style={{ background: '#faf7f2', borderRadius: 30, overflow: 'hidden', minHeight: 440 }}>
          {/* status bar — bg #fff, border #e8e2d9 */}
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

// ─── StatsBar (exact from StatsBar.tsx / BuyScreen.tsx) ──────────────────────
// cell: paddingVertical 9, label fontSize 6.5 color #a8a29e uppercase letterSpacing 0.7
// value: fontSize 16 fontWeight 800 letterSpacing -0.3
// toggle: width 67, track 43×24 borderRadius 12
function StatsBar({
  stats, ivrOn, ivrLabel = 'IVR', ivrColor = '#dc2626',
}: {
  stats: { l: string; v: string; c: string }[]
  ivrOn: boolean; ivrLabel?: string; ivrColor?: string
}) {
  return (
    <div style={{ background: '#fff', borderBottom: '1px solid #e8e2d9', display: 'flex', flexShrink: 0 }}>
      {stats.map((s, i) => (
        <div key={s.l} style={{ flex: 1, padding: '9px 4px', textAlign: 'center', borderRight: i < stats.length - 1 ? '1px solid #f0ebe3' : 'none' }}>
          <div style={{ fontSize: 5.5, fontWeight: 700, letterSpacing: 0.7, color: '#a8a29e', textTransform: 'uppercase', marginBottom: 2 }}>{s.l}</div>
          <div style={{ fontSize: 16, fontWeight: 800, letterSpacing: -0.3, color: s.c }}>{s.v}</div>
        </div>
      ))}
      <div style={{ width: 54, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2, padding: '7px 0' }}>
        <span style={{ fontSize: 5.5, fontWeight: 700, letterSpacing: 0.5, color: ivrOn ? ivrColor : '#a8a29e', textTransform: 'uppercase' }}>{ivrLabel}</span>
        <div style={{ width: 34, height: 18, borderRadius: 9, background: ivrOn ? ivrColor : '#e7e5e4', border: `1.5px solid ${ivrOn ? ivrColor : '#e8e2d9'}`, display: 'flex', alignItems: 'center', padding: '0 2px', justifyContent: ivrOn ? 'flex-end' : 'flex-start' }}>
          <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#fff', boxShadow: '0 1px 2px rgba(0,0,0,0.2)' }} />
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// SELL IVR — IVRMode.tsx CONFIRMING state
// voiceZone: border #fca5a5 (active), micBtn bg #fef2f2 border #fecaca
// arcFill: #f97316 (orange), AI bubble: #fffbeb/#fde68a
// confirmHero: bg #0f172a, total fontSize 44 fontWeight 900 #f1f5f9
// mc.row: borderLeft 5 solid, borderRadius 14, bg #fff
// ─────────────────────────────────────────────────────────────────────────────
export function SellIVRPhone() {
  return (
    <Phone label="IVRMode.tsx · CONFIRMING state">
      <StatsBar
        stats={[
          { l: 'DOANH THU', v: '2.4M', c: '#15803d' },
          { l: 'GIAO DỊCH', v: '28',   c: '#c8700a' },
          { l: 'NỢ',        v: '—',    c: '#a8a29e' },
        ]}
        ivrOn={true} ivrColor="#dc2626"
      />

      {/* voiceZone CONFIRMING — s.voiceZoneActive border #fca5a5 */}
      <div style={{ margin: '10px 10px 6px', background: '#fff', borderRadius: 14, border: '1.5px solid #fca5a5', overflow: 'hidden' }}>
        <div style={{ padding: '14px 16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          {/* micRing 88×88, arcFill #f97316, micListening: bg #fef2f2 border #fecaca */}
          <div style={{ width: 72, height: 72, borderRadius: '50%', border: '3.5px solid #f97316', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fef2f2', boxShadow: '0 0 0 6px rgba(252,165,165,0.15)' }}>
            <span style={{ fontSize: 26 }}>🎤</span>
          </div>
          {/* micStatus color #dc2626 CONFIRMING */}
          <div style={{ fontSize: 10, fontWeight: 700, color: '#dc2626' }}>🔴 Đang nghe xác nhận…</div>
          {/* toggleBack: bg #f5f0e8 border #e8e2d9 borderRadius 20 */}
          <div style={{ background: '#f5f0e8', borderRadius: 20, border: '1px solid #e8e2d9', padding: '3px 12px' }}>
            <span style={{ fontSize: 9, fontWeight: 700, color: '#57534e' }}>🍽️ Chuyển sang Menu</span>
          </div>
        </div>

        {/* AI bubble — bubbleRow: gap 8; bubbleAv: 28×28 bg #fffbeb border #fde68a */}
        <div style={{ margin: '0 12px 10px', display: 'flex', gap: 7, alignItems: 'flex-start' }}>
          <div style={{ width: 28, height: 28, borderRadius: 14, background: '#fffbeb', border: '1.5px solid #fde68a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, flexShrink: 0 }}>🤖</div>
          {/* bubble: borderTopRightRadius 14 borderBottomLeftRadius 14 borderBottomRightRadius 14 */}
          <div style={{ flex: 1, background: '#fff', border: '1px solid #e8e2d9', borderTopRightRadius: 14, borderBottomLeftRadius: 14, borderBottomRightRadius: 14, padding: '8px 10px' }}>
            {/* bubbleLbl: fontSize 10 fontWeight 700 color #a8a29e uppercase letterSpacing 0.5 */}
            <div style={{ fontSize: 8, fontWeight: 700, color: '#a8a29e', letterSpacing: 0.5, textTransform: 'uppercase', marginBottom: 3 }}>Má hỏi:</div>
            {/* bubbleTxt: fontSize 14 fontWeight 600 color #1c1917 */}
            <div style={{ fontSize: 10, fontWeight: 600, color: '#1c1917', lineHeight: 1.5, fontStyle: 'italic' }}>"3 cà phê sữa 25K, 2 trà sữa 35K, tiền mặt, tổng 145K — đúng không?"</div>
          </div>
        </div>
      </div>

      {/* MenuMatchCards — mc.wrap: margin 14 gap 7
          mc.row: borderLeft 5 solid, bg #fff, borderRadius 14, padding 10 12, gap 10
          mc.icon: 44×44 borderRadius 12; mc.qtyBadge: borderRadius 20 */}
      <div style={{ margin: '0 10px 6px', display: 'flex', flexDirection: 'column', gap: 5 }}>
        {[
          { e: '☕', c: '#d97706', bg: '#fffbeb', name: 'Cà phê sữa đá', q: 3, price: '75K' },
          { e: '🧋', c: '#2563eb', bg: '#eff6ff', name: 'Trà sữa trân châu', q: 2, price: '70K' },
        ].map(item => (
          <div key={item.name} style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#fff', borderRadius: 14, borderLeft: `5px solid ${item.c}`, padding: '9px 10px', boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}>
            {/* mc.icon: 44×44 borderRadius 12 */}
            <div style={{ width: 38, height: 38, borderRadius: 12, background: item.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>{item.e}</div>
            <span style={{ flex: 1, fontSize: 10, fontWeight: 700, color: '#1c1917' }}>{item.name}</span>
            {/* mc.qtyBadge: borderRadius 20, bg color */}
            <div style={{ background: item.c, borderRadius: 20, padding: '3px 8px', display: 'flex', alignItems: 'center', gap: 2 }}>
              <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.8)' }}>×</span>
              <span style={{ fontSize: 13, fontWeight: 900, color: '#fff' }}>{item.q}</span>
            </div>
            <span style={{ fontSize: 11, fontWeight: 800, color: '#1c1917', minWidth: 28, textAlign: 'right' }}>{item.price}</span>
          </div>
        ))}
      </div>

      {/* confirmCard — borderRadius 20, border #e8e2d9, bg #fff, shadow */}
      <div style={{ margin: '0 10px 8px', background: '#fff', borderRadius: 20, border: '1.5px solid #e8e2d9', padding: 14, boxShadow: '0 3px 8px rgba(0,0,0,0.1)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
          <span style={{ fontSize: 10, fontWeight: 800, color: '#1c1917', letterSpacing: 0.3 }}>🧾 Xác nhận đơn hàng</span>
          <div>
            <div style={{ fontSize: 7, color: '#a8a29e', fontStyle: 'italic' }}>tự lưu 5s</div>
            {/* countdownTrack: width 80 height 5 bg #f5f5f4 */}
            <div style={{ width: 60, height: 4, background: '#f5f5f4', borderRadius: 2, marginTop: 2, overflow: 'hidden' }}>
              <div style={{ width: '55%', height: 4, background: '#d97706', borderRadius: 2 }} />
            </div>
          </div>
        </div>
        {/* confirmHero: bg #0f172a, borderRadius 16 */}
        <div style={{ background: '#0f172a', borderRadius: 16, padding: '14px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
          {/* confirmTotal: fontSize 44 fontWeight 900 color #f1f5f9 letterSpacing -1 */}
          <div style={{ fontSize: 32, fontWeight: 900, color: '#f1f5f9', letterSpacing: -1 }}>145K</div>
          {/* payTM: bg #15803d */}
          <div style={{ background: '#15803d', borderRadius: 20, padding: '5px 14px' }}>
            <span style={{ fontSize: 11, fontWeight: 800, color: '#fff', letterSpacing: 0.5 }}>💵 Tiền mặt</span>
          </div>
        </div>
      </div>
    </Phone>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// SELL MANUAL — MenuGrid.tsx + OrderPanel.tsx
// tabsBar bg #fff border #e8e2d9; tabPillActive bg #d97706
// grid: 4-col, card 23.5% borderRadius 10 minHeight 74
// cardSelected: border #15803d bg #f0fdf4
// OrderPanel: root bg #f5f0e8; row bg #fff border #e8e2d9 borderRadius 10
// qBtn: 32×32 borderRadius 16; payment buttons: TM green / TK blue / Nợ red
// ─────────────────────────────────────────────────────────────────────────────
export function SellManualPhone() {
  return (
    <Phone label="ManualMode.tsx · MenuGrid + OrderPanel">
      <StatsBar
        stats={[
          { l: 'DOANH THU', v: '2.4M', c: '#15803d' },
          { l: 'GIAO DỊCH', v: '28',   c: '#c8700a' },
          { l: 'NỢ',        v: '—',    c: '#a8a29e' },
        ]}
        ivrOn={false}
      />

      {/* tabsBar — bg #fff borderBottom #e8e2d9 */}
      <div style={{ background: '#fff', borderBottom: '1px solid #e8e2d9', padding: '5px 7px', display: 'flex', gap: 3 }}>
        {[
          { l: '🍽️ Tất cả', on: true },
          { l: '☕ Uống',   on: false },
          { l: '🍜 Ăn',    on: false },
          { l: '🍰 Tráng', on: false },
        ].map(t => (
          <div key={t.l} style={{ padding: '3px 8px', borderRadius: 20, background: t.on ? '#d97706' : '#f5f0e8', border: `1px solid ${t.on ? '#d97706' : '#e8e2d9'}`, fontSize: 8, fontWeight: 700, color: t.on ? '#fff' : '#57534e' }}>{t.l}</div>
        ))}
      </div>

      {/* MenuGrid — 4-col grid, card 23.5% */}
      <div style={{ background: '#fff', padding: '5px 5px 3px', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 4 }}>
        {[
          { e: '☕', n: 'Cà phê sữa', p: '25K', q: 2,  sel: true  },
          { e: '🧋', n: 'Trà sữa',   p: '35K', q: 1,  sel: true  },
          { e: '🍜', n: 'Phở bò',    p: '65K', q: 0,  sel: false },
          { e: '🥖', n: 'Bánh mì',   p: '20K', q: 0,  sel: false },
          { e: '🍹', n: 'Sinh tố',   p: '40K', q: 0,  sel: false },
          { e: '🍚', n: 'Cơm tấm',  p: '55K', q: 0,  sel: false },
          { e: '🧃', n: 'Nước cam', p: '20K', q: 0,  sel: false },
          { e: '🫖', n: 'Trà đào',  p: '30K', q: 0,  sel: false },
        ].map(item => (
          <div key={item.n} style={{ border: `1.5px solid ${item.sel ? '#15803d' : '#e8e2d9'}`, borderRadius: 10, padding: '6px 2px', textAlign: 'center', background: item.sel ? '#f0fdf4' : '#fff', position: 'relative', minHeight: 68 }}>
            {/* qty badge top-right */}
            {item.q > 0 && (
              <div style={{ position: 'absolute', top: -4, right: -4, width: 14, height: 14, borderRadius: '50%', background: '#d97706', fontSize: 7, fontWeight: 800, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{item.q}</div>
            )}
            <div style={{ fontSize: 20, lineHeight: 1.2 }}>{item.e}</div>
            <div style={{ fontSize: 7, fontWeight: 700, color: '#1c1917', lineHeight: 1.2, marginTop: 1 }}>{item.n}</div>
            <div style={{ fontSize: 7, fontWeight: 700, color: item.sel ? '#15803d' : '#d97706' }}>{item.p}</div>
          </div>
        ))}
      </div>

      {/* OrderPanel — root bg #f5f0e8 */}
      <div style={{ background: '#f5f0e8', borderTop: '1px solid #e8e2d9' }}>
        {/* header — bg #fff borderBottom */}
        <div style={{ background: '#fff', borderBottom: '1px solid #e8e2d9', padding: '6px 10px', display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 9, fontWeight: 800, color: '#1c1917', letterSpacing: 0.3 }}>🧾 Đơn hàng</span>
          <span style={{ fontSize: 9, fontWeight: 700, color: '#dc2626' }}>Xoá tất cả</span>
        </div>
        {/* order rows — row: bg #fff border #e8e2d9 borderRadius 10, padding 8 10, gap 8 */}
        <div style={{ padding: '6px 8px', display: 'flex', flexDirection: 'column', gap: 4 }}>
          {[
            { e: '☕', n: 'Cà phê sữa đá', q: 2, s: '50K' },
            { e: '🧋', n: 'Trà sữa trân châu', q: 1, s: '35K' },
          ].map(row => (
            <div key={row.n} style={{ display: 'flex', alignItems: 'center', gap: 7, background: '#fff', borderRadius: 10, border: '1px solid #e8e2d9', padding: '7px 9px', boxShadow: '0 1px 2px rgba(0,0,0,0.04)' }}>
              <span style={{ fontSize: 16, flexShrink: 0 }}>{row.e}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: '#1c1917' }}>{row.n}</div>
              </div>
              {/* qty controls — qBtn 32×32 borderRadius 16 */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <div style={{ width: 24, height: 24, borderRadius: 12, background: '#fef2f2', border: '1.5px solid #fecaca', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, color: '#dc2626', fontWeight: 800 }}>−</div>
                <span style={{ fontSize: 13, fontWeight: 800, color: '#1c1917', minWidth: 18, textAlign: 'center' }}>{row.q}</span>
                <div style={{ width: 24, height: 24, borderRadius: 12, background: '#f0fdf4', border: '1.5px solid #bbf7d0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, color: '#15803d', fontWeight: 800 }}>+</div>
              </div>
              <span style={{ fontSize: 13, fontWeight: 800, minWidth: 28, textAlign: 'right' }}>{row.s}</span>
            </div>
          ))}
        </div>
        {/* total + payment buttons */}
        <div style={{ padding: '4px 8px 8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 2px 6px' }}>
            <span style={{ fontSize: 10, fontWeight: 700, color: '#57534e' }}>Tổng cộng</span>
            <span style={{ fontSize: 16, fontWeight: 900, color: '#1c1917' }}>85K</span>
          </div>
          {/* payment buttons — TM green, TK blue, Nợ red */}
          <div style={{ display: 'flex', gap: 4 }}>
            {[
              { l: '💵 Tiền mặt', bg: '#f0fdf4', bd: '#bbf7d0', c: '#15803d' },
              { l: '📱 CK',        bg: '#eff6ff', bd: '#bfdbfe', c: '#1d4ed8' },
              { l: '📝 Nợ',        bg: '#fef2f2', bd: '#fecaca', c: '#dc2626' },
            ].map(btn => (
              <div key={btn.l} style={{ flex: 1, background: btn.bg, border: `1px solid ${btn.bd}`, borderRadius: 8, padding: '6px 0', textAlign: 'center', fontSize: 8, fontWeight: 700, color: btn.c }}>{btn.l}</div>
            ))}
          </div>
        </div>
      </div>
    </Phone>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// AI ASSISTANT SETTINGS — AIAssistantSettingsScreen.tsx
// bg #f5f5f5, sections: white borderRadius 12 shadow, label #333, hint #666
// wakeWordDisplay: bg #f5f0e8 border #e8e2d9; wakeWordValue: #d97706
// saveBtn: bg #007AFF
// ─────────────────────────────────────────────────────────────────────────────
export function AISettingsPhone() {
  return (
    <Phone label="AIAssistantSettingsScreen.tsx">
      {/* header — bg #fff border #e0e0e0 */}
      <div style={{ background: '#fff', borderBottom: '1px solid #e0e0e0', padding: '8px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 10, color: '#007AFF' }}>‹</span>
        <span style={{ fontSize: 12, fontWeight: 600, color: '#333' }}>Cài đặt Trợ lý AI</span>
        {/* saveBtn: bg #007AFF */}
        <div style={{ background: '#007AFF', borderRadius: 8, padding: '4px 12px' }}>
          <span style={{ fontSize: 10, fontWeight: 600, color: '#fff' }}>Lưu</span>
        </div>
      </div>

      {/* content: padding 20, bg #f5f5f5 */}
      <div style={{ background: '#f5f5f5', padding: '12px 10px', display: 'flex', flexDirection: 'column', gap: 10 }}>

        {/* section: bg white borderRadius 12 shadow padding 16 */}
        <div style={{ background: '#fff', borderRadius: 12, padding: '11px 13px', boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: '#333', marginBottom: 6 }}>Tên trợ lý</div>
          {/* input: border #ddd borderRadius 8 bg #fafafa */}
          <div style={{ border: '1px solid #ddd', borderRadius: 8, padding: '8px 10px', background: '#fafafa', fontSize: 11, color: '#333', fontWeight: 500 }}>Má</div>
          <div style={{ fontSize: 9, color: '#666', marginTop: 5 }}>Tên trợ lý sẽ hiện trong các phản hồi</div>
        </div>

        {/* Wake word section */}
        <div style={{ background: '#fff', borderRadius: 12, padding: '11px 13px', boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: '#333', marginBottom: 6 }}>Từ đánh thức</div>
          {/* wakeWordDisplay: bg #f5f0e8 border #e8e2d9 */}
          <div style={{ background: '#f5f0e8', border: '1px solid #e8e2d9', borderRadius: 8, padding: '8px 12px' }}>
            {/* wakeWordValue: #d97706 fontWeight 700 fontSize 16 */}
            <span style={{ fontSize: 13, fontWeight: 700, color: '#d97706', letterSpacing: 0.3 }}>"Má ơi"</span>
          </div>
          <div style={{ fontSize: 9, color: '#666', marginTop: 5 }}>Tự động theo tên trợ lý — gọi tên này để kích hoạt</div>
        </div>

        {/* Giọng đọc picker */}
        <div style={{ background: '#fff', borderRadius: 12, padding: '11px 13px', boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: '#333', marginBottom: 6 }}>Giọng đọc</div>
          <div style={{ border: '1px solid #ddd', borderRadius: 8, padding: '8px 10px', background: '#fafafa', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 11, color: '#333' }}>Miền Nam</span>
            <span style={{ fontSize: 11, color: '#666' }}>▾</span>
          </div>
          <div style={{ fontSize: 9, color: '#666', marginTop: 5 }}>Chọn vùng miền cho giọng đọc</div>
        </div>

        {/* Voice enabled toggle */}
        <div style={{ background: '#fff', borderRadius: 12, padding: '11px 13px', boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 11, fontWeight: 600, color: '#333', marginBottom: 3 }}>Bật giọng nói</div>
              <div style={{ fontSize: 9, color: '#666' }}>Cho phép trợ lý đọc phản hồi</div>
            </div>
            {/* toggle ON — bg #d97706 */}
            <div style={{ width: 40, height: 22, borderRadius: 11, background: '#d97706', display: 'flex', alignItems: 'center', padding: '0 2px', justifyContent: 'flex-end' }}>
              <div style={{ width: 17, height: 17, borderRadius: '50%', background: '#fff', boxShadow: '0 1px 2px rgba(0,0,0,0.2)' }} />
            </div>
          </div>
        </div>

        {/* IVR cache stats */}
        <div style={{ background: '#fff', borderRadius: 12, padding: '11px 13px', boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: '#333', marginBottom: 8 }}>Bộ nhớ IVR offline</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 }}>
            <span style={{ fontSize: 10, color: '#666' }}>Lệnh đã học</span>
            <span style={{ fontSize: 12, fontWeight: 700, color: '#15803d' }}>247 lệnh</span>
          </div>
          <div style={{ height: 5, background: '#f0f0f0', borderRadius: 3, overflow: 'hidden', marginBottom: 5 }}>
            <div style={{ width: '82%', height: '100%', background: '#15803d', borderRadius: 3 }} />
          </div>
          <div style={{ fontSize: 9, color: '#666' }}>82% — sắp hoàn toàn offline (≥ 30 lệnh)</div>
        </div>

      </div>
    </Phone>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// LEDGER MONTHLY — ledger.tsx
// Palette C.*: cream #faf7f2, amber #c8700a, green #198754, red #dc3545
// hero: bg #faf7f2 borderBottom #e8e2d9; heroProfitValue fontSize 40 fontWeight 800
// heroMainCell: borderRadius 12 border 1.5; filterBtn: borderRadius 8
// txRow: paddingLeft 18, txAccentLine: left 0 top 8 bottom 8 width 3
// txBadge: borderRadius 6; txPayBadge: bg #f5efe4 border #e8ddd0
// ─────────────────────────────────────────────────────────────────────────────
export function LedgerMonthPhone() {
  return (
    <Phone label="ledger.tsx · Monthly view" accent>
      {/* hero — bg #faf7f2 borderBottom #e8e2d9, padding 14 16 16 */}
      <div style={{ background: '#faf7f2', borderBottom: '1px solid #e8e2d9', padding: '10px 12px 12px' }}>
        {/* heroEyebrow + month nav */}
        <div style={{ fontSize: 8, fontWeight: 700, color: '#5a4f3e', letterSpacing: 1.2, textTransform: 'uppercase', marginBottom: 5 }}>SỔ SÁCH</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 11 }}>
          {/* navBtn: 36×36 borderRadius 10 bg #fff border 1.5 #e8e2d9 */}
          <div style={{ width: 28, height: 28, borderRadius: 9, background: '#fff', border: '1.5px solid #e8e2d9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, color: '#a8a29e' }}>‹</div>
          {/* heroMonthText: fontSize 17 fontWeight 800 letterSpacing -0.3 */}
          <span style={{ fontSize: 14, fontWeight: 800, color: '#1c1410', letterSpacing: -0.3, flex: 1, textAlign: 'center' }}>Tháng 3/2026</span>
          <div style={{ width: 28, height: 28, borderRadius: 9, background: '#fff', border: '1.5px solid #e8e2d9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, color: '#a8a29e' }}>›</div>
        </div>

        {/* heroProfitBlock — heroProfitValue fontSize 42 fontWeight 800 */}
        <div style={{ marginBottom: 10 }}>
          <div style={{ fontSize: 8, fontWeight: 700, color: '#5a4f3e', letterSpacing: 0.8, textTransform: 'uppercase', marginBottom: 3 }}>Lợi nhuận</div>
          <div style={{ display: 'flex', alignItems: 'stretch', gap: 8 }}>
            <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: -2, lineHeight: 1.1, color: '#1c1410', flex: 1 }}>7.2M</div>
            {/* heroProfitCountBadge: bg #d1e7dd border #a3cfbb borderRadius 9 */}
            <div style={{ background: '#d1e7dd', borderRadius: 9, border: '1.5px solid #a3cfbb', padding: '4px 9px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: 14, fontWeight: 800, color: '#198754', letterSpacing: 0.5 }}>28</span>
              <span style={{ fontSize: 8, fontWeight: 700, color: '#198754', letterSpacing: 0.8, textTransform: 'uppercase' }}>GIAO DỊCH</span>
            </div>
          </div>
          <div style={{ fontSize: 10, color: '#5a4f3e', marginTop: 3 }}>DT 12.4M — CP 5.2M</div>
        </div>

        {/* heroMainRow — two cards: Doanh thu green + Chi phí red */}
        <div style={{ display: 'flex', gap: 6, marginBottom: 6 }}>
          {[
            { label: 'Doanh thu', val: '12.4M', bg: '#d1e7dd', bd: '#a3cfbb', c: '#198754' },
            { label: 'Chi phí',   val: '5.2M',  bg: '#f8d7da', bd: '#f1aeb5', c: '#dc3545' },
          ].map(item => (
            <div key={item.label} style={{ flex: 1, padding: '9px 10px', borderRadius: 12, border: `1.5px solid ${item.bd}`, background: item.bg }}>
              <div style={{ fontSize: 8, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.4, color: item.c, marginBottom: 3 }}>{item.label}</div>
              <div style={{ fontSize: 18, fontWeight: 900, letterSpacing: -0.5, color: item.c }}>{item.val}</div>
            </div>
          ))}
        </div>

        {/* heroDebtStack — Phải thu amber + Phải trả orange */}
        <div style={{ display: 'flex', gap: 6 }}>
          {[
            { label: 'Phải thu', val: '1.8M', bg: '#fff3cd', bd: '#ffda6a', c: '#c8700a' },
            { label: 'Phải trả', val: '640K', bg: '#fff4ec', bd: '#ffd5b0', c: '#c05c10' },
          ].map(item => (
            <div key={item.label} style={{ flex: 1, padding: '7px 9px', borderRadius: 12, border: `1.5px solid ${item.bd}`, background: item.bg }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 3 }}>
                <div style={{ width: 6, height: 6, borderRadius: 3, background: item.c }} />
                <span style={{ fontSize: 8, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.4, color: item.c }}>{item.label}</span>
              </div>
              <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: -0.5, color: item.c }}>{item.val}</div>
            </div>
          ))}
        </div>
      </div>

      {/* filterBar — filterBtn: borderRadius 8 border #e8ddd0 bg #f5efe4 */}
      <div style={{ borderBottom: '1px solid #ede8e0' }}>
        <div style={{ display: 'flex', gap: 5, padding: '7px 9px 6px' }}>
          {['Tất cả', 'Bán', 'Mua', 'Chi', 'Thuế'].map((f, i) => (
            <div key={f} style={{ flex: 1, padding: '4px 2px', borderRadius: 8, border: `1.5px solid ${i === 0 ? '#c8700a' : '#e8ddd0'}`, background: i === 0 ? '#fff3cd' : '#f5efe4', textAlign: 'center' }}>
              <span style={{ fontSize: 8, fontWeight: 600, color: i === 0 ? '#c8700a' : '#5a4f3e' }}>{f}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Transaction rows — card bg #fff borderRadius 14 */}
      <div style={{ background: '#fff', borderRadius: 14, border: '1px solid #e8ddd0', margin: '8px 10px', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
        {/* dayHeader */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', borderBottom: '1px solid #ede8e0' }}>
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, color: '#1c1410' }}>Hôm nay · 8/3/2026</div>
            <div style={{ fontSize: 8, color: '#5a4f3e', marginTop: 1 }}>Bán 490K · Mua 200K</div>
          </div>
          {/* dayBadge: bg #cfe2ff border #9ec5fe */}
          <div style={{ background: '#cfe2ff', borderRadius: 12, padding: '2px 8px', border: '1px solid #9ec5fe' }}>
            <span style={{ fontSize: 9, fontWeight: 700, color: '#0d6efd' }}>5 giao dịch</span>
          </div>
        </div>
        {/* txRow items — paddingLeft 18, txAccentLine left 0 */}
        {[
          { type: 'BÁN', typeBg: '#d1e7dd', typeBd: '#a3cfbb', typeC: '#198754', accent: '#198754', contact: 'Khách lẻ', meta: 'Cà phê sữa × 2', pay: '💵 TM', time: '10:32', amt: '+50K', amtC: '#198754' },
          { type: 'MUA', typeBg: '#f8d7da', typeBd: '#f1aeb5', typeC: '#dc3545', accent: '#dc3545', contact: 'Chị Hai thịt', meta: 'Thịt ba chỉ 2kg', pay: '🏦 TK', time: '08:15', amt: '−300K', amtC: '#dc3545' },
          { type: 'BÁN', typeBg: '#d1e7dd', typeBd: '#a3cfbb', typeC: '#198754', accent: '#198754', contact: 'Chị Lan', meta: 'Rau cải · GHI NỢ', pay: '📝 Nợ', time: '14:47', amt: 'Nợ 20K', amtC: '#c8700a' },
        ].map((tx, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', paddingRight: 9, paddingLeft: 14, paddingTop: 9, paddingBottom: 9, borderBottom: i < 2 ? '1px solid #ede8e0' : 'none', position: 'relative', gap: 8 }}>
            {/* txAccentLine: position absolute left 0 top 8 bottom 8 width 3 */}
            <div style={{ position: 'absolute', left: 0, top: 8, bottom: 8, width: 3, borderRadius: 2, background: tx.accent }} />
            {/* txLeft: minWidth 42, txBadge borderRadius 6 */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, minWidth: 36 }}>
              <div style={{ background: tx.typeBg, border: `1px solid ${tx.typeBd}`, borderRadius: 6, padding: '2px 5px' }}>
                <span style={{ fontSize: 8, fontWeight: 700, letterSpacing: 0.3, color: tx.typeC }}>{tx.type}</span>
              </div>
              <span style={{ fontSize: 8, color: '#5a4f3e' }}>{tx.time}</span>
            </div>
            {/* txMiddle */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 10, fontWeight: 600, color: '#1c1410', marginBottom: 2 }}>{tx.contact}</div>
              <div style={{ display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap' }}>
                <div style={{ background: '#f5efe4', border: '1px solid #e8ddd0', borderRadius: 5, padding: '1px 5px' }}>
                  <span style={{ fontSize: 8, fontWeight: 600, color: '#5a4f3e' }}>{tx.pay}</span>
                </div>
                <span style={{ fontSize: 8, color: '#9c8f7a' }}>{tx.meta}</span>
              </div>
            </div>
            <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: -0.3, color: tx.amtC }}>{tx.amt}</span>
          </div>
        ))}
      </div>
    </Phone>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// LEDGER ANNUAL — LedgerScreen2.tsx
// C.*: cream #faf7f2, amber #c8700a, green #198754, text #1c1410
// hero: bg C.cream; heroBigNum fontSize 40 fontWeight 800 letterSpacing -1.5
// heroGdBadge: bg greenBg border greenBorder; heroStatCard: borderRadius 12 border 1.5
// monthGrid: 4×3 monthBtn: borderRadius 11 border 1.5 C.border; monthBtnPeak: bg amberBg border amberBorder
// ─────────────────────────────────────────────────────────────────────────────
export function LedgerAnnualPhone() {
  return (
    <Phone label="LedgerScreen2.tsx · Annual view">
      {/* modalHeader */}
      <div style={{ background: '#fff', borderBottom: '1px solid #e8ddd0', padding: '8px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ width: 30, height: 30, borderRadius: 15, background: '#f5efe4', border: '1px solid #e8ddd0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, color: '#5a4f3e' }}>×</div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#1c1410' }}>Báo cáo năm</div>
          <div style={{ fontSize: 8, color: '#9c8f7a', marginTop: 1 }}>2026 · Quán Phở Vĩnh Phát</div>
        </div>
        <div style={{ width: 30 }} />
      </div>

      {/* hero — bg C.cream */}
      <div style={{ background: '#faf7f2', borderBottom: '1px solid #e8ddd0', padding: '12px 14px' }}>
        <div style={{ fontSize: 9, fontWeight: 700, color: '#5a4f3e', letterSpacing: 1.2, textTransform: 'uppercase', marginBottom: 8 }}>Doanh thu 2026</div>
        {/* yearNav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 11 }}>
          <div style={{ width: 34, height: 34, borderRadius: 10, background: '#fff', border: '1.5px solid #e8ddd0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, color: '#9c8f7a' }}>‹</div>
          <span style={{ fontSize: 15, fontWeight: 800, color: '#1c1410', letterSpacing: -0.3, flex: 1, textAlign: 'center' }}>2026</span>
          <div style={{ width: 34, height: 34, borderRadius: 10, background: '#fff', border: '1.5px solid #e8ddd0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, color: '#9c8f7a' }}>›</div>
        </div>

        {/* heroBigRow — heroBigNum fontSize 40 fontWeight 800 letterSpacing -1.5 */}
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, marginBottom: 3 }}>
          <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: -1.5, color: '#1c1410', flex: 1, lineHeight: 1.1 }}>856.2M</div>
          {/* heroGdBadge: bg #d1e7dd border #a3cfbb borderRadius 9 */}
          <div style={{ background: '#d1e7dd', borderRadius: 9, border: '1.5px solid #a3cfbb', padding: '4px 9px', display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 4 }}>
            <span style={{ fontSize: 13, fontWeight: 800, color: '#198754' }}>143</span>
            <span style={{ fontSize: 8, fontWeight: 700, color: '#198754', textTransform: 'uppercase', letterSpacing: 0.6 }}>GIAO DỊCH</span>
          </div>
        </div>
        <div style={{ fontSize: 10, color: '#5a4f3e', marginBottom: 10 }}>Lợi nhuận gộp ≈ 429.8M (50.2%)</div>

        {/* heroStatRow — two main cards */}
        <div style={{ display: 'flex', gap: 6 }}>
          {[
            { label: 'Chi phí', val: '426.4M', bg: '#f8d7da', bd: '#f1aeb5', c: '#dc3545' },
            { label: 'Thuế ước',  val: '47.4M',  bg: '#fff3cd', bd: '#ffda6a', c: '#c8700a' },
          ].map(item => (
            <div key={item.label} style={{ flex: 1, padding: '9px 10px', borderRadius: 12, border: `1.5px solid ${item.bd}`, background: item.bg }}>
              <div style={{ fontSize: 8, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.4, color: item.c, marginBottom: 3 }}>{item.label}</div>
              <div style={{ fontSize: 17, fontWeight: 900, letterSpacing: -0.5, color: item.c }}>{item.val}</div>
            </div>
          ))}
        </div>
      </div>

      {/* monthGrid — 4×3 grid (3 months visible + scroll hint) */}
      <div style={{ padding: '8px 10px' }}>
        <div style={{ fontSize: 8, fontWeight: 700, color: '#9c8f7a', textTransform: 'uppercase', letterSpacing: 0.7, marginBottom: 6 }}>Chi tiết theo tháng</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 5 }}>
          {[
            { m: 'T1', rev: '278M', cnt: '46', profit: '+', peak: false },
            { m: 'T2', rev: '291M', cnt: '52', profit: '+', peak: true  },
            { m: 'T3', rev: '287M', cnt: '45', profit: '+', peak: false },
            { m: 'T4', rev: '—',   cnt: '0',  profit: '', peak: false  },
            { m: 'T5', rev: '—',   cnt: '0',  profit: '', peak: false  },
            { m: 'T6', rev: '—',   cnt: '0',  profit: '', peak: false  },
          ].map(mo => (
            <div key={mo.m} style={{ borderRadius: 11, border: `1.5px solid ${mo.peak ? '#ffda6a' : mo.rev === '—' ? '#e8ddd0' : '#e8ddd0'}`, background: mo.peak ? '#fff3cd' : mo.rev === '—' ? '#f5efe4' : '#fff', padding: '7px 7px', minHeight: 70, opacity: mo.rev === '—' ? 0.5 : 1 }}>
              <div style={{ fontSize: 10, fontWeight: 800, color: mo.peak ? '#c8700a' : mo.rev === '—' ? '#9c8f7a' : '#5a4f3e', letterSpacing: 0.2, marginBottom: 3 }}>{mo.m}</div>
              {mo.rev !== '—' && (
                <>
                  <div style={{ fontSize: 8, fontWeight: 700, color: '#198754', marginBottom: 1 }}>{mo.rev}</div>
                  <div style={{ fontSize: 7, fontWeight: 600, color: '#9c8f7a', marginBottom: 4 }}>{mo.cnt} GD</div>
                  <div style={{ background: '#d1e7dd', borderRadius: 4, padding: '1px 4px', display: 'inline-block' }}>
                    <span style={{ fontSize: 7, fontWeight: 700, color: '#198754' }}>{mo.profit} Lãi</span>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </Phone>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// TAX CALCULATOR — PersonalIncomeScreen.tsx + RevenueThresholdScreen.tsx
// PersonalIncomeScreen palette: ms.* — bg #f7f7f5, cards white, #0F6E56 teal
// RevenueThresholdScreen: group badges, PP1 vs PP2 comparison
// ─────────────────────────────────────────────────────────────────────────────
export function TaxCalcPhone() {
  return (
    <Phone label="PersonalIncomeScreen.tsx · PP2 Lợi nhuận">
      {/* header */}
      <div style={{ background: '#fff', borderBottom: '1px solid #e0e0e0', padding: '8px 12px', display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontSize: 10, color: '#0F6E56' }}>‹</span>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#1c1917' }}>Thu nhập cá nhân</div>
          <div style={{ fontSize: 8, color: '#a8a29e', marginTop: 1 }}>NĐ 68/2026 · Biểu 5 bậc</div>
        </div>
        {/* PP2 badge */}
        <div style={{ background: '#E1F5EE', borderRadius: 8, padding: '3px 8px', border: '1px solid #a3cfbb' }}>
          <span style={{ fontSize: 8, fontWeight: 700, color: '#0F6E56' }}>PP2 · Lợi nhuận</span>
        </div>
      </div>

      <div style={{ background: '#f5f5f5', padding: '8px 10px', display: 'flex', flexDirection: 'column', gap: 8 }}>

        {/* Revenue group badge */}
        <div style={{ background: '#fff3cd', border: '1px solid #ffda6a', borderRadius: 9, padding: '7px 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 9, fontWeight: 700, color: '#664d03' }}>📊 Nhóm 2 · 500 Tr – 3 Tỷ</span>
          <span style={{ fontSize: 8, color: '#c8700a', fontWeight: 600 }}>Chọn PP</span>
        </div>

        {/* PP1 card — orange background */}
        <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e8e2d9', padding: '9px 11px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 7 }}>
            <span style={{ fontSize: 10, fontWeight: 700, color: '#5a4f3e' }}>PP1 · Khoán doanh thu</span>
            <span style={{ fontSize: 8, color: '#9c8f7a' }}>TT18/2026</span>
          </div>
          <div style={{ background: '#FFF3E0', borderRadius: 8, padding: '8px 10px', display: 'flex', flexDirection: 'column', gap: 4 }}>
            {[
              ['GTGT khoán (3%)', '54M', '#c8700a'],
              ['TNCN khoán (1.5%)', '27M', '#c8700a'],
              ['Tổng nộp', '81M', '#dc3545'],
            ].map(([l, v, c]) => (
              <div key={l as string} style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 9, color: '#57534e' }}>{l}</span>
                <span style={{ fontSize: 9, fontWeight: 700, color: c as string }}>{v}</span>
              </div>
            ))}
          </div>
        </div>

        {/* PP2 card — highlighted winner, teal border */}
        <div style={{ background: '#fff', borderRadius: 12, border: '2px solid #0F6E56', padding: '9px 11px', position: 'relative' }}>
          <div style={{ position: 'absolute', top: -9, right: 8, background: '#0F6E56', borderRadius: 10, padding: '2px 8px', fontSize: 7, fontWeight: 800, color: '#fff' }}>✓ Tiết kiệm hơn</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 7 }}>
            <span style={{ fontSize: 10, fontWeight: 800, color: '#0F6E56' }}>PP2 · Lợi nhuận thực</span>
            <span style={{ fontSize: 8, color: '#0F6E56' }}>NĐ 68 Điều 5</span>
          </div>
          <div style={{ background: '#E3F2FD', borderRadius: 8, padding: '8px 10px', display: 'flex', flexDirection: 'column', gap: 4 }}>
            {[
              ['Doanh thu', '1.8 Tỷ', '#1c1917'],
              ['Chi phí (Mua Hàng)', '−1.26 Tỷ', '#dc3545'],
              ['Giảm trừ gia cảnh', '−260M', '#c8700a'],
              ['Thu nhập tính thuế', '280M', '#0F6E56'],
              ['Thuế TNCN (5 bậc)', '27.4M', '#0F6E56'],
            ].map(([l, v, c]) => (
              <div key={l as string} style={{ display: 'flex', justifyContent: 'space-between', borderTop: l === 'Thuế TNCN (5 bậc)' ? '1px solid #bfdbfe' : 'none', paddingTop: l === 'Thuế TNCN (5 bậc)' ? 4 : 0 }}>
                <span style={{ fontSize: 9, color: '#57534e' }}>{l}</span>
                <span style={{ fontSize: 9, fontWeight: l === 'Thuế TNCN (5 bậc)' ? 800 : 600, color: c as string }}>{v}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Savings callout */}
        <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 10, padding: '8px 11px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 9, fontWeight: 800, color: '#198754' }}>💚 Tiết kiệm khi chọn PP2</div>
            <div style={{ fontSize: 8, color: '#57534e', marginTop: 2 }}>Ghi đủ chi phí qua Mua Hàng</div>
          </div>
          <div style={{ fontSize: 17, fontWeight: 800, color: '#198754' }}>53.6M</div>
        </div>

        {/* PIT bracket strip */}
        <div style={{ background: '#fff', borderRadius: 10, border: '1px solid #e8e2d9', padding: '8px 10px' }}>
          <div style={{ fontSize: 8, fontWeight: 700, color: '#9c8f7a', textTransform: 'uppercase', letterSpacing: 0.7, marginBottom: 6 }}>Biểu 5 bậc · Điều 22 Luật 109/2025</div>
          {[
            { rate: '5%',  range: '≤ 120 Tr/năm',    active: false },
            { rate: '10%', range: '120–360 Tr/năm',   active: true  },
            { rate: '20%', range: '360–720 Tr/năm',   active: false },
            { rate: '30%', range: '720–1,200 Tr/năm', active: false },
            { rate: '35%', range: '> 1,200 Tr/năm',   active: false },
          ].map(b => (
            <div key={b.rate} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '3px 6px', borderRadius: 6, background: b.active ? '#E1F5EE' : 'transparent', marginBottom: 2, opacity: b.active ? 1 : 0.5 }}>
              <span style={{ fontSize: 9, fontWeight: 800, color: b.active ? '#0F6E56' : '#9c8f7a', width: 28 }}>{b.rate}</span>
              <span style={{ fontSize: 8, color: '#57534e', flex: 1 }}>{b.range}</span>
              {b.active && <span style={{ fontSize: 8, fontWeight: 800, color: '#0F6E56' }}>← bậc này</span>}
            </div>
          ))}
        </div>

      </div>
    </Phone>
  )
}