// src/app/video-huong-dan/page.tsx
// ─────────────────────────────────────────────────────────────────────────────
// Training video listing page.
// 10 series, portrait 9:16 cards, < 90s per video.
// Font floor: 11px enforced in VideoCard / VideoChip components.
// ─────────────────────────────────────────────────────────────────────────────

import PageShell from '@/components/PageShell'
import VideoCard from '@/components/VideoCard'
import { VIDEO_SERIES } from '@/data/videoSeries'

export default function VideoPage() {
  const featured = VIDEO_SERIES[0]
  const rest = VIDEO_SERIES.slice(1)

  const available  = VIDEO_SERIES.filter(s => !!s.youtube_id).length
  const total      = VIDEO_SERIES.length

  return (
    <PageShell>
      {/* Hero */}
      <section className="px-page py-16 bg-white border-b border-[#e5e7eb]">
        <div className="max-w-[1100px] mx-auto">
          <p className="text-xs font-bold tracking-[0.13em] uppercase text-[#0F7B6C] mb-3">Hỗ trợ</p>
          <h1 className="font-sans font-black text-[clamp(2rem,4vw,3.5rem)] tracking-tight leading-tight mb-4">
            Video hướng dẫn
          </h1>
          <p className="text-[#9ca3af] font-light text-lg max-w-xl mb-6">
            10 chủ đề · mỗi video dưới 90 giây · định dạng 9:16 cho điện thoại.
            Bật âm thanh và xem toàn màn hình để có trải nghiệm tốt nhất.
          </p>
          <div className="flex flex-wrap gap-8">
            {[
              [String(total), 'Chủ đề'],
              ['< 90 giây', 'Mỗi video'],
              [available > 0 ? String(available) : 'Sắp có', 'Video sẵn sàng'],
            ].map(([v, l]) => (
              <div key={l}>
                <span className="font-black text-2xl text-[#111]">{v}</span>
                <span className="text-[#9ca3af] font-light ml-2" style={{ fontSize: '13px' }}>{l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-page pt-14 pb-16 max-w-[1100px] mx-auto">

        {/* Featured — Topic 01 — wider portrait card */}
        <p className="font-bold tracking-[0.13em] uppercase text-[#9ca3af] mb-5"
          style={{ fontSize: '11px' }}>
          Bắt đầu tại đây
        </p>
        <div className="mb-12 max-w-xs">
          <VideoCard series={featured} />
        </div>

        {/* All topics — 2-col on mobile, 3-col → 5-col on desktop for portrait cards */}
        <p className="font-bold tracking-[0.13em] uppercase text-[#9ca3af] mb-5"
          style={{ fontSize: '11px' }}>
          Tất cả chủ đề
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {rest.map(s => (
            <VideoCard key={s.id} series={s} />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-14 bg-white border border-[#e5e7eb] rounded-2xl p-7 text-center">
          <p className="font-bold mb-2">Cần hướng dẫn trực tiếp?</p>
          <p className="text-[#9ca3af] font-light mb-5" style={{ fontSize: '13px' }}>
            Đội hỗ trợ Má ơi có thể demo trực tiếp qua Zalo Video Call.
          </p>
          <a
            href="https://zalo.me/84412783132"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#0F7B6C] text-white font-bold px-7 py-3 rounded-lg hover:opacity-90 transition-all"
          >
            📹 Đặt lịch demo Zalo Video
          </a>
        </div>
      </section>
    </PageShell>
  )
}