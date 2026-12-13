import { Quote } from 'lucide-react'
import { motion } from 'framer-motion'
import { siteConfig } from '../config/siteConfig'
import { SectionHeading } from './ui/SectionHeading'

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-ice py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Student Testimonials"
          title="Voices From Our Learning Community"
          description="Genuine student reviews will appear here once they are available. The cards below are sample placeholders, not published feedback."
        />

        <div
          className="mx-auto mt-8 max-w-3xl rounded-2xl border border-gold/30 bg-white px-4 py-3 text-center text-sm text-navy"
          role="note"
        >
          Placeholder layout — these are not real student reviews.
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {siteConfig.testimonials.map((item, index) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="light-card flex h-full flex-col rounded-[1.5rem] p-7"
            >
              <Quote className="h-6 w-6 text-gold-dark" aria-hidden="true" />
              <blockquote className="mt-4 flex-1 font-display text-xl leading-relaxed text-ink">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-6 border-t border-navy/8 pt-4">
                <p className="font-medium text-navy">{item.name}</p>
                <p className="mt-1 text-sm text-muted">{item.role}</p>
                <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-dark">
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
