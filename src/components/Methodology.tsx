import { motion } from 'framer-motion'
import { siteConfig } from '../config/siteConfig'
import { SectionHeading } from './ui/SectionHeading'

export function Methodology() {
  return (
    <section id="methodology" className="relative overflow-hidden bg-[#0c1220] py-20 sm:py-28">
      <div className="pointer-events-none absolute left-0 top-20 h-64 w-64 rounded-full bg-gold/10 blur-[90px]" aria-hidden="true" />
      <div className="section-shell relative">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <SectionHeading
            eyebrow="Learning Experience"
            title="How Students Learn and Improve Communication"
            description="Every learner follows a structured process that balances guided instruction with consistent speaking practice, so communication skills improve through use."
            align="left"
            light
          />

          <ol className="space-y-4">
            {siteConfig.methodology.map((step, index) => (
              <motion.li
                key={step.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="glass-card grid grid-cols-[4.5rem_1fr] gap-4 rounded-2xl p-5"
              >
                <span className="font-display text-3xl text-gold">{step.step}</span>
                <div>
                  <h3 className="text-2xl text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65 sm:text-base">
                    {step.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
