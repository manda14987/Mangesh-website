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
    <div className="border-b border-navy/8 bg-white" aria-hidden="true">
      <ul className="section-shell flex flex-wrap items-center justify-center gap-x-7 gap-y-2 py-4 text-[11px] font-bold uppercase tracking-[0.16em] text-navy/70">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}
