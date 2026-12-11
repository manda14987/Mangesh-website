import { MessageCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import { siteConfig } from '../config/siteConfig'
import { getWhatsAppUrl } from '../utils/whatsapp'
import { Button } from './ui/Button'

export function CTABanner() {
  const joinUrl = getWhatsAppUrl(siteConfig.whatsappMessages.join)
  const demoUrl = getWhatsAppUrl(siteConfig.whatsappMessages.demo)

  return (
    <section className="relative overflow-hidden bg-navy py-16 sm:py-20" aria-labelledby="cta-heading">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute -left-20 top-0 h-64 w-64 rounded-full bg-royal blur-3xl" />
        <div className="absolute -right-16 bottom-0 h-56 w-56 rounded-full bg-gold/40 blur-3xl" />
      </div>

      <div className="section-shell relative">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 id="cta-heading" className="text-3xl font-bold text-white sm:text-4xl">
            {siteConfig.cta.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">
            {siteConfig.cta.supporting}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href={joinUrl} target="_blank" rel="noopener noreferrer" variant="gold" size="lg">
              {siteConfig.cta.primaryCta}
            </Button>
            <Button
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="white"
              size="lg"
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
