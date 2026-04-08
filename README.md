# Má ơi (MAOI) — Next.js 14 Website

## Stack
- Next.js 14 (App Router, static export)
- TypeScript
- Tailwind CSS
- Be Vietnam Pro + Instrument Serif (Google Fonts)

## Brand colours
| Token | Value | Use |
|---|---|---|
| Green | `#0F7B6C` | Primary brand, CTAs, links |
| Green dark | `#0a5c51` | Hover states |
| Green light | `#e8f5f3` | Backgrounds, pills |
| Orange | `#F59E0B` | Accent, warnings |
| Background | `#fafaf9` | Page bg |
| Text | `#1a1a1a` | Body text |

## Deploy to maoi.antifake.vn
```bash
npm install
npm run build   # outputs to /out
```
Upload `/out` to Cloudflare Pages or Netlify. Set custom domain to `maoi.antifake.vn`.

## New components (MAOI additions)
- `src/components/Hero.tsx` — light theme, cycling voice demo
- `src/components/DayStory.tsx` — interactive day stepper (replaces competitor table)
- `src/components/IndustryTabs.tsx` — 4 industry device diagrams with tabs
- `src/components/DeviceEcosystem.tsx` — device grid + hardware cost comparison

## Before going live
- [ ] Replace `href="#"` in CtaBanner with real App Store / Google Play URLs
- [ ] Add real OG image to `public/images/og-image.jpg`
- [ ] Update blog posts in `src/data/blog-posts.json` for MAOI brand
- [ ] Test on mobile (iPhone SE + Android low-end)

## App Store links (when live)
```ts
// src/lib/constants.ts  — create this file
export const APP_STORE_URL   = 'https://apps.apple.com/app/...'
export const PLAY_STORE_URL  = 'https://play.google.com/store/apps/details?id=...'
```
