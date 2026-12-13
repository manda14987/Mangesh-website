import { siteConfig } from '../config/siteConfig'
import { TiltCard } from './ui/TiltCard'

const pillars = [
  { letter: 'K', title: 'Knowledge', text: 'Build a clear foundation in English and communication.' },
  { letter: 'S', title: 'Skills', text: 'Practise speaking, presentation, and everyday conversation.' },
  { letter: 'A', title: 'Ability', text: 'Grow the confidence to use those skills in real situations.' },
]

export function MeaningStrip() {
  return (
    <section className="scene-depth bg-[#f4f7fb] py-12 sm:py-14" aria-labelledby="ksa-meaning">
      <div className="section-shell">
        <p className="section-kicker text-center">KSA</p>
        <h2 id="ksa-meaning" className="mt-2 text-center text-3xl text-navy sm:text-4xl">
          {siteConfig.tagline}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-relaxed text-muted sm:text-base">
          KSA stands for Knowledge, Skills, and Ability. Founded by Mangesh Badwaik Sir, KSA Classes is
          committed to nurturing confident individuals through quality education, practical skills, and
          personal development in Bhandara.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {pillars.map((pillar) => (
            <TiltCard key={pillar.letter} className="h-full">
              <article className="depth-card flex h-full items-start gap-4 rounded-2xl bg-white p-5">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-navy text-2xl font-extrabold text-gold shadow-[8px_10px_0_rgba(240,180,41,0.35)]">
                  {pillar.letter}
                </span>
                <div>
                  <h3 className="text-xl text-navy">{pillar.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{pillar.text}</p>
                </div>
              </article>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}
