// src/app/page.tsx
// ─────────────────────────────────────────────────────────────────────────────
// Desktop: full 11-section experience (WHY → HOW → PROOF → PRICE → FEATURES → DETAIL)
// Mobile:  same components, each collapses to mobile-first layout via Tailwind breakpoints
//          — NO separate route needed. AU architecture: one codebase, responsive.
//
// Section order (outcome-first, AU philosophy):
//   Hero → TheProblem → HowItWorks → DayStory → Testimonials → Pricing
//   → Features → Ledger → TaxCalculator → OfflineFirst → CtaBanner
//
// Deep-detail sections (EInvoice, Payroll, etc.) live on /tinh-nang and /erp
// ─────────────────────────────────────────────────────────────────────────────
import Navbar          from '@/components/Navbar'
import Hero            from '@/components/Hero'
import TheProblem      from '@/components/TheProblem'
import HowItWorks      from '@/components/HowItWorks'
import DayStory        from '@/components/DayStory'
import Testimonials    from '@/components/Testimonials'
import Pricing         from '@/components/Pricing'
import AIRevenue       from '@/components/AIRevenue'
import Features        from '@/components/Features'
import Ledger          from '@/components/Ledger'
import VoiceSection    from '@/components/VoiceSection'
import IndustryTabs    from '@/components/IndustryTabs'
import KitchenDisplay  from '@/components/KitchenDisplay'
import DeviceEcosystem from '@/components/DeviceEcosystem'
import TaxCalculator   from '@/components/TaxCalculator'
import OfflineFirst    from '@/components/OfflineFirst'
import CtaBanner       from '@/components/CtaBanner'
import Footer          from '@/components/Footer'
import ScrollReveal    from '@/components/ScrollReveal'

export default function Home() {
  return (
    <>
      <ScrollReveal />
      <Navbar />
      <main>
        {/* ── ABOVE THE FOLD — every visitor sees this ── */}
        <Hero />
        <TheProblem />
        <HowItWorks />

        {/* ── THE STORY — show don't tell ── */}
        <DayStory />

        {/* ── PROOF + PRICE — before deep features ── */}
        <Testimonials />
        <Pricing />
        <AIRevenue />

        {/* ── FEATURES — for visitors who want more ── */}
        <Features />
        <Ledger />
        <VoiceSection />

        {/* ── DEEP DETAIL — desktop readers, high intent ──
            On mobile these collapse to single-column summaries */}
        <IndustryTabs />
        <KitchenDisplay />
        <DeviceEcosystem />
        <TaxCalculator />
        <OfflineFirst />

        {/* ── GET IT ── */}
        <CtaBanner />
      </main>
      <Footer />
    </>
  )
}