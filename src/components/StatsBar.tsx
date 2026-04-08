const stats = [
  { num: '5',    suffix: '+',  label: 'Mẫu giao diện ngành nghề'       },
  { num: '80',   suffix: '%',  label: 'Thao tác hoàn toàn bằng giọng nói' },
  { num: '2',    suffix: 's',  label: 'Ghi nhận giao dịch tức thì'     },
  { num: '100',  suffix: '%',  label: 'Lưu trữ trên máy, riêng tư'     },
]

export default function StatsBar() {
  return (
    <div className="border-y border-white/[0.08] bg-white/[0.015]">
      <div className="grid grid-cols-6">
        {/* slot 1 — empty spacer */}
        <div />

        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`py-9 px-6 flex flex-col items-center justify-center text-center
                        border-r border-white/[0.08]
                        ${i === 0 ? 'border-l border-white/[0.08]' : ''}`}
          >
            <div className="font-display font-black text-[2.5rem] tracking-[-0.04em] leading-none mb-1">
              {s.num}<span className="text-[#E8381A]">{s.suffix}</span>
            </div>
            <div className="text-xs text-[#888]">{s.label}</div>
          </div>
        ))}

        {/* slot 6 — empty spacer */}
        <div />
      </div>
    </div>
  )
}