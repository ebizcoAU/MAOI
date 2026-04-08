export default function ErpCompliance() {
  return (
    <section className="py-section-half px-page bg-white">
      <div className="max-w-[1100px] mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center reveal">
          <div>
            <p className="text-[0.7rem] font-black tracking-[0.14em] uppercase text-[#0F7B6C] mb-3">
              Tuân thủ pháp lý
            </p>
            <h2 className="font-sans font-black text-[clamp(1.8rem,3vw,2.6rem)] tracking-tight leading-tight mb-5">
              Xây dựng đúng luật —<br />
              <span className="text-[#0F7B6C]">từ ngày đầu tiên.</span>
            </h2>
            <p className="text-[#6b7280] font-light leading-relaxed mb-6">
              MAOI ERP tích hợp sẵn mọi yêu cầu pháp lý hiện hành cho doanh nghiệp Việt Nam.
              Không cần cập nhật thủ công khi luật thay đổi — hệ thống tự cập nhật.
            </p>

            <div className="space-y-3">
              {[
                { law: 'NQ 198/2025/QH15', desc: 'Nâng ngưỡng miễn thuế 500 triệu, miễn TNDN 3 năm khi chuyển DN', color: '#0F7B6C' },
                { law: 'NĐ 68/2026', desc: 'Phương pháp khoán và lợi nhuận thực cho HKD', color: '#d97706' },
                { law: 'NĐ 70/2025', desc: 'Bắt buộc HĐTĐT từ MTT cho HKD doanh thu 1-3 tỷ', color: '#E8381A' },
                { law: 'TT 78/2021/TT-BTC', desc: 'Chuẩn hóa đơn điện tử — MAOI tích hợp đầy đủ', color: '#2563eb' },
                { law: 'TT133 / TT200', desc: 'Chế độ kế toán doanh nghiệp vừa và nhỏ / lớn', color: '#7c3aed' },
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

          {/* TVAN partner + compliance badges */}
          <div className="space-y-4">
            {/* TVAN card */}
            <div className="bg-[#f0fdf9] border border-[#c5e8e3] rounded-2xl p-6">
              <div className="text-[0.7rem] font-black tracking-widest uppercase text-[#0F7B6C] mb-3">
                Đối tác TVAN
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#0F7B6C]/10 border border-[#0F7B6C]/20 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                  🏦
                </div>
                <div>
                  <div className="font-bold text-[0.95rem] mb-1">EasyInvoice (Softdreams)</div>
                  <p className="text-[0.8rem] text-[#6b7280] leading-relaxed mb-2">
                    TVAN được cấp phép, không có sản phẩm POS cạnh tranh. Đối tác bình đẳng —
                    volume MAOI là doanh thu của họ.
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {['Cấp phép GDT', 'Không xung đột', 'Tích hợp sẵn', 'Linh hoạt'].map((t) => (
                      <span key={t} className="text-[0.68rem] font-bold bg-[#0F7B6C]/10 text-[#0F7B6C] border border-[#0F7B6C]/20 px-2 py-0.5 rounded-full">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Why not MISA */}
            <div className="bg-[#fff5f5] border border-[#fecaca] rounded-2xl p-5">
              <div className="text-[0.7rem] font-black tracking-widest uppercase text-[#dc2626] mb-3">
                Tại sao không phải MISA / Viettel / FPT?
              </div>
              <div className="space-y-2">
                {[
                  ['MISA meInvoice', 'Cạnh tranh trực tiếp với MAOI — có thể thay đổi API bất kỳ lúc nào'],
                  ['Viettel S-Invoice', 'Tập đoàn lớn — không ưu tiên SME, quyết định chậm'],
                  ['FPT eINV', 'Không phản hồi, không ưu tiên phân khúc HKD nhỏ'],
                ].map(([name, reason]) => (
                  <div key={name as string} className="flex items-start gap-2.5">
                    <span className="text-[#dc2626] font-bold text-[0.7rem] flex-shrink-0 mt-0.5">✗</span>
                    <div>
                      <span className="text-[0.78rem] font-bold text-[#1c1917]">{name}:</span>{' '}
                      <span className="text-[0.78rem] text-[#7f1d1d]">{reason}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* eSign info */}
            <div className="bg-[#fffbeb] border border-[#fde68a] rounded-2xl p-5">
              <div className="text-[0.7rem] font-black tracking-widest uppercase text-[#d97706] mb-3">
                Chữ ký số — thực tế doanh nghiệp VN
              </div>
              <div className="space-y-2 text-[0.8rem] text-[#92400e]">
                <p>
                  <span className="font-bold text-[#1c1917]">Dưới 3 tỷ:</span>{' '}
                  Không muốn dùng USB token phức tạp. MAOI giải quyết bằng{' '}
                  <strong className="text-[#d97706]">OTP eSign</strong> — xác nhận qua điện thoại 30 giây.
                </p>
                <p>
                  <span className="font-bold text-[#1c1917]">Trên 3 tỷ (Công ty):</span>{' '}
                  Bắt buộc chữ ký số. MAOI hỗ trợ cả{' '}
                  <strong className="text-[#d97706]">OTP Cloud CA</strong> lẫn{' '}
                  <strong className="text-[#d97706]">USB Token</strong>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
