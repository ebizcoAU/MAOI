// src/app/erp/ErpScreens.tsx
// ─────────────────────────────────────────────────────────────────────────────
// Group A — ERP page phone screen mockups, pixel-faithfully reconstructed
// from the real TalkPOS React Native source code.
//
// SOURCES (colors, layout, component structure):
//   TaxOverview   → components/tax/TaxOverviewScreen.tsx  (palette: #f5f5f5 bg, #007AFF, white cards)
//   BangKe        → components/tax/BangKeScreen.tsx       (palette C.* — #faf7f2, #c8700a, #198754)
//   TaxDecl       → components/tax/TaxDeclarationScreen.tsx (palette: #F5F5F3, #1F3864, #0F6E56)
//   Payroll       → components/payroll/EmployeesScreen.tsx (palette T.* from payrollTheme.ts)
//   CompanyActiv  → components/shared/CompanyModeActivation.tsx (#F1EFE8 hdr, #1F3864, #0F6E56)
// ─────────────────────────────────────────────────────────────────────────────
'use client'
import { useState } from 'react'

// ─── Shared phone shell ───────────────────────────────────────────────────────
// Real device values from erp/page.tsx Phone component — kept identical
function Phone({ children, label, accent = false }: {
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
        <div style={{ background: '#faf7f2', borderRadius: 30, overflow: 'hidden', minHeight: 430 }}>
          {/* status bar */}
          <div style={{ background: '#fff', padding: '7px 12px 5px', display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #e8e2d9' }}>
            <span style={{ fontSize: 9, fontWeight: 700, color: '#1c1917' }}>9:41</span>
            <span style={{ fontSize: 8, color: '#a8a29e' }}>●●●● WiFi 🔋</span>
          </div>
          {children}
        </div>
      </div>
      <div style={{ textAlign: 'center', marginTop: 10, fontSize: 10, fontWeight: 600, color: accent ? '#F5A623' : '#6b7280' }}>{label}</div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// TAX SCREEN TABS — TaxOverview + BangKe + Declaration
// ─────────────────────────────────────────────────────────────────────────────
export function TaxScreen() {
  return (
    <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', justifyContent: 'center', alignItems: 'flex-start' }}>

      {/* ── Screen 1: TaxOverviewScreen.tsx ── */}
      {/* bg #f5f5f5, cards white with shadow, #007AFF accents */}
      <Phone label="TaxOverviewScreen.tsx · Thuế & Pháp lý">
        {/* header */}
        <div style={{ background: '#fff', borderBottom: '1px solid #e8e2d9', padding: '7px 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, color: '#1c1917' }}>Tổng quan Thuế</div>
            <div style={{ fontSize: 7, color: '#a8a29e', marginTop: 1 }}>NĐ 68/2026 · Luật 109/2025</div>
          </div>
          <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 6, padding: '2px 7px', fontSize: 7, fontWeight: 700, color: '#1d4ed8' }}>Q1/2026</div>
        </div>

        {/* bg: #f5f5f5 from styles.container */}
        <div style={{ background: '#f5f5f5', padding: 8, display: 'flex', flexDirection: 'column', gap: 7 }}>

          {/* yearSelector — white card, padding 12, borderRadius 12, elevation 2 */}
          <div style={{ background: '#fff', borderRadius: 12, padding: '8px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}>
            <span style={{ fontSize: 14, color: '#aaa' }}>‹</span>
            <span style={{ fontSize: 14, fontWeight: 700, color: '#333' }}>2026</span>
            <span style={{ fontSize: 14, color: '#aaa' }}>›</span>
          </div>

          {/* monthNavigation — currentMonthCard: white, borderRadius 12, padding 20 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ background: '#fff', borderRadius: 10, padding: 8, boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
              <span style={{ fontSize: 13, color: '#666' }}>‹</span>
            </div>
            <div style={{ flex: 1, background: '#fff', borderRadius: 12, padding: '12px 10px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}>
              <div style={{ textAlign: 'center', marginBottom: 8 }}>
                <div style={{ fontSize: 16, fontWeight: 700, color: '#333' }}>Tháng 3</div>
                <div style={{ fontSize: 9, color: '#666', marginTop: 2 }}>Doanh thu & Lợi nhuận</div>
              </div>
              {/* currentMonthStats — flex row with divider */}
              <div style={{ display: 'flex' }}>
                <div style={{ flex: 1, textAlign: 'center' }}>
                  <div style={{ fontSize: 8, color: '#666', marginBottom: 2 }}>Doanh thu</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#007AFF' }}>285.4M</div>
                </div>
                <div style={{ width: 1, background: '#e0e0e0', margin: '0 8px' }} />
                <div style={{ flex: 1, textAlign: 'center' }}>
                  <div style={{ fontSize: 8, color: '#666', marginBottom: 2 }}>Lợi nhuận</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#34C759' }}>143.3M</div>
                </div>
              </div>
            </div>
            <div style={{ background: '#fff', borderRadius: 10, padding: 8, boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
              <span style={{ fontSize: 13, color: '#666' }}>›</span>
            </div>
          </div>

          {/* taxMethodCard — white card, taxMethodTitle #333, presumptiveDetails #FFF3E0 / actualTaxDetails #E3F2FD */}
          <div style={{ background: '#fff', borderRadius: 12, padding: '10px 12px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 6 }}>
              <span style={{ fontSize: 13 }}>📊</span>
              <span style={{ fontSize: 8, fontWeight: 700, color: '#666', letterSpacing: 0.5, textTransform: 'uppercase' }}>Phương án thuế hiện tại</span>
            </div>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#333', marginBottom: 8 }}>Tính theo lợi nhuận thực tế</div>
            {/* actualTaxDetails: bg #E3F2FD */}
            <div style={{ background: '#E3F2FD', borderRadius: 8, padding: '8px 10px', display: 'flex', flexDirection: 'column', gap: 4 }}>
              {[
                ['💰', 'Thuế năm (thực tế)', '47.4M', '#007AFF'],
                ['📈', 'Thuế năm (dự báo)',  '52.1M', '#007AFF'],
                ['⚡', 'Tỷ lệ hiệu dụng',   '9.3%',  '#007AFF'],
                ['👥', 'Giảm trừ gia cảnh', '260M',  '#007AFF'],
              ].map(([icon, label, val]) => (
                <div key={label as string} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 9, color: '#333' }}>{icon} {label}</span>
                  <span style={{ fontSize: 9, fontWeight: 600, color: '#007AFF' }}>{val}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 7, display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 3 }}>
              <span style={{ fontSize: 9, color: '#007AFF', fontWeight: 600 }}>Đổi phương án thuế</span>
              <span style={{ fontSize: 9, color: '#007AFF' }}>›</span>
            </div>
          </div>

          {/* deadlines strip */}
          <div style={{ background: '#fff', borderRadius: 12, padding: '8px 10px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}>
            <div style={{ fontSize: 9, fontWeight: 800, color: '#333', marginBottom: 6 }}>📅 Hạn nộp thuế sắp tới</div>
            {[
              { label: '01/GTGT Q1', date: '30/04/2026', days: 15, color: '#c8700a' },
              { label: 'TNCN T3',    date: '20/04/2026', days: 35, color: '#198754' },
              { label: 'BHXH T3',    date: '31/03/2026', days: 5,  color: '#dc3545' },
            ].map(d => (
              <div key={d.label} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 0', borderTop: '1px solid #f5f5f4' }}>
                <div style={{ width: 3, height: 20, borderRadius: 2, background: d.color, flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 8, fontWeight: 700, color: '#333' }}>{d.label}</div>
                  <div style={{ fontSize: 7, color: '#888' }}>{d.date}</div>
                </div>
                <div style={{ background: d.color, borderRadius: 4, padding: '2px 5px' }}>
                  <span style={{ fontSize: 7, fontWeight: 800, color: '#fff' }}>{d.days}d</span>
                </div>
              </div>
            ))}
          </div>

          {/* CTA button */}
          <div style={{ background: '#007AFF', borderRadius: 10, padding: '9px', textAlign: 'center' }}>
            <span style={{ fontSize: 10, fontWeight: 800, color: '#fff' }}>📤 Kê khai & Nộp thuế</span>
          </div>
        </div>
      </Phone>

      {/* ── Screen 2: BangKeScreen.tsx ── */}
      {/* Palette C.*: bg #faf7f2, border #e8ddd0, amber #c8700a, green #198754 */}
      <Phone label="BangKeScreen.tsx · 01-2/BK-HĐKD" accent>
        {/* hdr — bg #faf7f2, border #e8ddd0 */}
        <div style={{ background: '#faf7f2', borderBottom: '1px solid #e8ddd0', padding: '7px 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <span style={{ fontSize: 9, fontWeight: 600, color: '#c8700a' }}>‹ Thuế</span>
          </div>
          <span style={{ fontSize: 10, fontWeight: 700, color: '#1c1410' }}>Bảng kê 01-2/BK-HĐKD</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, background: '#f5efe4', border: '1px solid #e8ddd0', borderRadius: 7, padding: '3px 7px' }}>
            <span style={{ fontSize: 8, fontWeight: 600, color: '#5a4f3e' }}>📤 XML</span>
          </div>
        </div>

        <div style={{ background: '#faf7f2', padding: '8px', display: 'flex', flexDirection: 'column', gap: 7 }}>

          {/* segWrap — bg C.warm #f5efe4, padding 3, borderRadius 10 */}
          <div style={{ display: 'flex', background: '#f5efe4', borderRadius: 10, padding: 3, border: '1px solid #e8ddd0', gap: 2 }}>
            {['Tháng', 'Quý', 'Năm'].map((t, i) => (
              <div key={t} style={{ flex: 1, textAlign: 'center', padding: '5px 0', borderRadius: 7, background: i === 1 ? '#fff' : 'transparent', boxShadow: i === 1 ? '0 1px 3px rgba(0,0,0,0.08)' : 'none' }}>
                <span style={{ fontSize: 9, fontWeight: 600, color: i === 1 ? '#1c1410' : '#9c8f7a' }}>{t}</span>
              </div>
            ))}
          </div>

          {/* notice — eInvoice connected */}
          <div style={{ background: '#d1e7dd', border: '1px solid #a3cfbb', borderRadius: 10, padding: '7px 9px', display: 'flex', gap: 6, alignItems: 'flex-start' }}>
            <span style={{ fontSize: 11, flexShrink: 0 }}>✅</span>
            <div>
              <div style={{ fontSize: 9, fontWeight: 700, color: '#0a3622', marginBottom: 2 }}>Hóa đơn điện tử đã kết nối</div>
              <div style={{ fontSize: 8, color: '#198754', lineHeight: 1.4 }}>Bảng kê tự động từ dữ liệu HĐGTGT</div>
            </div>
          </div>

          {/* formCard — BK summary card */}
          <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e8ddd0', overflow: 'hidden' }}>
            {/* formHdr */}
            <div style={{ background: '#f5efe4', borderBottom: '1px solid #e8ddd0', padding: '8px 10px', display: 'flex', alignItems: 'center', gap: 7 }}>
              <div style={{ width: 28, height: 28, borderRadius: 7, background: '#fff4ec', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13 }}>📋</div>
              <div>
                <div style={{ fontSize: 10, fontWeight: 700, color: '#1c1410' }}>Quý 1/2026</div>
                <div style={{ fontSize: 8, color: '#9c8f7a', marginTop: 1 }}>856.2M doanh thu · 3 tháng</div>
              </div>
            </div>
            {/* bkRow items */}
            {[
              ['Doanh thu bán hàng (GTGT)', '856.2M', '#1c1410'],
              ['Thuế GTGT đầu ra (3%)',      '25.7M',  '#c8700a'],
              ['Chi phí được trừ',           '−497.6M','#198754'],
              ['Thu nhập tính thuế (PP2)',    '358.6M', '#0d6efd'],
            ].map(([label, val, color]) => (
              <div key={label as string} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '5px 10px', borderTop: '0.5px solid #ede8e0' }}>
                <span style={{ fontSize: 9, color: '#5a4f3e' }}>{label}</span>
                <span style={{ fontSize: 9, fontWeight: 600, color: color as string }}>{val}</span>
              </div>
            ))}
            {/* totalRow */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 10px', borderTop: '1px solid #e8ddd0', background: '#fff3cd' }}>
              <span style={{ fontSize: 10, fontWeight: 700, color: '#664d03' }}>Thuế TNCN phải nộp</span>
              <span style={{ fontSize: 14, fontWeight: 800, color: '#c8700a', letterSpacing: -0.3 }}>47.4M</span>
            </div>
          </div>

          {/* Month drill list */}
          <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e8ddd0', overflow: 'hidden' }}>
            <div style={{ padding: '6px 10px', borderBottom: '0.5px solid #ede8e0', display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 8, fontWeight: 700, color: '#9c8f7a', textTransform: 'uppercase', letterSpacing: 0.7 }}>Chi tiết theo tháng</span>
            </div>
            {[
              { m: '01', q: 'T1', rev: '278.4M', tax: '14.2M', exempt: false },
              { m: '02', q: 'T2', rev: '291.6M', tax: '15.8M', exempt: false },
              { m: '03', q: 'T3', rev: '286.2M', tax: '17.4M', exempt: false },
            ].map(row => (
              <div key={row.m} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '7px 10px', borderTop: '0.5px solid #ede8e0' }}>
                {/* mBox */}
                <div style={{ width: 36, height: 36, borderRadius: 9, background: '#fff3cd', border: '1px solid #ffda6a', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <span style={{ fontSize: 11, fontWeight: 800, color: '#c8700a', lineHeight: 1.2 }}>{row.q}</span>
                  <span style={{ fontSize: 8, fontWeight: 600, color: '#9c8f7a', lineHeight: 1.1 }}>2026</span>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 9, fontWeight: 600, color: '#1c1410' }}>Tháng {row.m}/2026</div>
                  <div style={{ fontSize: 8, color: '#9c8f7a', marginTop: 1 }}>Xem chi tiết →</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 9, fontWeight: 700, color: '#198754' }}>{row.rev}</div>
                  <div style={{ fontSize: 8, color: '#c8700a', marginTop: 1 }}>Thuế: {row.tax}</div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </Phone>

      {/* ── Screen 3: TaxDeclarationScreen.tsx Sprint 3 ── */}
      {/* bg #F5F5F3, header #1F3864, green #0F6E56, border #D3D1C7 */}
      <Phone label="TaxDeclarationScreen.tsx · OTP eSign Sprint 3">
        {/* hdr — bg #fff, borderBottom #D3D1C7 */}
        <div style={{ background: '#fff', borderBottom: '0.5px solid #D3D1C7', padding: '8px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 9, color: '#007AFF' }}>‹ Thuế</span>
          <span style={{ fontSize: 11, fontWeight: 700, color: '#1F3864' }}>Kê khai & Nộp thuế</span>
          <div style={{ width: 20 }} />
        </div>

        <div style={{ background: '#F5F5F3', padding: '8px', display: 'flex', flexDirection: 'column', gap: 7 }}>

          {/* coBadge — #E1F5EE bg, #085041 text */}
          <div style={{ background: '#E1F5EE', borderRadius: 8, padding: '6px 10px', display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontSize: 11 }}>🏢</span>
            <span style={{ fontSize: 9, color: '#085041', fontWeight: 500 }}>Chế độ Công ty · TT133/TT200</span>
          </div>

          {/* secLbl */}
          <div style={{ fontSize: 8, fontWeight: 700, color: '#888780', textTransform: 'uppercase', letterSpacing: 0.5 }}>Chọn kỳ kê khai</div>

          {/* qChip list — selected: #0F6E56 bg */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            {[
              { label: 'Quý 1/2026', sub: '01/01 – 31/03/2026', selected: true },
              { label: 'Tháng 3/2026', sub: '01/03 – 31/03/2026', selected: false },
            ].map(q => (
              <div key={q.label} style={{ padding: '8px 12px', borderRadius: 10, border: `0.8px solid ${q.selected ? '#0F6E56' : '#D3D1C7'}`, background: q.selected ? '#0F6E56' : '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: 10, fontWeight: 600, color: q.selected ? '#fff' : '#444441' }}>{q.label}</div>
                  <div style={{ fontSize: 8, color: q.selected ? 'rgba(255,255,255,0.7)' : '#888780', marginTop: 2 }}>{q.sub}</div>
                </div>
                {q.selected && <span style={{ fontSize: 10, color: '#fff' }}>✓</span>}
              </div>
            ))}
          </div>

          {/* vatCard — VAT position */}
          <div style={{ background: '#fff', borderRadius: 12, border: '0.5px solid #D3D1C7', padding: '10px 12px' }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#1F3864', marginBottom: 10 }}>Tờ khai 01/GTGT · Q1/2026</div>
            {/* vatRow */}
            <div style={{ display: 'flex', marginBottom: 10 }}>
              <div style={{ flex: 1, textAlign: 'center' }}>
                <div style={{ fontSize: 8, color: '#888780', marginBottom: 3 }}>VAT đầu ra</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#dc3545' }}>25.7M</div>
                <div style={{ fontSize: 7, color: '#888780', marginTop: 1 }}>Bán hàng</div>
              </div>
              <div style={{ width: 0.5, background: '#D3D1C7', margin: '0 8px' }} />
              <div style={{ flex: 1, textAlign: 'center' }}>
                <div style={{ fontSize: 8, color: '#888780', marginBottom: 3 }}>VAT đầu vào</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#198754' }}>18.2M</div>
                <div style={{ fontSize: 7, color: '#888780', marginTop: 1 }}>Mua hàng</div>
              </div>
              <div style={{ width: 0.5, background: '#D3D1C7', margin: '0 8px' }} />
              <div style={{ flex: 1, textAlign: 'center' }}>
                <div style={{ fontSize: 8, color: '#888780', marginBottom: 3 }}>Phải nộp</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#c8700a' }}>7.5M</div>
                <div style={{ fontSize: 7, color: '#888780', marginTop: 1 }}>01/GTGT</div>
              </div>
            </div>
            {/* revRow */}
            <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '0.5px solid #F1EFE8', paddingTop: 7 }}>
              <span style={{ fontSize: 8, color: '#888780' }}>Doanh thu chịu thuế</span>
              <span style={{ fontSize: 8, fontWeight: 600, color: '#444441' }}>856.2M</span>
            </div>
          </div>

          {/* OTP eSign button — declBtn: #1F3864 */}
          <div style={{ background: '#1F3864', borderRadius: 12, padding: '11px', textAlign: 'center' }}>
            <span style={{ fontSize: 10, fontWeight: 700, color: '#fff' }}>🔏 Ký OTP & Nộp GDT</span>
          </div>

          {/* lockNote */}
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 5, paddingLeft: 2 }}>
            <span style={{ fontSize: 9, flexShrink: 0 }}>🔒</span>
            <span style={{ fontSize: 8, color: '#888780', lineHeight: 1.5 }}>Sau khi nộp, kỳ kê khai sẽ bị khoá. OTP Cloud CA hợp lệ thay USB token.</span>
          </div>

        </div>
      </Phone>

    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// PAYROLL SCREEN — EmployeesScreen.tsx + EmployeeDetailScreen.tsx
// Palette T.* from payrollTheme.ts:
//   cream #faf7f2, card #fff, border #e8e2d9, amber #d97706,
//   green #15803d, red #dc2626, text #1c1917, text2 #57534e, text3 #a8a29e
// ─────────────────────────────────────────────────────────────────────────────
export function PayrollScreen() {
  return (
    <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', justifyContent: 'center', alignItems: 'flex-start' }}>

      {/* ── Screen 1: EmployeesScreen.tsx ── */}
      <Phone label="EmployeesScreen.tsx · Nhân viên">
        {/* header — bg #fff, borderBottom T.border */}
        <div style={{ background: '#fff', borderBottom: '1px solid #e8e2d9', padding: '7px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#1c1917', letterSpacing: -0.3 }}>Nhân viên</div>
            <div style={{ fontSize: 8, color: '#a8a29e', marginTop: 1 }}>4 đang làm việc</div>
          </div>
          {/* addBtn — bg T.amber #d97706 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, background: '#d97706', borderRadius: 9, padding: '5px 10px' }}>
            <span style={{ fontSize: 12, color: '#fff' }}>+</span>
            <span style={{ fontSize: 10, fontWeight: 700, color: '#fff' }}>Thêm</span>
          </div>
        </div>

        {/* searchBar — bg #fff, border T.border, borderRadius 10 */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, background: '#fff', margin: '7px 12px', padding: '7px 10px', borderRadius: 10, border: '1px solid #e8e2d9' }}>
          <span style={{ fontSize: 11, color: '#a8a29e' }}>🔍</span>
          <span style={{ fontSize: 10, color: '#a8a29e' }}>Tên, chức vụ, điện thoại...</span>
        </div>

        <div style={{ padding: '0 12px' }}>
          {/* statsRow — bg #fff, borderRadius 12, border T.border, overflow hidden */}
          <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e8e2d9', overflow: 'hidden', display: 'flex', marginBottom: 12 }}>
            {[
              { num: '4', lbl: 'Tổng số', color: '#1c1917' },
              { num: '4', lbl: 'Đang làm', color: '#15803d' },
              { num: '0', lbl: 'Đã nghỉ', color: '#a8a29e' },
              { num: '75tr', lbl: 'Lương/tháng', color: '#d97706' },
            ].map((item, i) => (
              <div key={item.lbl} style={{ flex: 1, textAlign: 'center', padding: '9px 4px', borderRight: i < 3 ? '1px solid #f0ebe3' : 'none' }}>
                <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: -0.3, color: item.color }}>{item.num}</div>
                <div style={{ fontSize: 7, fontWeight: 600, color: '#a8a29e', textTransform: 'uppercase', letterSpacing: 0.5, marginTop: 2 }}>{item.lbl}</div>
              </div>
            ))}
          </div>

          {/* sectionHdr */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 7 }}>
            <div style={{ width: 6, height: 6, borderRadius: 3, background: '#15803d' }} />
            <span style={{ fontSize: 8, fontWeight: 700, color: '#a8a29e', letterSpacing: 1.5, textTransform: 'uppercase' }}>Đang làm việc · 4</span>
          </div>

          {/* cardGroup — bg #fff, borderRadius 14, border T.border */}
          <div style={{ background: '#fff', borderRadius: 14, border: '1px solid #e8e2d9', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
            {[
              { name: 'Nguyễn Thị Lan', pos: 'Phục vụ', sal: '18tr', role: 'NV', active: true },
              { name: 'Trần Văn Hùng',  pos: 'Bếp chính', sal: '22tr', role: 'BẾP', active: true },
              { name: 'Lê Thị Mai',     pos: 'Thu ngân',  sal: '15tr', role: 'TN', active: true },
              { name: 'Phạm Văn Nam',   pos: 'Phục vụ',   sal: '15tr', role: 'NV', active: true },
            ].map((emp, i) => (
              <div key={emp.name} style={{ display: 'flex', alignItems: 'center', padding: '9px 12px', gap: 9, borderTop: i > 0 ? '1px solid #f0ebe3' : 'none', position: 'relative' }}>
                {/* cardAccent — left border strip #d97706 */}
                <div style={{ position: 'absolute', left: 0, top: 8, bottom: 8, width: 3, borderRadius: 2, background: '#d97706' }} />
                {/* avatar */}
                <div style={{ width: 32, height: 32, borderRadius: 16, background: '#fffbeb', border: '1.5px solid #fde68a', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <span style={{ fontSize: 11, fontWeight: 800, color: '#d97706' }}>{emp.name.split(' ').pop()![0]}</span>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: '#1c1917', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{emp.name}</div>
                  <div style={{ fontSize: 8, color: '#57534e', marginTop: 2 }}>{emp.pos} · {emp.sal}/tháng</div>
                </div>
                {/* role pill */}
                <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 5, padding: '2px 5px' }}>
                  <span style={{ fontSize: 7, fontWeight: 700, color: '#15803d' }}>{emp.role}</span>
                </div>
                <span style={{ fontSize: 11, color: '#a8a29e' }}>›</span>
              </div>
            ))}
          </div>
        </div>
      </Phone>

      {/* ── Screen 2: EmployeeDetailScreen (payroll breakdown) ── */}
      <Phone label="EmployeeDetailScreen.tsx · Chi tiết lương" accent>
        <div style={{ background: '#fff', borderBottom: '1px solid #e8e2d9', padding: '7px 12px', display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 11, color: '#d97706' }}>‹</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#1c1917' }}>Trần Văn Hùng</div>
            <div style={{ fontSize: 8, color: '#a8a29e', marginTop: 1 }}>Bếp chính · Tháng 3/2026</div>
          </div>
          <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 7, padding: '3px 8px', fontSize: 8, fontWeight: 700, color: '#15803d' }}>Đang làm</div>
        </div>

        <div style={{ background: '#faf7f2', padding: 10, display: 'flex', flexDirection: 'column', gap: 8 }}>

          {/* Gross hero card */}
          <div style={{ background: '#1c1917', borderRadius: 14, padding: '12px 14px', textAlign: 'center' }}>
            <div style={{ fontSize: 8, color: 'rgba(255,255,255,0.5)', marginBottom: 4, textTransform: 'uppercase', letterSpacing: 0.7 }}>Lương thực nhận</div>
            <div style={{ fontSize: 28, fontWeight: 900, color: '#f1f5f9', letterSpacing: -1 }}>19.4tr</div>
            <div style={{ fontSize: 8, color: '#94a3b8', marginTop: 4 }}>Lương gộp 22tr · 28/26 ngày</div>
          </div>

          {/* Payroll breakdown card */}
          <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e8e2d9', overflow: 'hidden' }}>
            <div style={{ padding: '7px 10px', borderBottom: '1px solid #f0ebe3', display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 9, fontWeight: 700, color: '#1c1917' }}>Tính lương tháng 3</span>
              <span style={{ fontSize: 8, color: '#d97706', fontWeight: 600 }}>28/26 ngày</span>
            </div>
            {[
              { label: 'Lương cơ bản',        val: '22.0tr',  color: '#1c1917', border: true },
              { label: 'BHXH NLĐ (8%)',        val: '−1.76tr', color: '#dc2626', border: false },
              { label: 'BHYT NLĐ (1.5%)',      val: '−330K',   color: '#dc2626', border: false },
              { label: 'BHTN NLĐ (1%)',         val: '−220K',   color: '#dc2626', border: true },
              { label: 'Thu nhập tính thuế',   val: '19.69tr', color: '#1c1917', border: false },
              { label: 'Giảm trừ bản thân',    val: '−15.5tr', color: '#15803d', border: false },
              { label: 'Thuế TNCN',            val: '0đ',      color: '#a8a29e', border: true },
              { label: '✅ Thực nhận',          val: '19.4tr',  color: '#15803d', border: false },
            ].map(row => (
              <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 10px', borderTop: row.border ? '1px solid #f0ebe3' : '0.5px solid #fafaf9' }}>
                <span style={{ fontSize: 9, color: '#57534e' }}>{row.label}</span>
                <span style={{ fontSize: 9, fontWeight: 700, color: row.color }}>{row.val}</span>
              </div>
            ))}
          </div>

          {/* Employer cost card */}
          <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e8e2d9', overflow: 'hidden' }}>
            <div style={{ padding: '7px 10px', background: '#fef2f2', borderBottom: '1px solid #fecaca' }}>
              <span style={{ fontSize: 9, fontWeight: 700, color: '#dc2626' }}>Chi phí tuyển dụng (DN)</span>
            </div>
            {[
              { label: 'BHXH công ty (17.5%)', val: '3.85tr', color: '#dc2626' },
              { label: 'BHYT công ty (3%)',     val: '660K',   color: '#dc2626' },
              { label: 'Kinh phí CĐ (2%)',      val: '440K',   color: '#dc2626' },
              { label: 'Tổng chi phí',          val: '26.95tr', color: '#1c1917' },
            ].map(row => (
              <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 10px', borderTop: '0.5px solid #fafaf9' }}>
                <span style={{ fontSize: 9, color: '#57534e' }}>{row.label}</span>
                <span style={{ fontSize: 9, fontWeight: 700, color: row.color }}>{row.val}</span>
              </div>
            ))}
          </div>

          {/* action buttons */}
          <div style={{ display: 'flex', gap: 6 }}>
            <div style={{ flex: 1, background: '#f5f0e8', border: '1px solid #e8e2d9', borderRadius: 9, padding: '7px', textAlign: 'center', fontSize: 9, fontWeight: 700, color: '#57534e' }}>📄 Phiếu lương</div>
            <div style={{ flex: 1, background: '#d97706', borderRadius: 9, padding: '7px', textAlign: 'center', fontSize: 9, fontWeight: 700, color: '#fff' }}>💳 Chuyển lương</div>
          </div>
        </div>
      </Phone>

    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// COMPANY ACTIVATION HERO — CompanyModeActivation.tsx + profile.tsx
// bg #F1EFE8 header, form #fff, #1F3864 navy, #0F6E56 green, border #D3D1C7
// ─────────────────────────────────────────────────────────────────────────────
export function CompanyActivationPhone() {
  return (
    <div style={{ width: 272, fontFamily: '-apple-system,BlinkMacSystemFont,sans-serif' }}>
      <div style={{ background: '#1a1a1a', borderRadius: 40, padding: '10px 6px', boxShadow: '0 40px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.08)' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 6 }}>
          <div style={{ width: 80, height: 6, background: '#333', borderRadius: 3 }} />
        </div>
        <div style={{ background: '#FAFAF9', borderRadius: 32, overflow: 'hidden', height: 560 }}>
          {/* status */}
          <div style={{ background: '#fff', padding: '8px 14px 5px', display: 'flex', justifyContent: 'space-between', borderBottom: '0.5px solid #D3D1C7' }}>
            <span style={{ fontSize: 10, fontWeight: 700 }}>9:41</span>
            <span style={{ fontSize: 9, color: '#888780' }}>●●●● WiFi 🔋</span>
          </div>

          {/* profile header */}
          <div style={{ background: '#fff', borderBottom: '0.5px solid #D3D1C7', padding: '7px 14px 9px', display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 13, color: '#888780' }}>←</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#1F3864' }}>Hồ sơ doanh nghiệp</div>
              <div style={{ fontSize: 9, color: '#888780', marginTop: 1 }}>Quán Phở Vĩnh Phát</div>
            </div>
          </div>

          <div style={{ padding: '10px 12px 0', display: 'flex', flexDirection: 'column', gap: 8 }}>

            {/* HKD info card */}
            <div style={{ background: '#fff', borderRadius: 10, border: '0.5px solid #D3D1C7', padding: '10px 12px' }}>
              <div style={{ fontSize: 8, fontWeight: 700, color: '#888780', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 7 }}>Thông tin HKD</div>
              {[
                ['Doanh thu ước tính', '3.2 tỷ/năm', '#c8700a'],
                ['Phương pháp thuế',   'PP2 · Lợi nhuận', '#0F6E56'],
                ['MST Cá nhân',       '079•••••••01', '#1c1917'],
              ].map(([label, val, color]) => (
                <div key={label as string} style={{ display: 'flex', justifyContent: 'space-between', padding: '3.5px 0', borderBottom: '0.5px solid #F1EFE8' }}>
                  <span style={{ fontSize: 9, color: '#888780' }}>{label}</span>
                  <span style={{ fontSize: 9, fontWeight: 700, color: color as string }}>{val}</span>
                </div>
              ))}
            </div>

            {/* CompanyModeActivation — container: borderRadius 12, border #D3D1C7 */}
            <div style={{ borderRadius: 12, border: '1px solid #D3D1C7', overflow: 'hidden' }}>
              {/* header — bg #F1EFE8 */}
              <div style={{ padding: '10px 12px', background: '#F1EFE8', borderBottom: '0.5px solid #D3D1C7', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  {/* iconBadge — bg #E1F5EE */}
                  <div style={{ width: 30, height: 30, borderRadius: 8, background: '#E1F5EE', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13 }}>🏢</div>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: '#1F3864' }}>Đăng ký công ty</div>
                    <div style={{ fontSize: 9, color: '#888780', marginTop: 1 }}>DT &gt; 3 tỷ — chuyển đổi ngay</div>
                  </div>
                </div>
                <span style={{ fontSize: 11, color: '#888780' }}>▲</span>
              </div>

              {/* form — bg #fff, padding 14 */}
              <div style={{ padding: '10px 12px', background: '#fff', display: 'flex', flexDirection: 'column', gap: 8 }}>

                {/* warningBanner — bg #FCEBEB */}
                <div style={{ background: '#FCEBEB', borderRadius: 8, padding: '7px 9px', display: 'flex', gap: 6, alignItems: 'flex-start' }}>
                  <span style={{ fontSize: 10, flexShrink: 0, marginTop: 1 }}>🔒</span>
                  <span style={{ fontSize: 8, color: '#791F1F', lineHeight: 1.5, flex: 1 }}>Sau khi kích hoạt, không thể hoàn tác.</span>
                </div>

                {/* fields — input: bg #FAFAF9, border #D3D1C7, fontSize 14 */}
                {[
                  { label: 'Tên công ty (pháp lý)', value: 'Công ty TNHH TM Vĩnh Phát', valid: true },
                  { label: 'Mã số thuế (MST)',       value: '0312456789', valid: true },
                ].map(f => (
                  <div key={f.label}>
                    <div style={{ fontSize: 8, color: '#888780', marginBottom: 3, fontWeight: 500 }}>{f.label} <span style={{ color: '#A32D2D' }}>*</span></div>
                    <div style={{ background: '#FAFAF9', border: `0.5px solid ${f.valid ? '#0F6E56' : '#D3D1C7'}`, borderRadius: 8, padding: '6px 9px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: 9, fontWeight: 500, color: '#444441' }}>{f.value}</span>
                      {f.valid && <span style={{ fontSize: 9, color: '#0F6E56', fontWeight: 700 }}>✓</span>}
                    </div>
                  </div>
                ))}

                {/* representative row */}
                <div style={{ display: 'flex', gap: 7 }}>
                  <div style={{ flex: 2 }}>
                    <div style={{ fontSize: 8, color: '#888780', marginBottom: 3 }}>Người đại diện</div>
                    <div style={{ background: '#FAFAF9', border: '0.5px solid #D3D1C7', borderRadius: 8, padding: '6px 9px', fontSize: 9, color: '#444441' }}>Nguyễn Văn An</div>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 8, color: '#888780', marginBottom: 3 }}>Chức vụ</div>
                    <div style={{ background: '#FAFAF9', border: '0.5px solid #D3D1C7', borderRadius: 8, padding: '6px 9px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: 9, color: '#444441' }}>GĐ</span>
                      <span style={{ fontSize: 9, color: '#888780' }}>▾</span>
                    </div>
                  </div>
                </div>

                {/* activate button — bg #0F6E56 */}
                <div style={{ background: '#0F6E56', borderRadius: 10, padding: '10px 0', textAlign: 'center', cursor: 'pointer' }}>
                  <span style={{ fontSize: 11, fontWeight: 800, color: '#fff', letterSpacing: 0.3 }}>🏢 Kích hoạt Chế độ Công ty</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}