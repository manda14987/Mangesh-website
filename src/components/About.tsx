import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { siteConfig } from '../config/siteConfig'
import { SectionHeading } from './ui/SectionHeading'

export function About() {
  return (
    <section id="about" className="bg-white py-20 sm:py-24">
      <div className="section-shell">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="relative"
          >
            <div className="overflow-hidden rounded-[1.75rem]">
              <img
                src={siteConfig.about.image}
                alt={siteConfig.about.imageAlt}
                className="aspect-[4/5] w-full object-cover sm:aspect-[5/4] lg:aspect-[4/5]"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-5 left-5 right-5 rounded-2xl border border-navy/8 bg-white/95 p-4 shadow-lg backdrop-blur sm:left-auto sm:right-[-1.25rem] sm:w-72">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-royal">
                KSA Classes · Bhandara
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {siteConfig.about.focusCard}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
          >
            <SectionHeading
              eyebrow="About Us"
              title={siteConfig.about.heading}
              description={siteConfig.about.intro}
              align="left"
            />

            <ul className="mt-8 space-y-3.5">
              {siteConfig.about.points.map((point) => (
                <li key={point} className="flex gap-3 text-sm leading-relaxed text-ink sm:text-base">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ice text-royal">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-2xl border border-dashed border-navy/15 bg-ice/70 p-4 sm:p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-royal">
                Editable placeholders
              </p>
              <ul className="mt-3 space-y-1.5 text-sm text-muted">
                <li>Founded: {siteConfig.about.placeholders.founded}</li>
                <li>Faculty note: {siteConfig.about.placeholders.trainers}</li>
                <li>{siteConfig.about.placeholders.focusNote}</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
