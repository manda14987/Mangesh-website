import { Check } from 'lucide-react'
import { motion } from 'framer-motion'
import { siteConfig } from '../config/siteConfig'
import { Button } from './ui/Button'

export function About() {
  return (
    <section id="about" className="bg-[#f4f7fb] py-16 sm:py-20">
      <div className="section-shell">
        <div className="grid items-stretch gap-6 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="depth-card relative min-h-[360px] overflow-hidden rounded-[1.6rem]"
          >
            <img
              src={siteConfig.about.image}
              alt={siteConfig.about.imageAlt}
              className="h-full min-h-[360px] w-full object-cover"
              loading="lazy"
              width={1200}
              height={900}
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/80 to-transparent p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold">
                {siteConfig.instituteName}
              </p>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-white">{siteConfig.about.focusCard}</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="depth-card rounded-[1.6rem] bg-white p-7 shadow-[0_16px_36px_-24px_rgba(13,39,72,0.45)] sm:p-9"
          >
            <p className="section-kicker">About {siteConfig.shortName}</p>
            <p className="mt-2 text-sm font-semibold text-navy">{siteConfig.instituteName}</p>
            <p className="mt-1 text-sm font-bold text-gold-dark">{siteConfig.tagline}</p>
            <h2 className="mt-2 text-3xl leading-tight text-navy sm:text-4xl">{siteConfig.about.heading}</h2>
            <span className="section-rule block" aria-hidden="true" />
            <p className="mt-4 text-base leading-relaxed text-muted">{siteConfig.about.intro}</p>
            <p className="mt-3 text-base leading-relaxed text-ink">{siteConfig.about.philosophy}</p>

            <ul className="mt-6 space-y-3">
              {siteConfig.about.points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-ink">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/20 text-navy">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>

            <div className="mt-7">
              <Button href="#courses" variant="primary">
                Explore Our Courses
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
