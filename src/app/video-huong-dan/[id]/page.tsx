// src/app/video-huong-dan/[id]/page.tsx
// ─────────────────────────────────────────────────────────────────────────────
// Full-screen video player page — D-306.
//
// Mobile  (≤768px): viewport-filling portrait player, minimal chrome.
//                   No header, no footer competing for space.
// Desktop (>768px): centred 9:16 player (max 360px wide) + info sidebar.
//
// 9:16 format. <90s per video. YouTube embed.
// Font floor: 11px.
// ─────────────────────────────────────────────────────────────────────────────

import { notFound } from 'next/navigation'
import Link from 'next/link'
import PageShell from '@/components/PageShell'
import VideoChip from '@/components/VideoChip'
import { VIDEO_SERIES, findSeries, getYouTubeEmbed } from '@/data/videoSeries'

export function generateStaticParams() {
  return VIDEO_SERIES.map(s => ({ id: s.id }))
}

export async function generateMetadata({ params }: { params: { id: string } }) {
  const series = findSeries(params.id)
  if (!series) return {}
  return {
    title: `${series.title} — Má ơi Video Hướng dẫn`,
    description: series.desc,
  }
}

export default function VideoWatchPage({ params }: { params: { id: string } }) {
  const series = findSeries(params.id)
  if (!series) notFound()

  const embedUrl  = getYouTubeEmbed(series)
  const isReady   = !!embedUrl
  const idx       = VIDEO_SERIES.findIndex(s => s.id === series.id)
  const prev      = idx > 0 ? VIDEO_SERIES[idx - 1] : null
  const next      = idx < VIDEO_SERIES.length - 1 ? VIDEO_SERIES[idx + 1] : null

  return (
    // PageShell provides Navbar + Footer on desktop.
    // On mobile we override background to black so the player feels immersive.
    <PageShell>
      <div className="min-h-screen bg-black md:bg-[#fafaf9]">

        {/* ── Back bar ──────────────────────────────────────────────── */}
        <div className="flex items-center gap-2 px-4 py-3
                        bg-black/90 border-b border-white/10
                        md:bg-white md:border-[#e5e7eb]">
          <Link
            href="/video-huong-dan"
            className="flex items-center gap-1.5 transition-colors
                       text-white/70 hover:text-white
                       md:text-[#555] md:hover:text-[#111]"
            style={{ fontSize: '13px' }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M9 2.5L4.5 7L9 11.5" stroke="currentColor" strokeWidth="1.5"
                strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Video hướng dẫn
          </Link>
          <span className="text-white/25 md:text-[#ddd]" style={{ fontSize: '13px' }}>·</span>
          <span className="truncate text-white/50 md:text-[#999]" style={{ fontSize: '13px' }}>
            {series.number} · {series.title}
          </span>
        </div>

        {/* ── Layout: mobile=stack, desktop=row ─────────────────────── */}
        <div className="md:max-w-[980px] md:mx-auto md:px-6 md:py-10
                        md:flex md:items-start md:gap-10">

          {/* ── Portrait player ────────────────────────────────────── */}
          {/* Mobile: fills width, max-height = viewport minus back bar */}
          {/* Desktop: fixed 360px wide column                          */}
          <div className="w-full md:w-[360px] md:flex-shrink-0">
            <div
              className="relative w-full bg-black"
              style={{
                aspectRatio: '9/16',
                maxHeight: 'calc(100svh - 52px)',  // svh = small viewport height (mobile safe)
              }}
            >
              {isReady ? (
                <iframe
                  src={embedUrl!}
                  title={series.title}
                  className="absolute inset-0 w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  style={{ border: 'none' }}
                />
              ) : (
                /* ── Coming soon placeholder ─── */
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-8">
                  <div
                    className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl"
                    style={{ background: `${series.categoryColor}25` }}
                  >
                    {series.icon}
                  </div>
                  <div className="text-center">
                    <p className="text-white/40 mb-1" style={{ fontSize: '13px' }}>
                      Video đang được sản xuất
                    </p>
                    <p className="font-bold text-white/70" style={{ fontSize: '16px' }}>
                      Sắp ra mắt
                    </p>
                    <p className="text-white/30 mt-2" style={{ fontSize: '11px' }}>
                      {series.duration} · 9:16 · YouTube
                    </p>
                  </div>
                  <a
                    href="https://zalo.me/84412783132"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-2 bg-[#0F7B6C]
                               text-white font-bold rounded-xl px-5 py-2.5"
                    style={{ fontSize: '13px' }}
                  >
                    📹 Demo trực tiếp qua Zalo
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* ── Info panel ─────────────────────────────────────────── */}
          {/* Mobile: white card below the player                       */}
          {/* Desktop: sidebar, fills remaining space                   */}
          <div className="flex-1 bg-white md:bg-transparent
                          px-4 py-5 md:px-0 md:py-0">

            {/* Category + duration */}
            <div className="flex items-center gap-2 mb-3 flex-wrap">
              <span
                className="font-bold rounded-full px-2.5 py-0.5"
                style={{
                  fontSize: '11px',
                  color: series.categoryColor,
                  background: `${series.categoryColor}18`,
                  border: `1px solid ${series.categoryColor}30`,
                }}
              >
                {series.category}
              </span>
              <span className="text-[#bbb]" style={{ fontSize: '11px' }}>
                Chủ đề {series.number} · {series.duration}
              </span>
            </div>

            {/* Title */}
            <h1
              className="font-black text-[#111] leading-tight mb-2"
              style={{ fontSize: 'clamp(17px, 4vw, 22px)' }}
            >
              {series.title}
            </h1>

            {/* Desc */}
            <p className="text-[#777] font-light leading-relaxed mb-5" style={{ fontSize: '13px' }}>
              {series.desc}
            </p>

            <div className="border-t border-[#e5e7eb] mb-5" />

            {/* Prev / Next */}
            <div className="flex flex-col gap-2 mb-6">
              {prev && (
                <Link
                  href={`/video-huong-dan/${prev.id}`}
                  className="flex items-center gap-3 p-3 rounded-xl border border-[#e5e7eb]
                             hover:border-[#0F7B6C]/40 transition-colors group"
                >
                  <span className="text-[#bbb] group-hover:text-[#0F7B6C] transition-colors"
                    style={{ fontSize: '13px' }}>←</span>
                  <div>
                    <p className="text-[#bbb]" style={{ fontSize: '11px' }}>Video trước</p>
                    <p className="font-bold text-[#333] group-hover:text-[#0F7B6C] transition-colors"
                      style={{ fontSize: '13px' }}>
                      {prev.number} · {prev.title}
                    </p>
                  </div>
                </Link>
              )}
              {next && (
                <Link
                  href={`/video-huong-dan/${next.id}`}
                  className="flex items-center gap-3 p-3 rounded-xl border border-[#e5e7eb]
                             hover:border-[#0F7B6C]/40 transition-colors group"
                >
                  <div className="flex-1">
                    <p className="text-[#bbb]" style={{ fontSize: '11px' }}>Video tiếp theo</p>
                    <p className="font-bold text-[#333] group-hover:text-[#0F7B6C] transition-colors"
                      style={{ fontSize: '13px' }}>
                      {next.number} · {next.title}
                    </p>
                  </div>
                  <span className="text-[#bbb] group-hover:text-[#0F7B6C] transition-colors"
                    style={{ fontSize: '13px' }}>→</span>
                </Link>
              )}
            </div>

            {/* Zalo CTA */}
            <div className="p-4 rounded-xl bg-[#f3f4f6] text-center">
              <p className="text-[#555] mb-3" style={{ fontSize: '12px' }}>
                Cần hướng dẫn trực tiếp?
              </p>
              <a
                href="https://zalo.me/84412783132"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#0F7B6C]
                           text-white font-bold rounded-lg px-5 py-2"
                style={{ fontSize: '13px' }}
              >
                📹 Zalo Video Call
              </a>
            </div>

            {/* All videos link */}
            <div className="mt-4 text-center">
              <VideoChip seriesId={next?.id ?? prev?.id ?? 'ledger'}
                label="Xem tất cả video hướng dẫn →"
                className="justify-center" />
            </div>

          </div>
        </div>
      </div>
    </PageShell>
  )
}