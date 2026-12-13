type SectionHeadingProps = {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  light?: boolean
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  light = false,
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left'
  const titleColor = light ? 'text-white' : 'text-navy'
  const descColor = light ? 'text-white/75' : 'text-muted'
  const ruleAlign = align === 'center' ? 'mx-auto' : ''

  return (
    <div className={`max-w-3xl ${alignClass}`}>
      {eyebrow ? <p className="section-kicker">{eyebrow}</p> : null}
      <h2 className={`mt-2 text-3xl leading-tight sm:text-4xl ${titleColor}`}>{title}</h2>
      <span className={`section-rule block ${ruleAlign}`} aria-hidden="true" />
      {description ? (
        <p className={`mt-4 text-base leading-relaxed ${descColor}`}>{description}</p>
      ) : null}
    </div>
  )
}
