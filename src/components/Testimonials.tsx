import { Quote } from 'lucide-react'
import { motion } from 'framer-motion'
import { siteConfig } from '../config/siteConfig'
import { SectionHeading } from './ui/SectionHeading'

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-white py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Student Testimonials"
          title="Voices From Our Learning Community"
          description="Sample placeholders are shown below. Replace them with genuine student feedback before publishing."
        />

        <div
          className="mt-6 rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 text-center text-sm text-navy"
          role="note"
        >
          Placeholder content — not real student reviews. Update these quotes in{' '}
          <code className="rounded bg-white/70 px-1.5 py-0.5 text-xs">src/config/siteConfig.ts</code>.
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {siteConfig.testimonials.map((item, index) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="flex h-full flex-col rounded-2xl border border-dashed border-navy/15 bg-ice/50 p-6"
            >
              <Quote className="h-8 w-8 text-royal/40" aria-hidden="true" />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-ink italic">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-6 border-t border-navy/8 pt-4">
                <p className="font-semibold text-navy">{item.name}</p>
                <p className="mt-1 text-sm text-muted">{item.role}</p>
                <p className="mt-2 text-xs font-medium uppercase tracking-wide text-royal">
                  Sample placeholder
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
