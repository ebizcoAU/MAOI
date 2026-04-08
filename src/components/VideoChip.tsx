'use client'
// components/VideoChip.tsx
// ─────────────────────────────────────────────────────────────────────────────
// Small inline chip linking to a relevant training video from any feature page.
// Placed contextually under feature descriptions per D-307.
//
// Usage:
//   <VideoChip seriesId="banhang" />
//   <VideoChip seriesId="ledger" label="Xem video sổ sách" />
//
// States:
//   Available   — active teal link with play icon
//   Unavailable — greyed out, non-clickable, "Sắp có" pill
//
// Font floor: 11px.
// ─────────────────────────────────────────────────────────────────────────────

import Link from 'next/link'
import { findSeries } from '@/data/videoSeries'

interface VideoChipProps {
  seriesId: string
  label?: string
  className?: string
}

export default function VideoChip({ seriesId, label, className = '' }: VideoChipProps) {
  const series = findSeries(seriesId)
  if (!series) return null

  const isAvailable = !!series.youtube_id
  const displayLabel = label ?? `Video ${series.number} · ${series.title}`

  if (!isAvailable) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 text-[#bbb] ${className}`}
        style={{ fontSize: '11px' }}
      >
        <span className="w-4 h-4 rounded-full bg-[#f0f0f0] flex items-center justify-center flex-shrink-0">
          <svg width="7" height="7" viewBox="0 0 7 7" fill="none">
            <polygon points="2,1 6,3.5 2,6" fill="#ccc" />
          </svg>
        </span>
        <span>{displayLabel}</span>
        <span className="bg-[#f3f4f6] text-[#bbb] rounded px-1.5 py-0.5" style={{ fontSize: '11px' }}>
          Sắp có
        </span>
      </span>
    )
  }

  return (
    <Link
      href={`/video-huong-dan/${series.id}`}
      className={`inline-flex items-center gap-1.5 hover:opacity-80 transition-opacity ${className}`}
      style={{ fontSize: '11px', fontWeight: 500, color: '#0F7B6C' }}
    >
      <span
        className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0"
        style={{ background: `${series.categoryColor}20` }}
      >
        <svg width="7" height="7" viewBox="0 0 7 7" fill="none">
          <polygon points="2,1 6,3.5 2,6" fill={series.categoryColor} />
        </svg>
      </span>
      <span>{displayLabel}</span>
    </Link>
  )
}