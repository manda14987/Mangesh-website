import { Quote } from 'lucide-react'
import { motion } from 'framer-motion'
import { siteConfig } from '../config/siteConfig'
import { SectionHeading } from './ui/SectionHeading'

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-[#f4f7fb] py-16 sm:py-20">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Testimonials"
          title="What Our Students Say"
          description="Genuine student reviews will appear here once they are available. The cards below are sample placeholders, not published feedback."
        />

        <div
          className="mx-auto mt-8 max-w-3xl rounded-2xl border border-gold/40 bg-white px-4 py-3 text-center text-sm text-navy"
          role="note"
        >
          Placeholder layout — these are not real student reviews.
        </div>

        <div className="mt-10 grid items-stretch gap-5 lg:grid-cols-[1.4fr_0.7fr]">
          <div className="grid gap-5 md:grid-cols-3 lg:grid-cols-1">
            {siteConfig.testimonials.map((item, index) => (
              <motion.figure
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="light-card depth-card flex h-full flex-col rounded-2xl p-6 lg:flex-row lg:items-start lg:gap-5"
              >
                <Quote className="h-7 w-7 shrink-0 text-gold" aria-hidden="true" />
                <div>
                  <blockquote className="text-base leading-relaxed text-ink">“{item.quote}”</blockquote>
                  <figcaption className="mt-4">
                    <p className="font-bold text-navy">{item.name}</p>
                    <p className="mt-1 text-sm text-muted">{item.role}</p>
                    <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.16em] text-gold-dark">
                      Sample placeholder
                    </p>
                  </figcaption>
                </div>
              </motion.figure>
            ))}
          </div>

          <div className="relative min-h-[280px] overflow-hidden rounded-[1.6rem]">
            <img
              src="/images/books.jpg"
              alt="Books arranged for study"
              className="h-full w-full object-cover"
              loading="lazy"
              width={900}
              height={1100}
            />
            <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-white/95 p-4 shadow-lg">
              <p className="font-display text-xl italic leading-tight text-navy">
                Better English, Brighter Future
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
