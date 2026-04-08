'use client'
// components/VideoCard.tsx
// ─────────────────────────────────────────────────────────────────────────────
// Portrait 9:16 video card for TalkPOS / Má ơi training videos.
// Format: 9:16 portrait, <90 seconds, YouTube hosted.
// Font floor: 11px minimum — enforced via inline style throughout.
//
// Tapping always navigates to /video-huong-dan/[id].
// That page handles mobile (full-screen) vs desktop (sidebar layout).
// ─────────────────────────────────────────────────────────────────────────────

import Link from 'next/link'
import type { VideoSeries } from '@/data/videoSeries'

interface VideoCardProps {
  series: VideoSeries
}

export default function VideoCard({ series }: VideoCardProps) {
  const isAvailable = !!series.youtube_id
  const watchUrl = `/video-huong-dan/${series.id}`

  const card = (
    <div
      className={[
        'group rounded-2xl overflow-hidden border bg-white transition-all duration-200',
        isAvailable
          ? 'border-[#e5e7eb] hover:border-[#0F7B6C]/40 hover:-translate-y-1 cursor-pointer'
          : 'border-[#e5e7eb] opacity-75 cursor-default',
      ].join(' ')}
    >
      {/* ── Thumbnail — strict 9:16 portrait ─────────────────────────── */}
      <div className="relative bg-[#0d0d0d] overflow-hidden w-full" style={{ aspectRatio: '9/16' }}>

        {/* Colour glow */}
        <div
          className="absolute inset-0"
          style={{ background: `radial-gradient(circle at 50% 65%, ${series.categoryColor}40, transparent 68%)` }}
        />

        {/* Number badge — top left */}
        <div className="absolute top-3 left-3 z-10">
          <span
            className="font-black text-white px-2 py-0.5 rounded-full"
            style={{ fontSize: '11px', background: series.categoryColor }}
          >
            {series.number}
          </span>
        </div>

        {/* Coming soon — top right (only when unavailable) */}
        {!isAvailable && (
          <div className="absolute top-3 right-3 z-10 bg-black/60 text-white/70 rounded px-1.5 py-0.5"
            style={{ fontSize: '11px' }}>
            Sắp có
          </div>
        )}

        {/* Duration — bottom right */}
        <div className="absolute bottom-3 right-3 z-10 bg-black/60 text-white rounded px-1.5 py-0.5 font-semibold"
          style={{ fontSize: '11px' }}>
          {series.duration}
        </div>

        {/* Icon centred */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span style={{ fontSize: 44 }}>{series.icon}</span>
        </div>

        {/* Play overlay — available only */}
        {isAvailable && (
          <div className="absolute inset-0 flex items-center justify-center
                          opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <div className="w-12 h-12 rounded-full bg-[#0F7B6C]/90 flex items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <polygon points="5,2 16,9 5,16" fill="white" />
              </svg>
            </div>
          </div>
        )}
      </div>

      {/* ── Info ─────────────────────────────────────────────────────── */}
      <div className="p-3 flex flex-col gap-1.5">
        <span
          className="inline-flex items-center rounded-full px-2 py-0.5 font-bold w-fit"
          style={{
            fontSize: '11px',
            color: series.categoryColor,
            background: `${series.categoryColor}18`,
            border: `1px solid ${series.categoryColor}30`,
          }}
        >
          {series.category}
        </span>
        <p
          className="font-bold leading-snug group-hover:text-[#0F7B6C] transition-colors"
          style={{ fontSize: '12px' }}
        >
          {series.title}
        </p>
        <p className="text-[#9ca3af] font-light leading-relaxed line-clamp-2" style={{ fontSize: '11px' }}>
          {series.desc}
        </p>
      </div>
    </div>
  )

  if (!isAvailable) return card

  return (
    <Link href={watchUrl} className="block">
      {card}
    </Link>
  )
}