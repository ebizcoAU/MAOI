import Link from 'next/link'
import { notFound } from 'next/navigation'
import PageShell from '@/components/PageShell'
import posts from '@/data/blog-posts.json'

type ContentBlock = { type: string; text: string }

function formatDate(d: string) {
  const [y, m, day] = d.split('-')
  const months = ['', 'Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6',
    'Tháng 7', 'Tháng 8', 'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12']
  return `${day} ${months[parseInt(m)]}, ${y}`
}

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }))
}

export default function BlogPost({ params }: { params: { slug: string } }) {
  const post = posts.find((p) => p.slug === params.slug)
  if (!post) notFound()

  const others = posts.filter((p) => p.slug !== post.slug).slice(0, 3)

  return (
    <PageShell>
      <article className="px-page py-16 max-w-[780px] mx-auto">
        {/* Back */}
        <Link href="/blog" className="inline-flex items-center gap-2 text-[#9ca3af] text-sm hover:text-[#1a1a1a] transition-colors mb-10">
          ← Quay lại Blog
        </Link>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <span className="text-[0.68rem] font-bold px-2.5 py-1 rounded-full border"
            style={{ color: post.categoryColor, borderColor: `${post.categoryColor}40`, background: `${post.categoryColor}12` }}>
            {post.category}
          </span>
          <span className="text-xs text-[#555]">{formatDate(post.date)}</span>
          <span className="text-xs text-[#555]">·</span>
          <span className="text-xs text-[#555]">🕐 {post.readTime}</span>
        </div>

        {/* Title */}
        <h1 className="font-sans font-black text-[clamp(1.8rem,3.5vw,2.8rem)] tracking-tight leading-tight mb-5">
          {post.title}
        </h1>
        <p className="text-[#9ca3af] text-lg font-light leading-relaxed mb-10 pb-10 border-b border-[#e5e7eb]">
          {post.excerpt}
        </p>

        {/* Body */}
        <div className="prose-custom space-y-6">
          {(post.content as ContentBlock[]).map((block, i) => {
            if (block.type === 'h2') return (
              <h2 key={i} className="font-sans font-black text-[1.4rem] tracking-tight mt-10 mb-2 text-[#1a1a1a]">
                {block.text}
              </h2>
            )
            return (
              <p key={i} className="text-[#6b7280] leading-relaxed font-light text-[0.98rem]">
                {block.text}
              </p>
            )
          })}
        </div>

        {/* CTA */}
        <div className="mt-14 bg-white border border-[#E8381A]/25 rounded-2xl p-7 text-center">
          <p className="font-sans font-black text-xl mb-2">Dùng thử TalkPOS miễn phí</p>
          <p className="text-[#9ca3af] text-sm font-light mb-5">Cài đặt trong 5 phút. Không cần thẻ tín dụng.</p>
          <Link href="/#pricing"
            className="inline-flex items-center gap-2 bg-[#0F7B6C] text-white font-bold px-7 py-3 rounded-lg
                       hover:opacity-90 hover:-translate-y-0.5 transition-all">
            🎤 Bắt đầu miễn phí 14 ngày
          </Link>
        </div>
      </article>

      {/* More posts */}
      {others.length > 0 && (
        <section className="px-page pb-20 max-w-[1100px] mx-auto">
          <h3 className="font-sans font-black text-xl mb-6 border-t border-[#e5e7eb] pt-12">Bài viết khác</h3>
          <div className="grid md:grid-cols-3 gap-5">
            {others.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="group block">
                <div className="bg-white border border-[#e5e7eb] rounded-2xl p-5
                                hover:border-[#E8381A]/35 transition-all duration-200 relative overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#E8381A] to-transparent
                                  opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="text-[0.62rem] font-bold px-2 py-0.5 rounded-full border inline-block mb-3"
                    style={{ color: p.categoryColor, borderColor: `${p.categoryColor}40`, background: `${p.categoryColor}12` }}>
                    {p.category}
                  </span>
                  <h4 className="font-bold text-[0.9rem] leading-snug group-hover:text-[#0F7B6C] transition-colors">
                    {p.title}
                  </h4>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </PageShell>
  )
}
