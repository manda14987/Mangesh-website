import { motion } from 'framer-motion'
import { siteConfig } from '../config/siteConfig'
import { SectionHeading } from './ui/SectionHeading'

export function About() {
  return (
    <section id="about" className="bg-cream py-20 sm:py-28">
      <div className="section-shell">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="relative"
          >
            <div className="overflow-hidden rounded-[1.8rem] shadow-[0_30px_70px_-36px_rgba(16,24,42,0.55)]">
              <img
                src={siteConfig.about.image}
                alt={siteConfig.about.imageAlt}
                className="aspect-[4/5] w-full object-cover"
                loading="lazy"
                width={1200}
                height={1500}
              />
            </div>
            <div className="absolute -bottom-5 left-5 right-5 max-w-sm rounded-2xl border border-white/20 bg-[#10182a]/90 p-5 text-white shadow-xl backdrop-blur-md sm:left-8 sm:right-auto">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                KSA Classes · Bhandara
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/80">{siteConfig.about.focusCard}</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="pt-6 lg:pt-0"
          >
            <SectionHeading
              eyebrow="About Us"
              title={siteConfig.about.heading}
              description={siteConfig.about.intro}
              align="left"
            />

            <div className="light-card mt-8 rounded-2xl p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                Learning philosophy
              </p>
              <p className="mt-2 text-base leading-relaxed text-ink">{siteConfig.about.philosophy}</p>
            </div>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {siteConfig.about.points.map((point) => (
                <li key={point} className="light-card rounded-2xl px-4 py-3 text-sm leading-relaxed text-ink">
                  {point}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
