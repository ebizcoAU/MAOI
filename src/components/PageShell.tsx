import Navbar from './Navbar'
import Footer from './Footer'

export default function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="pt-[60px] min-h-screen bg-[#fafaf9] text-[#1a1a1a]">
        {children}
      </main>
      <Footer />
    </>
  )
}
