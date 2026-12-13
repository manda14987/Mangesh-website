import { MessageCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import { siteConfig } from '../config/siteConfig'
import { getWhatsAppUrl } from '../utils/whatsapp'
import { Button } from './ui/Button'

export function CTABanner() {
  const demoUrl = getWhatsAppUrl(siteConfig.whatsappMessages.demo)

  return (
    <section className="relative overflow-hidden bg-[#070b14] py-20 sm:py-24" aria-labelledby="cta-heading">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-10 top-0 h-56 w-56 rounded-full bg-gold/20 blur-[90px]" />
        <div className="absolute bottom-0 right-10 h-56 w-56 rounded-full bg-gold/10 blur-[90px]" />
      </div>
      <div className="section-shell relative">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="glass-card grid items-end gap-8 rounded-[1.8rem] p-8 lg:grid-cols-[1.2fr_0.8fr] lg:p-12"
        >
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">
              {siteConfig.tagline}
            </p>
            <h2 id="cta-heading" className="mt-4 max-w-3xl text-3xl text-white sm:text-5xl">
              {siteConfig.cta.heading}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
              {siteConfig.cta.supporting}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
            <Button href="#contact" variant="gold" size="lg" className="w-full">
              {siteConfig.cta.primaryCta}
            </Button>
            <Button
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="white"
              size="lg"
              className="w-full"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              {siteConfig.cta.secondaryCta}
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
