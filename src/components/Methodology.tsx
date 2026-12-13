import { Check } from 'lucide-react'
import { motion } from 'framer-motion'
import { siteConfig } from '../config/siteConfig'

export function Methodology() {
  return (
    <section id="methodology" className="bg-white py-16 sm:py-20">
      <div className="section-shell">
        <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="depth-card overflow-hidden rounded-[1.6rem]">
            <img
              src="/images/learning.jpg"
              alt="Learners practising conversation together"
              className="aspect-[4/3] w-full object-cover"
              loading="lazy"
              width={1200}
              height={900}
            />
          </div>

          <div>
            <p className="section-kicker">The KSA Learning Experience</p>
            <h2 className="mt-2 text-3xl leading-tight text-navy sm:text-4xl">
              How Students Learn and Improve Communication
            </h2>
            <span className="section-rule block" aria-hidden="true" />
            <p className="mt-4 text-base leading-relaxed text-muted">
              Every learner follows a structured process that balances guided instruction with
              consistent speaking practice, so communication skills improve through use.
            </p>

            <ol className="mt-6 grid gap-3 sm:grid-cols-2">
              {siteConfig.methodology.map((step, index) => (
                <motion.li
                  key={step.step}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  className="rounded-2xl border border-navy/8 bg-[#f7f9fc] p-4"
                >
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold text-navy">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <h3 className="text-lg text-navy">
                      {step.step} {step.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
