'use client'
import { useState } from 'react'
import PageShell from '@/components/PageShell'
import Link from 'next/link'
import {
  TaxScreen      as TaxScreenReal,
  PayrollScreen  as PayrollScreenReal,
  CompanyActivationPhone as CompanyActivationPhoneReal,
} from './ErpScreens'

// ─────────────────────────────────────────────────────────────────────────────
// /erp page — MAOI ERP (Doanh Nghiệp)
// Same pattern as /blog — everything inline, uses PageShell
// ─────────────────────────────────────────────────────────────────────────────

export default function ErpPage() {
  return (
    <PageShell>

      {/* ── 1. HERO ── */}
      <section className="relative overflow-hidden bg-[#0D0D0D] text-white pt-16 pb-0">
        <div className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: 'linear-gradient(rgba(245,166,35,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(245,166,35,0.04) 1px,transparent 1px)', backgroundSize: '64px 64px' }} />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(ellipse, rgba(245,166,35,0.07) 0%, transparent 70%)' }} />
        <div className="relative z-10 max-w-[1100px] mx-auto px-page">
          <div className="flex flex-wrap items-center gap-2 mb-6 pt-4">
            <Link href="/" className="text-[0.72rem] font-mono text-[#555] hover:text-[#F5A623] transition-colors">MAOI</Link>
            <span className="text-[#444]">/</span>
            <span className="text-[0.72rem] font-mono text-[#F5A623]">ERP — Doanh Nghiệp</span>
          </div>

          <div className="grid md:grid-cols-2 gap-16 items-end pb-16">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-6">
                <span className="inline-flex items-center gap-1.5 text-[0.68rem] font-black tracking-[0.12em] uppercase text-[#F5A623] border border-[rgba(245,166,35,0.3)] bg-[rgba(245,166,35,0.07)] px-3 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F5A623] animate-pulse-dot" /> MAOI ERP
                </span>
                <span className="inline-flex items-center gap-1.5 text-[0.68rem] font-black tracking-[0.12em] uppercase text-[#E8381A] border border-[rgba(232,56,26,0.3)] bg-[rgba(232,56,26,0.07)] px-3 py-1 rounded-full">
                  NQ 198/2025 · TT133/TT200
                </span>
              </div>
              <h1 className="font-display font-normal text-[clamp(2.4rem,5vw,4rem)] leading-[1.05] tracking-tight mb-5 text-white">
                HKD trở thành <span className="italic text-[#F5A623]">Công ty</span>
                <span className="block font-sans font-black mt-1">một công tắc.</span>
              </h1>
              <p className="text-[1rem] text-[#888] leading-relaxed mb-6 max-w-lg font-light">
                MAOI ERP là lớp doanh nghiệp đầy đủ — kế toán <strong className="text-white">TT133/TT200</strong>,
                hóa đơn GTGT, chữ ký số, nhân sự BHXH — bật sẵn trong ứng dụng.
                Không cần phần mềm mới. Không mất dữ liệu lịch sử.
              </p>
              <div className="bg-[#1a1200] border-l-2 border-[#F5A623] border border-[rgba(245,166,35,0.2)] rounded-xl p-4 mb-8 max-w-lg space-y-2">
                <p className="text-[0.82rem] text-[#bbb] leading-relaxed">
                  <span className="text-[#F5A623] font-bold">Chữ ký số:</span> HKD không bắt buộc USB token để kê khai thuế —
                  eTax Mobile + VNeID là đủ. Chữ ký số chỉ cần khi phát HĐGTGT,
                  và MAOI dùng <strong className="text-white">OTP Cloud CA</strong> (hợp lệ thay USB token, xác nhận 30 giây).
                </p>
                <p className="text-[0.82rem] text-[#bbb] leading-relaxed">
                  <span className="text-[#F5A623] font-bold">Thuế TNCN (NĐ 68/2026):</span>{' '}
                  HKD 500 Tr–3 Tỷ được chọn{' '}
                  <strong className="text-white">PP1</strong> (khoán % doanh thu) hoặc{' '}
                  <strong className="text-white">PP2</strong> (lợi nhuận × biểu 5 bậc — cần chứng minh chi phí).
                  MAOI <strong className="text-white">tự động tính cả hai</strong> và đề xuất phương án có lợi hơn.
                  Trên 3 Tỷ: bắt buộc PP2.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="#erp-pricing"
                  className="inline-flex items-center gap-2 bg-[#F5A623] text-black font-bold px-6 py-3 rounded-full text-[0.9rem] hover:opacity-90 transition-opacity shadow-[0_0_30px_rgba(245,166,35,0.25)]">
                  Xem bảng giá ERP →
                </Link>
                <Link href="#erp-switch"
                  className="inline-flex items-center gap-2 bg-white/[0.06] text-white font-semibold px-6 py-3 rounded-full border border-white/[0.12] hover:border-[#F5A623] hover:text-[#F5A623] transition-all text-[0.9rem]">
                  ▶ Xem luồng chuyển đổi
                </Link>
              </div>
            </div>
            {/* Hero mockup */}
            <div className="flex justify-center md:justify-end">
              <CompanyActivationPhone />
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. WHY COMPANY ── */}
      <section className="py-section-half px-page bg-[#0D0D0D] text-white border-t border-white/[0.06]">
        <div className="max-w-[1100px] mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-[0.7rem] font-black tracking-[0.14em] uppercase text-[#F5A623] mb-3">
                Tại sao phải chuyển sang Công ty?
              </p>
              <h2 className="font-sans font-black text-[clamp(1.8rem,3.5vw,2.8rem)] tracking-tight leading-tight mb-5">
                Không phải lựa chọn —<br />
                <span className="text-[#F5A623]">đây là luật.</span>
              </h2>
              <p className="text-[#888] font-light leading-relaxed mb-6">
                Theo Nghị quyết 198/2025/QH15, hộ kinh doanh có doanh thu trên{' '}
                <strong className="text-white">3 tỷ VND trong 2 năm liên tiếp</strong>{' '}
                bắt buộc chuyển đổi thành doanh nghiệp.
              </p>
              <div className="bg-[#111] border border-white/[0.08] rounded-xl p-5 space-y-3 mb-5">
                <div className="text-[0.7rem] font-black tracking-widest uppercase text-[#555] mb-2">
                  Ưu đãi chuyển đổi — NQ 198/2025
                </div>
                {[
                  ['🟢', 'Miễn thuế TNDN 3 năm đầu kể từ ngày đăng ký DN'],
                  ['🟢', 'Giữ nguyên lịch sử giao dịch, dữ liệu khách hàng'],
                  ['🟡', 'Phải tuân thủ TT133 hoặc TT200 từ ngày đăng ký'],
                  ['🟡', 'Kê khai VAT tháng, PIT tháng, BHXH bắt buộc'],
                  ['🔴', 'Chữ ký số bắt buộc trên mọi HĐGTGT'],
                ].map(([icon, text]) => (
                  <div key={text} className="flex items-start gap-2.5 text-[0.82rem] text-[#aaa]">
                    <span className="flex-shrink-0">{icon}</span><span>{text}</span>
                  </div>
                ))}
              </div>
              <div className="bg-[#1a1200] border border-[rgba(245,166,35,0.2)] rounded-xl p-4">
                <p className="text-[0.8rem] text-[#bbb] leading-relaxed">
                  <span className="text-[#F5A623] font-bold">Thực tế của MAOI:</span>{' '}
                  Doanh nghiệp dưới 3 tỷ ngại USB token — MAOI ERP dùng{' '}
                  <strong className="text-white">OTP eSign qua điện thoại</strong>, xác nhận 30 giây.
                </p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-[0.7rem] font-black tracking-widest uppercase text-[#444] mb-4">
                Bậc doanh thu & nghĩa vụ pháp lý 2026
              </div>
              {[
                { range: 'Dưới 500 triệu',    tag: 'Miễn hoàn toàn',      barColor: '#15803d', tagCls: 'text-[#15803d] bg-[#f0fdf4] border-[#bbf7d0]',              product: 'MAOI POS',         highlight: false },
                { range: '500 triệu — 1 tỷ',  tag: 'Nộp GTGT + TNCN',    barColor: '#d97706', tagCls: 'text-[#d97706] bg-[#fffbeb] border-[#fde68a]',              product: 'MAOI POS',         highlight: false },
                { range: '1 tỷ — 3 tỷ',       tag: 'Bắt buộc MTT',        barColor: '#E8381A', tagCls: 'text-[#E8381A] bg-[#fef2f2] border-[#fecaca]',              product: 'MAOI POS + ERP',   highlight: false },
                { range: 'Trên 3 tỷ / 2 năm', tag: 'Phải chuyển Công ty', barColor: '#F5A623', tagCls: 'text-[#F5A623] bg-[#1a1200] border-[rgba(245,166,35,0.3)]', product: 'MAOI ERP',         highlight: true  },
              ].map((t) => (
                <div key={t.range} className={`rounded-xl border overflow-hidden ${t.highlight ? 'border-[rgba(245,166,35,0.35)] bg-[#111500]' : 'border-white/[0.07] bg-[#111]'}`}>
                  <div className="h-0.5 w-full" style={{ background: t.barColor }} />
                  <div className="p-4 flex items-start gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <span className="font-bold text-[0.88rem] text-white">{t.range}</span>
                        <span className={`text-[0.65rem] font-black px-2 py-0.5 rounded-full border ${t.tagCls}`}>{t.tag}</span>
                      </div>
                    </div>
                    <span className="text-[0.7rem] font-black flex-shrink-0" style={{ color: t.barColor }}>{t.product}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. ONE SWITCH ── */}
      <section id="erp-switch" className="py-section-half px-page bg-white">
        <div className="max-w-[1100px] mx-auto">
          <div className="text-center max-w-[600px] mx-auto mb-14">
            <p className="text-[0.7rem] font-black tracking-[0.14em] uppercase text-[#F5A623] mb-3">Chuyển đổi không gián đoạn</p>
            <h2 className="font-sans font-black text-[clamp(2rem,3.5vw,3rem)] tracking-tight leading-tight mb-4">
              Từ HKD sang Công ty —<br /><span className="text-[#F5A623]">không đổi phần mềm.</span>
            </h2>
            <p className="text-[#6b7280] font-light leading-relaxed">
              Lịch sử giao dịch, khách hàng, nhà cung cấp — giữ nguyên 100%. Nâng cấp là một cú chạm trên màn hình Profile.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-4 mt-10">
            <div className="bg-[#f0fdf4] border border-[#bbf7d0] rounded-2xl p-6">
              <div className="text-[0.75rem] font-black uppercase tracking-widest text-[#15803d] mb-4">✓ Giữ nguyên từ MAOI POS</div>
              {['Toàn bộ lịch sử giao dịch — không bị xoá', 'Danh sách khách hàng + công nợ phải thu', 'Danh sách nhà cung cấp + công nợ phải trả', 'Thực đơn / hàng hoá / kho hiện tại', 'Nhân viên, chấm công, bảng lương', 'Thiết bị LAN server — không cần cài lại'].map((item) => (
                <div key={item} className="flex items-start gap-2 text-[0.82rem] text-[#166534] py-1 border-b border-[#dcfce7] last:border-0">
                  <span className="font-bold flex-shrink-0">–</span>{item}
                </div>
              ))}
            </div>
            <div className="bg-[#fffbeb] border border-[#fde68a] rounded-2xl p-6">
              <div className="text-[0.75rem] font-black uppercase tracking-widest text-[#d97706] mb-4">+ Module mới được mở khoá</div>
              {['Kế toán TT133 / TT200 — tự động', 'HĐGTGT phát hành — OTP eSign, không USB', 'Sổ cái kế toán đầy đủ (Nợ/Có)', '01/GTGT tổng hợp cuối quý tự động', 'Nhân sự BHXH — đăng ký & kê khai', 'Báo cáo tài chính: P&L, Balance Sheet'].map((item) => (
                <div key={item} className="flex items-start gap-2 text-[0.82rem] text-[#92400e] py-1 border-b border-[#fef9c3] last:border-0">
                  <span className="text-[#d97706] font-bold flex-shrink-0">+</span>{item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. APP SCREENS ── */}
      <section className="py-section-half px-page bg-[#fafaf9]">
        <div className="max-w-[1100px] mx-auto">
          <div className="text-center max-w-[560px] mx-auto mb-10">
            <p className="text-[0.7rem] font-black tracking-[0.14em] uppercase text-[#0F7B6C] mb-3">Màn hình ứng dụng thực tế</p>
            <h2 className="font-sans font-black text-[clamp(2rem,3.5vw,3rem)] tracking-tight leading-tight mb-3">Tất cả trong một app.</h2>
            <p className="text-[#6b7280] font-light text-[0.9rem]">Giao diện tái dựng từ source code TalkPOS thực tế.</p>
          </div>
          <ScreenTabs />
        </div>
      </section>

      {/* ── 5. MODULES ── */}
      <section className="py-section-half px-page bg-[#0D0D0D] text-white">
        <div className="max-w-[1100px] mx-auto">
          <div className="text-center max-w-[560px] mx-auto mb-12">
            <p className="text-[0.7rem] font-black tracking-[0.14em] uppercase text-[#F5A623] mb-3">Module hệ thống</p>
            <h2 className="font-sans font-black text-[clamp(2rem,3.5vw,3rem)] tracking-tight leading-tight">
              Một hệ thống — <span className="text-[#F5A623]">mọi ngành nghề.</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/[0.05] border border-white/[0.05] rounded-2xl overflow-hidden">
            {[
              { icon: '⚡', color: '#F5A623', tag: 'HĐGTGT B2B',  title: 'Dual-Mode Invoice Engine',   desc: 'B2C phát MTT 10 giây, B2B phát HĐGTGT 45 giây. Hủy MTT → phát lại HĐGTGT. Độc quyền.' },
              { icon: '🔏', color: '#0F7B6C', tag: 'eSign',        title: 'OTP eSign — Không cần USB',  desc: 'Ký số qua OTP điện thoại. Cloud CA qua EasyInvoice (Softdreams). Xác nhận 30 giây.' },
              { icon: '📊', color: '#2563eb', tag: 'TT133',        title: 'Kế toán TT133 / TT200',      desc: 'Sổ cái Nợ/Có đầy đủ. VAT đầu vào + ra tự động. 01/GTGT cuối quý tự động.' },
              { icon: '🛒', color: '#E8381A', tag: 'PP2 Lợi nhuận', title: 'Mua Hàng — Ghi chi phí giọng nói', desc: 'Nhập chi phí bằng IVR giọng nói 10 giây. MAOI tự so PP1 (khoán DT) vs PP2 (lợi nhuận) và đề xuất phương án thuế có lợi hơn theo NĐ 68/2026.' },
              { icon: '📋', color: '#7c3aed', tag: 'BHXH',         title: 'Nhân sự & BHXH đầy đủ',     desc: 'Phân ca, chấm công, tính lương. BHXH/BHYT tự động. Quyết toán TNCN.' },
              { icon: '🏭', color: '#d97706', tag: 'SX',           title: 'MAOI Make — Xưởng sản xuất', desc: 'BOM, chi phí sản xuất, VAT đầu vào NVL tự động vào 01/GTGT.' },
              { icon: '🌾', color: '#15803d', tag: 'Nông nghiệp',  title: 'MAOI Farm — HTX & Nông nghiệp', desc: 'Lô hàng, cân, phân loại, chuỗi VAT nông sản. LAN server vùng nông thôn.' },
              { icon: '📈', color: '#dc2626', tag: 'Báo cáo',      title: 'Báo cáo Tài chính',          desc: 'P&L, Balance Sheet, Cash Flow. Xuất PDF gửi kiểm toán.' },
              { icon: '📡', color: '#0F7B6C', tag: 'LAN',          title: 'LAN Server 32 thiết bị',     desc: 'Offline-first không thay đổi. Edge Server Android. Không phụ thuộc internet.' },
              { icon: '🔄', color: '#555',    tag: 'Migration',    title: 'Nâng cấp không gián đoạn',   desc: 'HKD → Công ty bằng một cú chạm. Lịch sử giữ nguyên. Không mất dữ liệu.' },
            ].map((m) => (
              <div key={m.title} className="bg-[#0D0D0D] hover:bg-[#111] transition-colors p-7 group relative">
                <div className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background: `linear-gradient(90deg, ${m.color}, transparent)` }} />
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                    style={{ background: `${m.color}15`, border: `1px solid ${m.color}30` }}>
                    {m.icon}
                  </div>
                  <span className="text-[0.65rem] font-black px-2 py-0.5 rounded-full border mt-1"
                    style={{ color: m.color, borderColor: `${m.color}30`, background: `${m.color}12` }}>
                    {m.tag}
                  </span>
                </div>
                <h3 className="font-sans font-bold text-[0.9rem] text-white mb-2">{m.title}</h3>
                <p className="text-[0.78rem] text-[#666] leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. PP1 vs PP2 — MUA HÀNG SECTION ── */}
      <section className="py-section-half px-page bg-[#111] text-white border-t border-white/[0.06]">
        <div className="max-w-[1100px] mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[0.7rem] font-black tracking-[0.14em] uppercase text-[#E8381A] mb-3">
                Tính năng mới · NĐ 68/2026
              </p>
              <h2 className="font-sans font-black text-[clamp(1.8rem,3vw,2.6rem)] tracking-tight leading-tight mb-4">
                Ghi chi phí bằng giọng nói —<br />
                <span className="text-[#E8381A]">MAOI chọn thuế thấp hơn.</span>
              </h2>
              <p className="text-[#888] font-light leading-relaxed mb-6">
                Theo NĐ 68/2026, HKD 500 Tr–3 Tỷ được chọn giữa{' '}
                <strong className="text-white">PP1</strong> (khoán % doanh thu, không cần chứng từ) và{' '}
                <strong className="text-white">PP2</strong> (lợi nhuận thực × biểu 5 bậc, cần chi phí được ghi chép).
                Phương án có lợi hơn phụ thuộc vào biên lợi nhuận thực tế của từng ngành.
              </p>
              <div className="space-y-3 mb-6">
                {[
                  { icon: '🎙️', title: 'Nhập chi phí bằng IVR 10 giây', desc: '"Mua 5kg gạo 80K, 2L dầu 45K, tiền mặt" — Má ơi tự phân loại COGS/chi phí/tài sản.' },
                  { icon: '📸', title: 'Chụp hóa đơn làm chứng từ', desc: 'Ảnh hóa đơn + biên lai ngân hàng đính kèm. Chứng từ hợp lệ theo Điều 6 NĐ 68.' },
                  { icon: '📊', title: 'MAOI so sánh PP1 vs PP2 tự động', desc: 'Cuối quý, MAOI tính cả hai và đề xuất phương án nộp ít hơn. Hiển thị mức tiết kiệm cụ thể.' },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-3">
                    <span className="text-xl flex-shrink-0 mt-0.5">{item.icon}</span>
                    <div>
                      <div className="text-[0.88rem] font-bold text-white mb-0.5">{item.title}</div>
                      <div className="text-[0.78rem] text-[#666] leading-relaxed">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="bg-[#0a0a0a] border border-[rgba(232,56,26,0.25)] rounded-xl p-4">
                <div className="text-[0.7rem] font-black tracking-widest uppercase text-[#E8381A] mb-2">Quy tắc NĐ 68 Điều 5</div>
                <div className="space-y-1.5">
                  {[
                    ['≤ 500 Tr',        'Miễn hoàn toàn GTGT & TNCN',           '#15803d'],
                    ['500 Tr – 3 Tỷ',   'Chọn PP1 (khoán) hoặc PP2 (lợi nhuận)', '#F5A623'],
                    ['3 Tỷ – 50 Tỷ',   'Bắt buộc PP2 · Khai quý + quyết toán',  '#E8381A'],
                    ['> 50 Tỷ',         'Bắt buộc PP2 · Khai tháng + quyết toán','#dc2626'],
                  ].map(([range, desc, color]) => (
                    <div key={range} className="flex items-center gap-3 text-[0.78rem]">
                      <span className="font-black w-28 flex-shrink-0 text-[0.75rem]" style={{ color }}>{range}</span>
                      <span className="text-[#777]">{desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* PP1 vs PP2 comparison table */}
            <div className="space-y-4">
              <div className="text-[0.7rem] font-black tracking-widest uppercase text-[#555] mb-2">So sánh trực tiếp — Nhà hàng 1.8 Tỷ/năm</div>

              <div className="bg-[#1C1C1C] border border-white/[0.08] rounded-2xl overflow-hidden">
                <div className="grid grid-cols-3 text-[0.7rem] font-black uppercase tracking-widest border-b border-white/[0.08]">
                  <div className="p-3 text-[#555]">Hạng mục</div>
                  <div className="p-3 text-[#F5A623] border-l border-white/[0.06]">PP1 · Khoán DT</div>
                  <div className="p-3 text-[#0F7B6C] border-l border-white/[0.06]">PP2 · Lợi nhuận ✓</div>
                </div>
                {[
                  ['Cơ sở tính',   'DT × tỷ lệ khoán',  'DT − Chi phí − Giảm trừ'],
                  ['Tỷ lệ / biểu', '1.5% TNCN + 3% GTGT','Biểu 5 bậc 5%–35%'],
                  ['Cần chứng từ', 'Không', 'Có (Mua Hàng)'],
                  ['GTGT',         '54M',   'N/A*'],
                  ['TNCN',         '27M',   '47.4M'],
                  ['Tổng nộp',     '81M',   '47.4M'],
                ].map(([label, pp1, pp2], i) => (
                  <div key={label} className={`grid grid-cols-3 text-[0.78rem] border-b border-white/[0.05] last:border-0 ${i === 5 ? 'bg-[#0F7B6C]/5' : ''}`}>
                    <div className="p-3 text-[#777]">{label}</div>
                    <div className={`p-3 border-l border-white/[0.06] ${i === 5 ? 'text-[#F5A623] font-black text-[0.9rem]' : 'text-[#999]'}`}>{pp1}</div>
                    <div className={`p-3 border-l border-white/[0.06] ${i === 5 ? 'text-[#0F7B6C] font-black text-[0.9rem]' : 'text-[#aaa]'}`}>{pp2}</div>
                  </div>
                ))}
              </div>

              <div className="bg-[#0F7B6C]/[0.08] border border-[#0F7B6C]/25 rounded-xl p-4 flex items-center justify-between">
                <div>
                  <div className="text-[0.875rem] font-bold text-[#0F7B6C]">💚 Tiết kiệm khi chọn PP2</div>
                  <div className="text-[0.78rem] text-[#666] mt-0.5">Ngành F&B biên 30% · Có 2 người phụ thuộc</div>
                </div>
                <div className="font-sans font-black text-2xl text-[#0F7B6C] ml-4">33.6M/năm</div>
              </div>

              <div className="text-[0.75rem] text-[#555] leading-relaxed">
                * PP2 miễn GTGT vì HKD không phát HĐGTGT khi chọn phương pháp lợi nhuận (Điều 3 NĐ 68).
                Kết quả thực tế phụ thuộc chi phí thực phát sinh và được chấp nhận bởi cơ quan thuế.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. COMPLIANCE ── */}
      <section className="py-section-half px-page bg-white">
        <div className="max-w-[1100px] mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-[0.7rem] font-black tracking-[0.14em] uppercase text-[#0F7B6C] mb-3">Tuân thủ pháp lý</p>
              <h2 className="font-sans font-black text-[clamp(1.8rem,3vw,2.6rem)] tracking-tight leading-tight mb-5">
                Xây dựng đúng luật —<br /><span className="text-[#0F7B6C]">từ ngày đầu tiên.</span>
              </h2>
              <div className="space-y-3">
                {[
                  { law: 'NQ 198/2025/QH15', color: '#0F7B6C', desc: 'Nâng ngưỡng miễn thuế 500 triệu, miễn TNDN 3 năm khi chuyển DN' },
                  { law: 'NĐ 68/2026',        color: '#d97706', desc: 'Phương pháp khoán và lợi nhuận thực cho HKD' },
                  { law: 'NĐ 70/2025',        color: '#E8381A', desc: 'Bắt buộc HĐTĐT từ MTT cho HKD doanh thu 1–3 tỷ' },
                  { law: 'TT 78/2021',        color: '#2563eb', desc: 'Chuẩn hóa đơn điện tử — MAOI tích hợp đầy đủ' },
                  { law: 'TT133 / TT200',     color: '#7c3aed', desc: 'Chế độ kế toán doanh nghiệp vừa và nhỏ / lớn' },
                ].map((item) => (
                  <div key={item.law} className="flex items-start gap-3">
                    <span className="text-[0.7rem] font-black px-2 py-1 rounded-lg flex-shrink-0 whitespace-nowrap"
                      style={{ color: item.color, background: `${item.color}10`, border: `1px solid ${item.color}25` }}>
                      {item.law}
                    </span>
                    <span className="text-[0.82rem] text-[#57534e] leading-relaxed pt-0.5">{item.desc}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <div className="bg-[#f0fdf9] border border-[#c5e8e3] rounded-2xl p-6">
                <div className="text-[0.7rem] font-black tracking-widest uppercase text-[#0F7B6C] mb-3">Đối tác TVAN</div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#0F7B6C]/10 border border-[#0F7B6C]/20 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">🏦</div>
                  <div>
                    <div className="font-bold text-[0.95rem] mb-1">EasyInvoice (Softdreams)</div>
                    <p className="text-[0.8rem] text-[#6b7280] leading-relaxed mb-2">TVAN được cấp phép, không có sản phẩm POS cạnh tranh. Đối tác bình đẳng — tích hợp sẵn trong codebase.</p>
                    <div className="flex flex-wrap gap-1.5">
                      {['Cấp phép GDT', 'Không xung đột', 'Tích hợp sẵn', 'Linh hoạt'].map((t) => (
                        <span key={t} className="text-[0.68rem] font-bold bg-[#0F7B6C]/10 text-[#0F7B6C] border border-[#0F7B6C]/20 px-2 py-0.5 rounded-full">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-[#fffbeb] border border-[#fde68a] rounded-2xl p-5">
                <div className="text-[0.7rem] font-black tracking-widest uppercase text-[#d97706] mb-3">Chữ ký số — thực tế doanh nghiệp VN</div>
                <p className="text-[0.8rem] text-[#92400e] leading-relaxed mb-2">
                  <strong className="text-[#1c1917]">Dưới 3 tỷ:</strong> Không muốn USB token —{' '}
                  MAOI dùng <strong className="text-[#d97706]">OTP eSign</strong>, xác nhận qua điện thoại 30 giây.
                </p>
                <p className="text-[0.8rem] text-[#92400e] leading-relaxed">
                  <strong className="text-[#1c1917]">Trên 3 tỷ (Công ty):</strong> Bắt buộc chữ ký số —{' '}
                  MAOI hỗ trợ cả <strong className="text-[#d97706]">OTP Cloud CA</strong> lẫn <strong className="text-[#d97706]">USB Token</strong>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 8. PRICING ── */}
      <section id="erp-pricing" className="py-section-half px-page bg-[#0D0D0D] text-white">
        <div className="max-w-[1100px] mx-auto">
          <div className="text-center max-w-[500px] mx-auto mb-12">
            <p className="text-[0.7rem] font-black tracking-[0.14em] uppercase text-[#F5A623] mb-3">Bảng giá ERP</p>
            <h2 className="font-sans font-black text-[clamp(2rem,3.5vw,3rem)] tracking-tight leading-tight">Giá theo quy mô doanh nghiệp</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                name: 'MAOI BIZ', sub: 'HKD chuyển đổi · Dưới 3 tỷ', price: 'Từ 599K', unit: '/tháng',
                color: '#0F7B6C', border: 'border-[#0F7B6C]/30', note: 'Tích hợp vào gói Kinh Doanh MAOI POS',
                features: ['HĐGTGT dual-mode B2B tại quầy','OTP eSign — không cần USB token','Kế toán TT133 cơ bản','01/GTGT tổng hợp tự động','Tất cả tính năng MAOI POS','LAN server + offline-first'],
                cta: 'Bắt đầu với MAOI BIZ', ctaStyle: 'border border-[#0F7B6C] text-[#0F7B6C] hover:bg-[#0F7B6C] hover:text-white',
              },
              {
                name: 'MAOI ERP', sub: 'Doanh nghiệp đã chuyển · Trên 3 tỷ', price: 'Từ 1.2Tr', unit: '/tháng',
                color: '#F5A623', border: 'border-[rgba(245,166,35,0.4)] bg-[#111500]', note: 'Kế toán đầy đủ TT133/TT200',
                features: ['Tất cả tính năng MAOI BIZ','Kế toán TT133 / TT200 đầy đủ','Sổ cái Nợ/Có · Tài khoản 111–811','Báo cáo P&L · Balance Sheet','Nhân sự BHXH · Quyết toán TNCN','MAOI Make / Farm (nếu cần)','API tích hợp hệ thống','Triển khai & đào tạo tại chỗ'],
                cta: 'Liên hệ tư vấn ERP', ctaStyle: 'bg-[#F5A623] text-black font-black hover:opacity-90',
              },
              {
                name: 'MAOI Enterprise', sub: 'Chuỗi · Nhiều chi nhánh', price: 'Theo nhu cầu', unit: '',
                color: '#6496ff', border: 'border-[rgba(100,150,255,0.2)]', note: 'SLA 99.9% · Triển khai tận nơi',
                features: ['Tất cả tính năng MAOI ERP','Multi-tenant (nhiều chi nhánh)','Consolidation báo cáo toàn hệ thống','Tích hợp ngân hàng / cổng thanh toán','SLA 99.9% · Hotline 24/7'],
                cta: 'Liên hệ Enterprise', ctaStyle: 'border border-[#6496ff] text-[#6496ff] hover:bg-[#6496ff] hover:text-white',
              },
            ].map((p) => (
              <div key={p.name} className={`rounded-2xl p-7 bg-[#111] border ${p.border} transition-all`}>
                <div className="text-[0.7rem] font-black tracking-[0.12em] uppercase mb-1" style={{ color: p.color }}>{p.name}</div>
                <div className="text-[0.75rem] text-[#555] mb-5">{p.sub}</div>
                <div className="font-sans font-black text-[2rem] tracking-tight leading-none mb-1" style={{ color: p.color }}>
                  {p.price}<span className="text-[0.8rem] font-normal text-[#555]">{p.unit}</span>
                </div>
                <div className="text-[0.72rem] text-[#444] mb-6 italic">{p.note}</div>
                <ul className="space-y-2 mb-8">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-[0.8rem] text-[#888]">
                      <span className="font-bold flex-shrink-0 mt-0.5" style={{ color: p.color }}>–</span>{f}
                    </li>
                  ))}
                </ul>
                <Link href="/lien-he" className={`block w-full text-center py-3 rounded-xl font-bold text-[0.85rem] transition-all ${p.ctaStyle}`}>
                  {p.cta}
                </Link>
              </div>
            ))}
          </div>
          <p className="text-center text-[#444] text-[0.75rem] mt-6">
            Tất cả gói ERP bao gồm cập nhật pháp lý tự động. Không phí ẩn. Dữ liệu thuộc về bạn.
          </p>
        </div>
      </section>

      {/* ── 9. CTA ── */}
      <section className="py-section-half px-page bg-white">
        <div className="max-w-[900px] mx-auto">
          <div className="relative bg-[#0D0D0D] rounded-3xl overflow-hidden p-16 text-center">
            <div className="absolute inset-0 pointer-events-none"
              style={{ background: 'radial-gradient(ellipse 60% 70% at 50% 100%, rgba(245,166,35,0.08) 0%, transparent 70%)' }} />
            <div className="relative z-10">
              <h2 className="font-sans font-black text-white text-[clamp(2rem,4vw,3.2rem)] tracking-tight leading-tight mb-5">
                Chính phủ vừa tạo ra<br />một thị trường bắt buộc.<br />
                <span className="text-[#F5A623]">MAOI ERP là câu trả lời.</span>
              </h2>
              <p className="text-[#888] font-light leading-relaxed mb-8 max-w-[540px] mx-auto">
                500.000+ doanh nghiệp đang chuyển đổi không có công cụ phù hợp. 0 đối thủ trực tiếp trong phân khúc này.
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <Link href="/lien-he"
                  className="inline-flex items-center gap-2 bg-[#F5A623] text-black font-bold px-7 py-3.5 rounded-full hover:opacity-90 transition-opacity text-[0.95rem]">
                  ✉ Liên hệ tư vấn ERP
                </Link>
                <Link href="/#download"
                  className="inline-flex items-center gap-2 bg-white/[0.06] text-white font-semibold px-7 py-3.5 rounded-full border border-white/[0.12] hover:border-[#F5A623] hover:text-[#F5A623] transition-all text-[0.95rem]">
                  📲 Tải MAOI POS trước
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

    </PageShell>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// SCREEN TABS — interactive, client component inline
// ─────────────────────────────────────────────────────────────────────────────
function ScreenTabs() {
  const [active, setActive] = useState<'pos'|'muahang'|'invoice'|'tax'|'payroll'>('pos')
  const tabs = [
    { id: 'pos',      label: 'POS + IVR',         sub: 'Bán hàng giọng nói' },
    { id: 'muahang',  label: 'Mua Hàng',           sub: 'Chi phí → PP2 thuế' },
    { id: 'invoice',  label: 'HĐGTGT Dual-Mode',   sub: 'B2C & B2B' },
    { id: 'tax',      label: 'Kế toán & Thuế',     sub: 'TT133 · 01/GTGT' },
    { id: 'payroll',  label: 'Nhân sự BHXH',       sub: 'Lương · Bảo hiểm' },
  ] as const
  return (
    <div>
      <div className="flex gap-2 justify-center flex-wrap mb-10">
        {tabs.map((t) => (
          <button key={t.id} onClick={() => setActive(t.id)}
            className={`px-4 py-2 rounded-full text-[0.8rem] font-bold border transition-all ${active === t.id ? 'bg-[#0F7B6C] text-white border-[#0F7B6C]' : 'bg-white text-[#374151] border-[#e5e7eb] hover:border-[#0F7B6C] hover:text-[#0F7B6C]'}`}>
            {t.label}
            <span className={`block text-[0.65rem] font-normal ${active === t.id ? 'text-white/70' : 'text-[#9ca3af]'}`}>{t.sub}</span>
          </button>
        ))}
      </div>
      <div className="flex justify-center">
        {active === 'pos'      && <PosScreen />}
        {active === 'muahang'  && <MuaHangScreen />}
        {active === 'invoice'  && <InvoiceScreen />}
        {active === 'tax'      && <TaxScreen />}
        {active === 'payroll'  && <PayrollScreen />}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// Shared phone shell
// ─────────────────────────────────────────────────────────────────────────────
function Phone({ children, label, gold = false }: { children: React.ReactNode; label: string; gold?: boolean }) {
  return (
    <div style={{ width: 252, fontFamily: '-apple-system,BlinkMacSystemFont,sans-serif', flexShrink: 0 }}>
      <div style={{ background: '#1a1a1a', borderRadius: 38, padding: '10px 6px', boxShadow: '0 30px 60px rgba(0,0,0,0.3)', border: gold ? '1.5px solid rgba(245,166,35,0.4)' : '1.5px solid transparent' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 6 }}>
          <div style={{ width: 72, height: 6, background: '#2a2a2a', borderRadius: 3 }} />
        </div>
        <div style={{ background: '#faf7f2', borderRadius: 30, overflow: 'hidden' }}>
          <div style={{ background: '#fff', padding: '7px 12px 4px', display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 9, fontWeight: 700, color: '#1c1917' }}>9:41</span>
            <span style={{ fontSize: 8, color: '#a8a29e' }}>●●●● WiFi 🔋</span>
          </div>
          {children}
        </div>
      </div>
      <div style={{ textAlign: 'center', marginTop: 10, fontSize: 10, color: gold ? '#F5A623' : '#6b7280', fontWeight: 600 }}>{label}</div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// Screen 1 — POS IVR (reconstructed from IVRMode.tsx + StatsBar.tsx + MenuGrid.tsx)
// ─────────────────────────────────────────────────────────────────────────────
function PosScreen() {
  return (
    <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', justifyContent: 'center', alignItems: 'flex-start' }}>
      {/* Manual mode */}
      <Phone label="Manual Mode — MenuGrid">
        {/* StatsBar — from StatsBar.tsx */}
        <div style={{ background: '#fff', borderBottom: '1px solid #e8e2d9', display: 'flex' }}>
          {[{ l: 'DOANH THU', v: '2.4M', c: '#15803d' }, { l: 'GIAO DỊCH', v: '28', c: '#d97706' }, { l: 'NỢ', v: '—', c: '#a8a29e' }].map((s, i) => (
            <div key={s.l} style={{ flex: 1, padding: '5px 4px', textAlign: 'center', borderRight: i < 2 ? '1px solid #e8e2d9' : 'none' }}>
              <div style={{ fontSize: 5, fontWeight: 700, color: '#a8a29e', letterSpacing: 0.4, textTransform: 'uppercase' }}>{s.l}</div>
              <div style={{ fontSize: 14, fontWeight: 800, color: s.c }}>{s.v}</div>
            </div>
          ))}
          {/* IVR toggle off */}
          <div style={{ width: 44, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2, padding: '4px 0' }}>
            <span style={{ fontSize: 5, color: '#a8a29e', fontWeight: 700, letterSpacing: 0.5 }}>MENU</span>
            <div style={{ width: 34, height: 18, borderRadius: 9, background: '#e7e5e4', border: '1.5px solid #e8e2d9', display: 'flex', alignItems: 'center', padding: '0 3px' }}>
              <div style={{ width: 11, height: 11, borderRadius: '50%', background: '#fff', boxShadow: '0 1px 2px rgba(0,0,0,0.2)' }} />
            </div>
          </div>
        </div>
        {/* Category tabs — from MenuGrid.tsx */}
        <div style={{ background: '#fff', borderBottom: '1px solid #e8e2d9', padding: '4px 6px', display: 'flex', gap: 3 }}>
          {[{ l: '🍽️ Tất cả', a: true }, { l: '☕', a: false }, { l: '🍜', a: false }, { l: '🧋', a: false }].map((t) => (
            <div key={t.l} style={{ padding: '2px 7px', borderRadius: 12, background: t.a ? '#d97706' : '#f5f0e8', border: `1px solid ${t.a ? '#d97706' : '#e8e2d9'}`, fontSize: 7, fontWeight: 700, color: t.a ? '#fff' : '#57534e' }}>{t.l}</div>
          ))}
        </div>
        {/* 4-col menu grid — from MenuGrid.tsx card styles */}
        <div style={{ background: '#fff', padding: 4, display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 3 }}>
          {[{ e: '☕', n: 'Cà phê sữa', p: '25K', q: 2 }, { e: '🧋', n: 'Trà sữa', p: '35K', q: 1 }, { e: '🍜', n: 'Phở bò', p: '65K', q: 0 }, { e: '🥖', n: 'Bánh mì', p: '20K', q: 0 }, { e: '🍹', n: 'Sinh tố', p: '40K', q: 0 }, { e: '🍚', n: 'Cơm tấm', p: '55K', q: 0 }, { e: '🧃', n: 'Nước cam', p: '20K', q: 0 }, { e: '🫖', n: 'Trà đào', p: '30K', q: 0 }].map((item) => (
            <div key={item.n} style={{ border: `1.5px solid ${item.q > 0 ? '#15803d' : '#e8e2d9'}`, borderRadius: 7, padding: '5px 2px', textAlign: 'center', background: item.q > 0 ? '#f0fdf4' : '#fff', position: 'relative' }}>
              {item.q > 0 && <div style={{ position: 'absolute', top: -4, right: -4, width: 13, height: 13, borderRadius: '50%', background: '#d97706', fontSize: 6, fontWeight: 800, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{item.q}</div>}
              <div style={{ fontSize: 18, lineHeight: 1.2 }}>{item.e}</div>
              <div style={{ fontSize: 6.5, fontWeight: 700, color: '#1c1917', lineHeight: 1.2 }}>{item.n}</div>
              <div style={{ fontSize: 6.5, fontWeight: 700, color: item.q > 0 ? '#15803d' : '#d97706' }}>{item.p}</div>
            </div>
          ))}
        </div>
        {/* OrderPanel — from OrderPanel.tsx */}
        <div style={{ background: '#f5f0e8', borderTop: '1px solid #e8e2d9', padding: '5px 8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
            <span style={{ fontSize: 8, fontWeight: 800 }}>🧾 Đơn hàng</span>
            <span style={{ fontSize: 7, color: '#dc2626', fontWeight: 700 }}>Xoá tất cả</span>
          </div>
          {[{ e: '☕', n: 'Cà phê sữa', q: 2, s: '50K' }, { e: '🧋', n: 'Trà sữa', q: 1, s: '35K' }].map((row) => (
            <div key={row.n} style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '3px 0', borderBottom: '1px solid #e8e2d9' }}>
              <span style={{ fontSize: 11 }}>{row.e}</span>
              <div style={{ flex: 1 }}><div style={{ fontSize: 7, fontWeight: 600, color: '#1c1917' }}>{row.n}</div></div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <div style={{ width: 13, height: 13, borderRadius: 3, background: '#fef2f2', border: '1px solid #fecaca', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 8, color: '#dc2626', fontWeight: 800 }}>−</div>
                <span style={{ fontSize: 8, fontWeight: 800 }}>{row.q}</span>
                <div style={{ width: 13, height: 13, borderRadius: 3, background: '#f0fdf4', border: '1px solid #bbf7d0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 8, color: '#15803d', fontWeight: 800 }}>+</div>
              </div>
              <span style={{ fontSize: 8, fontWeight: 700, minWidth: 24, textAlign: 'right' }}>{row.s}</span>
            </div>
          ))}
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0 3px' }}>
            <span style={{ fontSize: 8, fontWeight: 700, color: '#57534e' }}>Tổng cộng</span>
            <span style={{ fontSize: 11, fontWeight: 800 }}>85K</span>
          </div>
          <div style={{ display: 'flex', gap: 3, marginTop: 3 }}>
            {[{ l: '💵 Tiền mặt', bg: '#f0fdf4', b: '#bbf7d0', c: '#15803d' }, { l: '📱 CK', bg: '#eff6ff', b: '#bfdbfe', c: '#1d4ed8' }, { l: '📝 Nợ', bg: '#fef2f2', b: '#fecaca', c: '#dc2626' }].map((btn) => (
              <div key={btn.l} style={{ flex: 1, background: btn.bg, border: `1px solid ${btn.b}`, borderRadius: 5, padding: '4px 0', textAlign: 'center', fontSize: 6.5, fontWeight: 700, color: btn.c }}>{btn.l}</div>
            ))}
          </div>
        </div>
      </Phone>

      {/* IVR CONFIRMING state — from IVRMode.tsx */}
      <Phone label="IVR Voice Mode — Xác nhận đơn">
        {/* StatsBar IVR on */}
        <div style={{ background: '#fff', borderBottom: '1px solid #e8e2d9', display: 'flex' }}>
          {[{ l: 'DOANH THU', v: '2.4M', c: '#15803d' }, { l: 'GIAO DỊCH', v: '28', c: '#d97706' }, { l: 'NỢ', v: '—', c: '#a8a29e' }].map((s, i) => (
            <div key={s.l} style={{ flex: 1, padding: '5px 4px', textAlign: 'center', borderRight: i < 2 ? '1px solid #e8e2d9' : 'none' }}>
              <div style={{ fontSize: 5, fontWeight: 700, color: '#a8a29e', letterSpacing: 0.4, textTransform: 'uppercase' }}>{s.l}</div>
              <div style={{ fontSize: 14, fontWeight: 800, color: s.c }}>{s.v}</div>
            </div>
          ))}
          {/* IVR toggle ON — trackOn + thumbOn from StatsBar styles */}
          <div style={{ width: 44, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2, padding: '4px 0' }}>
            <span style={{ fontSize: 5, color: '#dc2626', fontWeight: 700, letterSpacing: 0.5 }}>IVR</span>
            <div style={{ width: 34, height: 18, borderRadius: 9, background: '#dc2626', border: '1.5px solid #dc2626', display: 'flex', alignItems: 'center', padding: '0 3px', justifyContent: 'flex-end' }}>
              <div style={{ width: 11, height: 11, borderRadius: '50%', background: '#fff' }} />
            </div>
          </div>
        </div>
        {/* Voice zone CONFIRMING — from IVRMode.tsx voiceZone + voiceZoneActive */}
        <div style={{ margin: '10px 10px 6px', background: '#fff', borderRadius: 12, border: '1.5px solid #fca5a5' }}>
          <div style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
            {/* micRing with arc countdown */}
            <div style={{ width: 66, height: 66, borderRadius: '50%', border: '3.5px solid #f97316', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fef2f2', boxShadow: '0 0 0 6px rgba(252,165,165,0.15)' }}>
              <span style={{ fontSize: 24 }}>🎤</span>
            </div>
            <div style={{ fontSize: 10, fontWeight: 700, color: '#dc2626' }}>🔴 Đang nghe xác nhận…</div>
            <div style={{ background: '#f5f0e8', borderRadius: 16, border: '1px solid #e8e2d9', padding: '3px 10px' }}>
              <span style={{ fontSize: 8, fontWeight: 700, color: '#57534e' }}>🍽️ Chuyển sang Menu</span>
            </div>
          </div>
          {/* AI bubble — from IVRMode bubbleRow + bubble */}
          <div style={{ margin: '0 10px 10px', display: 'flex', gap: 6 }}>
            <div style={{ width: 22, height: 22, borderRadius: 11, background: '#fffbeb', border: '1.5px solid #fde68a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, flexShrink: 0 }}>🤖</div>
            <div style={{ flex: 1, background: '#fff', border: '1px solid #e8e2d9', borderTopRightRadius: 12, borderBottomLeftRadius: 12, borderBottomRightRadius: 12, padding: '7px 9px' }}>
              <div style={{ fontSize: 7, fontWeight: 800, color: '#d97706', marginBottom: 2 }}>Má hỏi:</div>
              <div style={{ fontSize: 8, color: '#57534e', fontStyle: 'italic', lineHeight: 1.4 }}>"3 cà phê sữa 25K, 2 trà sữa 35K, tiền mặt, tổng 145K — đúng không?"</div>
            </div>
          </div>
        </div>
        {/* MenuMatchCards — from IVRMode MenuMatchCards subcomponent */}
        <div style={{ margin: '0 10px 6px', display: 'flex', flexDirection: 'column', gap: 3 }}>
          {[{ e: '☕', c: '#d97706', bg: '#fffbeb', n: 'Cà phê sữa đá', q: 3, s: '75K' }, { e: '🧋', c: '#2563eb', bg: '#eff6ff', n: 'Trà sữa trân châu', q: 2, s: '70K' }].map((item) => (
            <div key={item.n} style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#fff', border: '1px solid #e8e2d9', borderLeft: `3px solid ${item.c}`, borderRadius: 7, padding: '5px 8px' }}>
              <div style={{ width: 24, height: 24, borderRadius: 6, background: item.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13 }}>{item.e}</div>
              <span style={{ flex: 1, fontSize: 8, fontWeight: 600, color: '#1c1917' }}>{item.n}</span>
              <div style={{ background: item.c, borderRadius: 4, padding: '2px 5px', display: 'flex', alignItems: 'center', gap: 2 }}>
                <span style={{ fontSize: 7, color: '#fff' }}>×</span>
                <span style={{ fontSize: 8, fontWeight: 800, color: '#fff' }}>{item.q}</span>
              </div>
              <span style={{ fontSize: 8, fontWeight: 700, minWidth: 24, textAlign: 'right' }}>{item.s}</span>
            </div>
          ))}
        </div>
        {/* confirmCard — from IVRMode s.confirmCard + confirmHero */}
        <div style={{ margin: '0 10px 10px', background: '#fff', border: '1px solid #e8e2d9', borderRadius: 10, padding: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
            <span style={{ fontSize: 8, fontWeight: 800 }}>🧾 Xác nhận đơn hàng</span>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 6.5, color: '#a8a29e' }}>tự lưu 5s</div>
              <div style={{ width: 50, height: 3, background: '#f5f0e8', borderRadius: 2, marginTop: 2 }}>
                <div style={{ width: '60%', height: '100%', background: '#f97316', borderRadius: 2 }} />
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 20, fontWeight: 800 }}>145K</span>
            <div style={{ background: '#15803d', borderRadius: 5, padding: '2px 7px' }}>
              <span style={{ fontSize: 7, fontWeight: 700, color: '#fff' }}>💵 Tiền mặt</span>
            </div>
          </div>
        </div>
      </Phone>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// Screen 2 — Dual-mode invoice (reconstructed from PayDialog.tsx + QInvoiceModal.tsx)
// ─────────────────────────────────────────────────────────────────────────────
function InvoiceScreen() {
  return (
    <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', justifyContent: 'center', alignItems: 'flex-start' }}>
      {/* B2C — PayDialog.tsx */}
      <Phone label="Luồng B2C — Hóa đơn MTT">
        <div style={{ background: '#fff', borderBottom: '1px solid #e8e2d9', padding: '7px 10px', display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontSize: 11, color: '#a8a29e' }}>←</span>
          <span style={{ fontSize: 11, fontWeight: 800 }}>Xác nhận thanh toán</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', padding: '8px 0 0' }}>
          <div style={{ width: 36, height: 4, background: '#e8e2d9', borderRadius: 2 }} />
        </div>
        <div style={{ padding: '4px 14px 14px' }}>
          <div style={{ fontSize: 10, fontWeight: 800, textAlign: 'center', marginBottom: 2 }}>Xác nhận thanh toán</div>
          <div style={{ fontSize: 8, color: '#a8a29e', textAlign: 'center', marginBottom: 10 }}>Kiểm tra đơn hàng trước khi lưu</div>
          {/* PayDialog hero dark block */}
          <div style={{ background: '#1c1917', borderRadius: 12, padding: '12px', textAlign: 'center', marginBottom: 10 }}>
            <div style={{ fontSize: 26, fontWeight: 800, color: '#fff', letterSpacing: -1, marginBottom: 6 }}>145K</div>
            <div style={{ background: '#15803d', borderRadius: 6, padding: '3px 12px', display: 'inline-block', marginBottom: 4 }}>
              <span style={{ fontSize: 9, fontWeight: 700, color: '#fff' }}>💵 Tiền mặt</span>
            </div>
            <div style={{ fontSize: 8, color: '#a8a29e' }}>Cà phê sữa(3), Trà sữa(2)</div>
          </div>
          {/* Customer type question — MAOI dual-mode selector */}
          <div style={{ background: '#fffbeb', border: '1.5px solid #fde68a', borderRadius: 10, padding: '8px', marginBottom: 8 }}>
            <div style={{ fontSize: 8, fontWeight: 800, color: '#d97706', marginBottom: 6, textAlign: 'center' }}>Khách cần loại hóa đơn nào?</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 5 }}>
              <div style={{ background: '#eff6ff', border: '2px solid #2563eb', borderRadius: 7, padding: '8px', textAlign: 'center' }}>
                <div style={{ fontSize: 14 }}>👤</div>
                <div style={{ fontSize: 7.5, fontWeight: 800, color: '#1d4ed8' }}>Khách lẻ</div>
                <div style={{ fontSize: 6.5, color: '#57534e' }}>MTT • 10 giây</div>
              </div>
              <div style={{ background: '#fff', border: '1.5px solid #e8e2d9', borderRadius: 7, padding: '8px', textAlign: 'center' }}>
                <div style={{ fontSize: 14 }}>🏢</div>
                <div style={{ fontSize: 7.5, fontWeight: 800, color: '#57534e' }}>Công ty / DN</div>
                <div style={{ fontSize: 6.5, color: '#a8a29e' }}>HĐGTGT • 45s</div>
              </div>
            </div>
          </div>
          <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 8, padding: '8px', marginBottom: 10 }}>
            <div style={{ fontSize: 7.5, fontWeight: 800, color: '#15803d', marginBottom: 3 }}>✓ MTT phát hành tự động</div>
            {['Truyền GDT ngay lập tức', 'Ghi sổ: Doanh thu + VAT ra', 'Vào 01/GTGT cuối quý'].map((s) => (
              <div key={s} style={{ fontSize: 7, color: '#166534', display: 'flex', gap: 4 }}><span>→</span>{s}</div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <div style={{ flex: 1, background: '#f5f0e8', border: '1px solid #e8e2d9', borderRadius: 8, padding: '9px', textAlign: 'center', fontSize: 9, fontWeight: 700, color: '#57534e' }}>← Sửa đơn</div>
            <div style={{ flex: 2, background: '#15803d', borderRadius: 8, padding: '9px', textAlign: 'center', fontSize: 9, fontWeight: 800, color: '#fff' }}>✓ Xác nhận lưu</div>
          </div>
        </div>
      </Phone>

      {/* B2B — QInvoiceModal.tsx OTP flow */}
      <Phone label="Luồng B2B — HĐGTGT trong 45 giây" gold>
        <div style={{ background: '#fff', borderBottom: '1px solid #e8e2d9', padding: '7px 10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 11, fontWeight: 800 }}>Phát HĐGTGT</span>
          <div style={{ background: '#1a1200', border: '1px solid rgba(245,166,35,0.4)', borderRadius: 5, padding: '2px 6px' }}>
            <span style={{ fontSize: 6.5, fontWeight: 800, color: '#F5A623' }}>B2B Mode</span>
          </div>
        </div>
        <div style={{ padding: '10px 12px' }}>
          {/* MST lookup */}
          <div style={{ marginBottom: 8 }}>
            <div style={{ fontSize: 7.5, fontWeight: 700, color: '#57534e', marginBottom: 3 }}>Mã số thuế người mua</div>
            <div style={{ background: '#faf7f2', border: '1.5px solid #15803d', borderRadius: 7, padding: '7px 9px', display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: 0.5 }}>0312456789</span>
              <span style={{ fontSize: 8, fontWeight: 700, color: '#15803d' }}>✓ Hợp lệ</span>
            </div>
          </div>
          <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 8, padding: '8px', marginBottom: 8 }}>
            <div style={{ fontSize: 7, fontWeight: 800, color: '#15803d', marginBottom: 3 }}>🔍 Tra cứu GDT tự động</div>
            <div style={{ fontSize: 8.5, fontWeight: 700, marginBottom: 1 }}>Công ty TNHH Thương Mại ABC</div>
            <div style={{ fontSize: 7, color: '#57534e' }}>127 Nguyễn Văn Linh, Q.7, TP.HCM</div>
          </div>
          {/* Invoice preview */}
          <div style={{ background: '#fff', border: '1px solid #e8e2d9', borderRadius: 8, padding: '8px', marginBottom: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
              <span style={{ fontSize: 7, fontWeight: 800 }}>HÓA ĐƠN GTGT</span>
              <span style={{ fontSize: 7, color: '#a8a29e' }}>01GTKT/2026</span>
            </div>
            {[{ l: 'Tiền hàng', v: '131.818đ' }, { l: 'Thuế GTGT 10%', v: '13.182đ' }, { l: 'Tổng cộng', v: '145.000đ' }].map((row) => (
              <div key={row.l} style={{ display: 'flex', justifyContent: 'space-between', padding: '2px 0', borderTop: row.l === 'Tổng cộng' ? '1px solid #e8e2d9' : 'none' }}>
                <span style={{ fontSize: 7, color: '#57534e' }}>{row.l}</span>
                <span style={{ fontSize: 7, fontWeight: row.l === 'Tổng cộng' ? 800 : 600 }}>{row.v}</span>
              </div>
            ))}
          </div>
          {/* OTP eSign — from QInvoiceModal.tsx */}
          <div style={{ background: '#fffbeb', border: '1.5px solid #fde68a', borderRadius: 8, padding: '8px', marginBottom: 8 }}>
            <div style={{ fontSize: 7.5, fontWeight: 800, color: '#d97706', marginBottom: 6, textAlign: 'center' }}>🔏 Xác nhận chữ ký số OTP</div>
            <div style={{ display: 'flex', gap: 4, justifyContent: 'center', marginBottom: 4 }}>
              {['3', '8', '4', '1', '—', '—'].map((d, i) => (
                <div key={i} style={{ width: 22, height: 26, borderRadius: 5, background: i < 4 ? '#fff7ed' : '#faf7f2', border: `1.5px solid ${i < 4 ? '#fed7aa' : '#e8e2d9'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 800, color: i < 4 ? '#d97706' : '#a8a29e' }}>{d}</div>
              ))}
            </div>
            <div style={{ fontSize: 6.5, color: '#92400e', textAlign: 'center' }}>Nhập OTP gửi qua SMS · Hết hạn sau 58s</div>
          </div>
          <div style={{ background: '#d97706', borderRadius: 8, padding: '10px', textAlign: 'center' }}>
            <span style={{ fontSize: 9, fontWeight: 800, color: '#fff' }}>🔏 Ký & Phát hành HĐGTGT</span>
          </div>
        </div>
      </Phone>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// ─────────────────────────────────────────────────────────────────────────────
// Screens 3-5 — wired to ErpScreens.tsx (pixel-faithful from TalkPOS source)
// TaxScreen      → TaxOverviewScreen.tsx + BangKeScreen.tsx + TaxDeclarationScreen.tsx
// PayrollScreen  → EmployeesScreen.tsx + EmployeeDetailScreen.tsx
// MuaHangScreen  → BuyIVRMode.tsx + BuyManualMode.tsx + taxRateService.ts
// CompanyActivationPhone → CompanyModeActivation.tsx
// ─────────────────────────────────────────────────────────────────────────────
function TaxScreen()     { return <TaxScreenReal /> }
function PayrollScreen() { return <PayrollScreenReal /> }
function CompanyActivationPhone() { return <CompanyActivationPhoneReal /> }

// ─────────────────────────────────────────────────────────────────────────────
// MuaHangScreen — BuyIVRMode.tsx + BuyManualMode.tsx
// Palette: T.* from payrollTheme.ts (cream #faf7f2, blue #1d4ed8, amber #d97706)
// BuyStatsBar: 3 cells + IVR toggle (blue when on)
// IVR: border #bfdbfe (blue), mic ring blue #2563eb, AI bubble #fffbeb/#fde68a
// Manual: catSelector card, item lines, pay chips TM/TK/Nợ, totalRow #1d4ed8
// ─────────────────────────────────────────────────────────────────────────────
function MuaHangScreen() {
  // tab state unused in static mockup
  return (
    <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', justifyContent: 'center', alignItems: 'flex-start' }}>

      {/* ── IVR Buy Mode — BuyIVRMode.tsx CONFIRMING state ── */}
      {/* bg T.cream #faf7f2, border CONFIRMING: #bfdbfe (blue) */}
      <Phone label="BuyIVRMode.tsx · Mua Hàng giọng nói">
        {/* BuyStatsBar — identical layout to StatsBar.tsx, IVR label blue */}
        <div style={{ background: '#fff', borderBottom: '1px solid #e8e2d9', display: 'flex', flexShrink: 0 }}>
          {[
            { l: 'ĐÃ CHI',    v: '−2.4M', c: '#dc2626' },
            { l: 'GIAO DỊCH', v: '7',     c: '#1d4ed8' },
            { l: 'GHI NỢ',   v: '—',     c: '#a8a29e' },
          ].map((s, i) => (
            <div key={s.l} style={{ flex: 1, paddingTop: 9, paddingBottom: 9, paddingLeft: 4, paddingRight: 4, textAlign: 'center', borderRight: i < 2 ? '1px solid #f0ebe3' : 'none' }}>
              <div style={{ fontSize: 5.5, fontWeight: 700, letterSpacing: 0.7, color: '#a8a29e', textTransform: 'uppercase', marginBottom: 2 }}>{s.l}</div>
              <div style={{ fontSize: 16, fontWeight: 800, letterSpacing: -0.3, color: s.c }}>{s.v}</div>
            </div>
          ))}
          {/* IVR toggle ON — blue #1d4ed8 (buy mode uses blue, sell uses red) */}
          <div style={{ width: 54, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2, paddingTop: 7, paddingBottom: 7 }}>
            <span style={{ fontSize: 5.5, fontWeight: 700, letterSpacing: 0.5, color: '#1d4ed8', textTransform: 'uppercase' }}>IVR</span>
            <div style={{ width: 34, height: 18, borderRadius: 9, background: '#1d4ed8', border: '1.5px solid #1d4ed8', display: 'flex', alignItems: 'center', padding: '0 2px', justifyContent: 'flex-end' }}>
              <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#fff', boxShadow: '0 1px 2px rgba(0,0,0,0.2)' }} />
            </div>
          </div>
        </div>

        {/* voiceZone CONFIRMING — borderColor #bfdbfe (blue), s.voiceZoneActive */}
        <div style={{ margin: '10px 10px 6px', background: '#fff', borderRadius: 14, border: '1.5px solid #bfdbfe', overflow: 'hidden' }}>
          <div style={{ padding: '14px 16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
            {/* micRing 88×88, arcFill blue #2563eb (buy mode), micListening #eff6ff */}
            <div style={{ width: 72, height: 72, borderRadius: '50%', border: '3.5px solid #2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#eff6ff', boxShadow: '0 0 0 6px rgba(191,219,254,0.2)' }}>
              <span style={{ fontSize: 26 }}>🎤</span>
            </div>
            <div style={{ fontSize: 10, fontWeight: 700, color: '#1d4ed8' }}>🔵 Đang nghe xác nhận…</div>
            <div style={{ background: '#f5f0e8', borderRadius: 16, border: '1px solid #e8e2d9', padding: '3px 10px' }}>
              <span style={{ fontSize: 8, fontWeight: 700, color: '#57534e' }}>🍽️ Chuyển sang Bán hàng</span>
            </div>
          </div>
          {/* AI bubble — bubbleAv: bg #fffbeb border #fde68a */}
          <div style={{ margin: '0 10px 10px', display: 'flex', gap: 7, alignItems: 'flex-start' }}>
            <div style={{ width: 28, height: 28, borderRadius: 14, background: '#fffbeb', border: '1.5px solid #fde68a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, flexShrink: 0 }}>🤖</div>
            <div style={{ flex: 1, background: '#fff', border: '1px solid #e8e2d9', borderTopRightRadius: 14, borderBottomLeftRadius: 14, borderBottomRightRadius: 14, padding: '8px 10px' }}>
              <div style={{ fontSize: 8, fontWeight: 700, color: '#a8a29e', letterSpacing: 0.5, textTransform: 'uppercase', marginBottom: 3 }}>Má hỏi:</div>
              <div style={{ fontSize: 10, fontWeight: 600, color: '#1c1917', lineHeight: 1.5, fontStyle: 'italic' }}>"5kg gạo 80K và 2L dầu ăn 45K, tiền mặt, tổng 490K — đúng không?"</div>
            </div>
          </div>
        </div>

        {/* MenuMatchCards — mc.row: borderLeft 5 solid, bg #fff, borderRadius 14 */}
        <div style={{ margin: '0 10px 6px', display: 'flex', flexDirection: 'column', gap: 5 }}>
          {[
            { e: '🌾', c: '#15803d', bg: '#f0fdf4', name: 'Gạo tẻ (nguyên liệu)', qty: '5 kg × 80K', price: '400K', cat: 'raw_food' },
            { e: '🫙', c: '#d97706', bg: '#fffbeb', name: 'Dầu ăn (nguyên liệu)', qty: '2 lít × 45K', price: '90K',  cat: 'dry_goods' },
          ].map(item => (
            <div key={item.name} style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#fff', borderRadius: 14, borderLeft: `5px solid ${item.c}`, paddingTop: 10, paddingBottom: 10, paddingLeft: 10, paddingRight: 10, boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}>
              {/* mc.icon: 44×44, borderRadius 12 */}
              <div style={{ width: 38, height: 38, borderRadius: 12, background: item.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>{item.e}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: '#1c1917' }}>{item.name}</div>
                <div style={{ fontSize: 8, color: '#a8a29e', marginTop: 1 }}>{item.cat} · {item.qty}</div>
              </div>
              {/* mc.qtyBadge */}
              <div style={{ background: item.c, borderRadius: 20, paddingLeft: 8, paddingRight: 8, paddingTop: 4, paddingBottom: 4 }}>
                <span style={{ fontSize: 10, fontWeight: 900, color: '#fff' }}>{item.price}</span>
              </div>
            </div>
          ))}
        </div>

        {/* confirmCard — borderRadius 20, border T.border, bg #fff, shadow */}
        <div style={{ margin: '0 10px 6px', background: '#fff', borderRadius: 20, border: '1.5px solid #e8e2d9', padding: 14, boxShadow: '0 3px 8px rgba(0,0,0,0.08)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
            <span style={{ fontSize: 10, fontWeight: 800, color: '#1c1917', letterSpacing: 0.3 }}>🧾 Xác nhận chi phí</span>
            <div style={{ alignItems: 'flex-end' }}>
              <div style={{ fontSize: 7, color: '#a8a29e', fontStyle: 'italic' }}>tự lưu 5s</div>
              <div style={{ width: 60, height: 4, background: '#f5f5f4', borderRadius: 2, marginTop: 2, overflow: 'hidden' }}>
                <div style={{ width: '55%', height: 4, background: '#d97706', borderRadius: 2 }} />
              </div>
            </div>
          </div>
          {/* confirmHero — bg #0f172a */}
          <div style={{ background: '#0f172a', borderRadius: 16, padding: '14px', textAlign: 'center', marginBottom: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <div style={{ fontSize: 36, fontWeight: 900, color: '#f1f5f9', letterSpacing: -1 }}>−490K</div>
            {/* payTM badge: bg #15803d */}
            <div style={{ background: '#15803d', borderRadius: 20, paddingLeft: 14, paddingRight: 14, paddingTop: 5, paddingBottom: 5 }}>
              <span style={{ fontSize: 11, fontWeight: 800, color: '#fff', letterSpacing: 0.5 }}>💵 Tiền mặt</span>
            </div>
          </div>
          {/* category badge — COGS label */}
          <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 8, padding: '6px 10px', display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontSize: 10 }}>📦</span>
            <div>
              <div style={{ fontSize: 8, fontWeight: 800, color: '#1d4ed8' }}>Chi phí COGS — Nguyên liệu</div>
              <div style={{ fontSize: 7, color: '#57534e' }}>Điều 6 NĐ 68 · Được trừ vào lợi nhuận PP2</div>
            </div>
          </div>
        </div>
      </Phone>

      {/* ── Manual Buy Mode — BuyManualMode.tsx ── */}
      {/* s.scroll bg T.cream, s.card bg T.card border T.border borderRadius 14 */}
      <Phone label="BuyManualMode.tsx · Nhập tay" gold>
        {/* BuyStatsBar manual */}
        <div style={{ background: '#fff', borderBottom: '1px solid #e8e2d9', display: 'flex' }}>
          {[
            { l: 'ĐÃ CHI',    v: '−2.4M', c: '#dc2626' },
            { l: 'GIAO DỊCH', v: '7',     c: '#1d4ed8' },
            { l: 'GHI NỢ',   v: '—',     c: '#a8a29e' },
          ].map((s, i) => (
            <div key={s.l} style={{ flex: 1, paddingTop: 9, paddingBottom: 9, paddingLeft: 4, paddingRight: 4, textAlign: 'center', borderRight: i < 2 ? '1px solid #f0ebe3' : 'none' }}>
              <div style={{ fontSize: 5.5, fontWeight: 700, letterSpacing: 0.7, color: '#a8a29e', textTransform: 'uppercase', marginBottom: 2 }}>{s.l}</div>
              <div style={{ fontSize: 16, fontWeight: 800, letterSpacing: -0.3, color: s.c }}>{s.v}</div>
            </div>
          ))}
          {/* IVR toggle OFF — FORM label */}
          <div style={{ width: 54, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2, paddingTop: 7, paddingBottom: 7 }}>
            <span style={{ fontSize: 5.5, fontWeight: 700, letterSpacing: 0.5, color: '#a8a29e', textTransform: 'uppercase' }}>FORM</span>
            <div style={{ width: 34, height: 18, borderRadius: 9, background: '#e7e5e4', border: '1.5px solid #e8e2d9', display: 'flex', alignItems: 'center', padding: '0 2px', justifyContent: 'flex-start' }}>
              <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#fff', boxShadow: '0 1px 2px rgba(0,0,0,0.2)' }} />
            </div>
          </div>
        </div>

        <div style={{ background: '#faf7f2', padding: 10, display: 'flex', flexDirection: 'column', gap: 8 }}>

          {/* catSelector — bg T.card border T.border borderRadius 14 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: '#fff', borderRadius: 14, border: '1px solid #e8e2d9', paddingLeft: 14, paddingRight: 14, paddingTop: 11, paddingBottom: 11 }}>
            <span style={{ fontSize: 20 }}>🌾</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#1c1917' }}>Nguyên liệu</div>
              <div style={{ fontSize: 9, color: '#a8a29e', marginTop: 1 }}>COGS · materials</div>
            </div>
            {/* txBadge txPurchase: bg #d1fae5 */}
            <div style={{ background: '#d1fae5', borderRadius: 6, paddingLeft: 7, paddingRight: 7, paddingTop: 3, paddingBottom: 3 }}>
              <span style={{ fontSize: 8, fontWeight: 800, color: '#57534e', letterSpacing: 0.5 }}>MUA HÀNG</span>
            </div>
          </div>

          {/* Items card — s.card */}
          <div style={{ background: '#fff', borderRadius: 14, border: '1px solid #e8e2d9', overflow: 'hidden' }}>
            {/* cardHdr — bg T.warmBg #f5f0e8 */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, paddingLeft: 14, paddingRight: 14, paddingTop: 10, paddingBottom: 10, background: '#f5f0e8', borderBottom: '1px solid #f0ebe3' }}>
              <span style={{ fontSize: 14 }}>📦</span>
              <span style={{ fontSize: 10, fontWeight: 700, color: '#57534e', letterSpacing: 1, textTransform: 'uppercase' }}>Danh sách hàng mua</span>
            </div>
            {/* itemRow — border-bottom T.borderSoft */}
            {[
              { name: 'Gạo tẻ', qty: '5', unit: 'kg', price: '80K', sub: '400K' },
              { name: 'Dầu ăn', qty: '2', unit: 'lít', price: '45K', sub: '90K' },
            ].map((item, i) => (
              <div key={item.name} style={{ padding: 10, borderBottom: '1px solid #f0ebe3' }}>
                {/* inp — bg T.warmBg #f5f0e8, borderRadius 8, border T.border */}
                <div style={{ background: '#f5f0e8', borderRadius: 8, border: '1px solid #e8e2d9', padding: '6px 10px', fontSize: 11, color: '#1c1917', fontWeight: 600, marginBottom: 5 }}>{item.name}</div>
                <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
                  <div style={{ width: 36, background: '#f5f0e8', borderRadius: 8, border: '1px solid #e8e2d9', padding: '5px', textAlign: 'center', fontSize: 11, color: '#1c1917', fontWeight: 700 }}>{item.qty}</div>
                  <div style={{ width: 40, background: '#f5f0e8', borderRadius: 8, border: '1px solid #e8e2d9', padding: '5px', textAlign: 'center', fontSize: 11, color: '#1c1917' }}>{item.unit}</div>
                  <div style={{ flex: 1, background: '#f5f0e8', borderRadius: 8, border: '1px solid #e8e2d9', padding: '5px 8px', fontSize: 11, color: '#1c1917' }}>{item.price}</div>
                  <div style={{ fontSize: 10, fontWeight: 600, color: '#1d4ed8', minWidth: 30, textAlign: 'right' }}>{item.sub}</div>
                  <span style={{ fontSize: 14, color: '#dc2626', padding: 2 }}>×</span>
                </div>
              </div>
            ))}
            {/* addItemBtn */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5, padding: 10 }}>
              <span style={{ fontSize: 12, color: '#1d4ed8' }}>+</span>
              <span style={{ fontSize: 11, color: '#1d4ed8', fontWeight: 600 }}>Thêm mặt hàng</span>
            </div>
          </div>

          {/* Seller row — sellerBtn: bg T.warmBg */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#f5f0e8', borderRadius: 9, paddingLeft: 12, paddingRight: 12, paddingTop: 10, paddingBottom: 10, border: '1px solid #e8e2d9' }}>
            <span style={{ fontSize: 13 }}>🏪</span>
            <span style={{ fontSize: 12, color: '#a8a29e', flex: 1 }}>Nhà cung cấp (tuỳ chọn)</span>
            {/* ocrBtn — bg #E6F1FB */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 3, background: '#E6F1FB', borderRadius: 8, paddingLeft: 9, paddingRight: 9, paddingTop: 5, paddingBottom: 5 }}>
              <span style={{ fontSize: 9, color: '#185FA5', fontWeight: 600 }}>📷 OCR</span>
            </div>
          </div>

          {/* Payment chips — payChip: borderRadius 10, border T.border, bg T.warmBg */}
          <div style={{ display: 'flex', gap: 6 }}>
            {[
              { pm: 'TM', label: '💵 Tiền mặt',     bg: '#f0fdf4', bd: '#bbf7d0', c: '#15803d', on: true },
              { pm: 'TK', label: '🏦 Chuyển khoản', bg: '#f5f0e8', bd: '#e8e2d9', c: '#57534e', on: false },
              { pm: 'No', label: '📒 Ghi nợ',       bg: '#f5f0e8', bd: '#e8e2d9', c: '#57534e', on: false },
            ].map(p => (
              <div key={p.pm} style={{ flex: 1, paddingTop: 9, paddingBottom: 9, alignItems: 'center', textAlign: 'center', borderRadius: 10, border: `1px solid ${p.bd}`, background: p.bg }}>
                <div style={{ fontSize: 9, color: p.c, fontWeight: p.on ? 700 : 500 }}>{p.label}</div>
              </div>
            ))}
          </div>

          {/* totalRow — bg T.card border T.border borderRadius 14, totalValue blue #1d4ed8 */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#fff', borderRadius: 14, border: '1px solid #e8e2d9', paddingLeft: 16, paddingRight: 16, paddingTop: 12, paddingBottom: 12 }}>
            <div>
              <div style={{ fontSize: 9, fontWeight: 700, color: '#a8a29e', letterSpacing: 1, textTransform: 'uppercase' }}>Tổng chi</div>
              <div style={{ fontSize: 20, fontWeight: 800, color: '#1d4ed8', letterSpacing: -0.5, marginTop: 2 }}>−490K</div>
            </div>
            {/* saveBtn — bg T.blue #1d4ed8, borderRadius 11 */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, background: '#1d4ed8', borderRadius: 11, paddingLeft: 18, paddingRight: 18, paddingTop: 11, paddingBottom: 11 }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>💾 Lưu</span>
            </div>
          </div>

        </div>
      </Phone>

    </div>
  )
}