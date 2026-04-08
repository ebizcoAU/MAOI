import Link from 'next/link'

const cols = [
  { title: 'Sản phẩm', links: [
    { label: 'Tính năng',           href: '/tinh-nang' },
    { label: 'MAOI ERP — Doanh Nghiệp', href: '/erp' },
    { label: 'Bảng giá',            href: '/bang-gia' },
    { label: 'Lịch sử cập nhật',    href: '/lich-su-cap-nhat' },
    { label: 'Lộ trình phát triển', href: '/lo-trinh' },
    { label: 'Blog',                href: '/blog' },
  ]},
  { title: 'Hỗ trợ', links: [
    { label: 'Trung tâm trợ giúp',  href: '/tro-giup' },
    { label: 'Video hướng dẫn',     href: '/video-huong-dan' },
    { label: 'Tình trạng hệ thống', href: '/tinh-trang-he-thong' },
    { label: 'Liên hệ',             href: '/lien-he' },
  ]},
  { title: 'Pháp lý', links: [
    { label: 'Chính sách bảo mật', href: '/chinh-sach-bao-mat' },
    { label: 'Điều khoản sử dụng', href: '/dieu-khoan' },
    { label: 'Luật thuế 2026',     href: '/luat-thue-2026' },
    { label: 'ABN: 44 091 466 858',href: '#' },
  ]},
]

export default function Footer() {
  return (
    <footer className="bg-[#111] text-white">
      <div className="grid md:grid-cols-4 gap-10 px-page py-12">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-7 h-7 bg-[#0F7B6C] rounded-md flex items-center justify-center text-white text-[12px] font-black">MÁ</div>
            <span className="font-sans font-black text-[15px] text-white">Má ơi <span className="text-[#0F7B6C]">MAOI</span></span>
          </div>
          <p className="text-[0.95rem] text-[#6b7280] leading-relaxed max-w-[240px] font-light mb-4">
            Hệ điều hành cho doanh nghiệp nhỏ Việt Nam. Bán hàng giọng nói · Thuế 2026 · Offline 100%.
          </p>
          <div className="space-y-1.5">
            <a href="https://zalo.me/84412783132" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 text-[0.8rem] text-[#555] hover:text-white transition-colors">
              💬 Zalo / WhatsApp: +61 412 783 132
            </a>
            <a href="tel:+84328160528"
              className="flex items-center gap-2 text-[0.8rem] text-[#555] hover:text-white transition-colors">
              📞 VN: +84 328 160 528
            </a>
            <a href="mailto:ebizco.vn@gmail.com"
              className="flex items-center gap-2 text-[0.8rem] text-[#555] hover:text-white transition-colors">
              ✉️ ebizco.vn@gmail.com
            </a>
          </div>
        </div>
        {cols.map((col) => (
          <div key={col.title}>
            <div className="text-[0.8rem] font-bold tracking-[0.08em] uppercase text-[#555] mb-4">{col.title}</div>
            <ul className="space-y-2.5">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-[0.875rem] text-[#555] hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/[0.08] px-page py-5 flex flex-wrap justify-between gap-2 text-[0.8rem] text-[#444]">
        <span>© 2026 Má ơi (MAOI) — Sản phẩm của <a href="https://ebizco.com.au" target="_blank" rel="noopener noreferrer" className="hover:text-[#888] transition-colors">Ebizco Australia Pty Ltd</a> (ABN 44 091 466 858).</span>
        <span>Làm với ❤️ cho tiểu thương Việt Nam 🇻🇳</span>
      </div>
    </footer>
  )
}