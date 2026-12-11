import { motion } from 'framer-motion'
import { siteConfig } from '../config/siteConfig'
import { SectionHeading } from './ui/SectionHeading'

export function Methodology() {
  return (
    <section id="methodology" className="bg-ice py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Learning Methodology"
          title="A Clear Path From Understanding to Improvement"
          description="Every learner follows a structured process that balances learning with consistent speaking practice."
        />

        <div className="relative mt-14">
          <div
            className="pointer-events-none absolute left-5 top-0 bottom-0 w-px bg-royal/20 md:left-0 md:right-0 md:top-8 md:h-px md:w-auto"
            aria-hidden="true"
          />

          <ol className="grid gap-8 md:grid-cols-4 md:gap-6">
            {siteConfig.methodology.map((step, index) => (
              <motion.li
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="relative pl-12 md:pl-0 md:pt-0"
              >
                <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border-4 border-ice bg-royal text-sm font-bold text-white md:relative md:mx-auto">
                  {step.step}
                </div>
                <div className="md:mt-6 md:text-center">
                  <h3 className="text-lg font-semibold text-navy">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
