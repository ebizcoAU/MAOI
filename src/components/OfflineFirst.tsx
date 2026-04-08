import VideoChip from './VideoChip'
// src/components/OfflineFirst.tsx
const syncSteps = [
  { icon: '📱', label: 'Giao dịch trên điện thoại', sub: 'SQLite local — tức thì', color: '#E8381A' },
  { icon: '📦', label: 'Hàng chờ đồng bộ', sub: 'Lưu khi mất mạng', color: '#F5A623' },
  { icon: '🌐', label: 'Có WiFi/4G', sub: 'Tự đồng bộ nền', color: '#1DB954' },
  { icon: '☁️', label: 'Nexus Cloud', sub: 'Backup an toàn', color: '#6496ff' },
]

export default function OfflineFirst() {
  return (
    <section id="offline" className="py-section-half px-page bg-[#fafaf9]">
      <div className="max-w-[1100px] mx-auto">
        <div className="text-center max-w-[580px] mx-auto reveal mb-14">
          <p className="text-xs font-bold tracking-[0.13em] uppercase text-[#0F7B6C] mb-3">Kiến trúc Offline-first</p>
          <h2 className="font-sans font-black text-[clamp(2rem,3.5vw,3rem)] tracking-tight leading-tight mb-4">
            Hoạt động 100% khi<br /><span className="text-[#1DB954]">không có internet</span>
          </h2>
          <p className="text-[#6b7280] font-light leading-relaxed">
            Dữ liệu lưu trực tiếp trên điện thoại — chợ không có sóng, vùng sâu vùng xa, hay cúp mạng đột xuất đều không ảnh hưởng.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center reveal">
          {/* Sync flow diagram */}
          <div>
            <div className="bg-white border border-[#e5e7eb] rounded-2xl p-6 mb-6">
              <div className="text-[0.8rem] font-bold text-[#9ca3af] uppercase tracking-wide mb-5">Luồng đồng bộ dữ liệu</div>
              <div className="relative">
                {syncSteps.map((s, i) => (
                  <div key={s.label}>
                    <div className="flex items-center gap-4">
                      <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0 border"
                        style={{ background: `${s.color}15`, borderColor: `${s.color}30` }}>
                        {s.icon}
                      </div>
                      <div className="flex-1">
                        <div className="font-bold text-[1.05rem]">{s.label}</div>
                        <div className="text-[0.8rem] text-[#9ca3af]">{s.sub}</div>
                      </div>
                      <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: s.color }} />
                    </div>
                    {i < syncSteps.length - 1 && (
                      <div className="ml-[22px] w-px h-5 bg-[#e5e7eb] my-1" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Edge server card */}
            <div className="bg-white border border-[#F5A623]/25 rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#F5A623]/10 border border-[#F5A623]/25 flex items-center justify-center text-2xl flex-shrink-0">
                  🖥️
                </div>
                <div>
                  <div className="font-sans font-black text-[1rem] mb-1.5">Edge Server (Gói Doanh nghiệp)</div>
                  <p className="text-[1rem] text-[#6b7280] leading-relaxed mb-3">
                    Thiết bị Android mini lắp tại cơ sở. Kết nối Nexus Cloud khi có mạng — hoạt động standalone khi mất kết nối. Đồng bộ tối đa 32 thiết bị trong cùng mạng nội bộ.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['Standalone khi mất mạng', 'Sync 32 thiết bị LAN', 'Kết nối Nexus Cloud', 'Backup tự động'].map(t => (
                      <span key={t} className="text-[0.8rem] font-bold text-[#d97706] bg-[#F5A623]/10 border border-[#F5A623]/20 px-2 py-0.5 rounded-full">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right — specs */}
          <div className="space-y-4">
            {[
              { icon: '🗄️', color: '#E8381A', title: 'Dữ liệu trên thiết bị', desc: 'Các bảng dữ liệu đầy đủ — giao dịch, sổ sách, công nợ, nhân viên. Không cần kết nối server để hoạt động.' },
              { icon: '🔄', color: '#1DB954', title: 'Đồng bộ nền tự động', desc: 'Khi có WiFi/4G, app tự đẩy dữ liệu lên Nexus. Hàng chờ không bị mất dù tắt app hay hết pin.' },
              { icon: '🔒', color: '#6496ff', title: 'Dữ liệu riêng tư 100%', desc: 'Dữ liệu kinh doanh của bạn chỉ lưu trên thiết bị bạn. Hổ trợ xuất dữ liệu dạng CSV.' },
              { icon: '💾', color: '#F5A623', title: 'Khôi phục sau sự cố', desc: 'Nếu mất điện thoại, khôi phục toàn bộ dữ liệu từ cloud backup chỉ bằng số điện thoại và CCCD.' },
            ].map(f => (
              <div key={f.title} className="flex gap-4 bg-white border border-[#e5e7eb] rounded-2xl p-5">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0 border"
                  style={{ background: `${f.color}15`, borderColor: `${f.color}30` }}>
                  {f.icon}
                </div>
                <div>
                  <div className="font-bold text-[1.05rem] mb-1">{f.title}</div>
                  <p className="text-[1rem] text-[#6b7280] font-light leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* D-307 — training video link */}
      <div className="flex justify-center mt-8">
        <VideoChip seriesId="backup" label="Video hướng dẫn · Sao lưu & Khôi phục" />
      </div>
    </section>
  )
}