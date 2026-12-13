const items = [
  'Spoken English',
  'Personality Development',
  'Communication Skills',
  'Public Speaking',
  'Interview Preparation',
  'All Age Groups',
  'Bhandara, Maharashtra',
]

export function Marquee() {
  return (
    <div className="border-y border-white/8 bg-[#0c1220]" aria-hidden="true">
      <ul className="section-shell flex flex-wrap items-center justify-center gap-x-8 gap-y-2 py-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold/80">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}
