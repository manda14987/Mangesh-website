import { MessageCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import { siteConfig } from '../config/siteConfig'
import { getWhatsAppUrl } from '../utils/whatsapp'
import { Button } from './ui/Button'

export function CTABanner() {
  const demoUrl = getWhatsAppUrl(siteConfig.whatsappMessages.demo)

  return (
    <section className="bg-white py-8 sm:py-10" aria-labelledby="cta-heading">
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="depth-card grid overflow-hidden rounded-[1.6rem] bg-navy text-white lg:grid-cols-[1.15fr_0.85fr]"
        >
          <div className="p-8 sm:p-10">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold">
              Ready to Start Your Journey?
            </p>
            <h2 id="cta-heading" className="mt-3 max-w-xl text-3xl text-white sm:text-4xl">
              {siteConfig.cta.heading}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75">
              {siteConfig.cta.supporting}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button href="#contact" variant="gold" size="lg">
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
                Chat on WhatsApp
              </Button>
            </div>
          </div>
          <div className="relative min-h-[240px]">
            <img
              src="/images/portrait.jpg"
              alt="A learner smiling during a confident conversation"
              className="h-full w-full object-cover object-top"
              loading="lazy"
              width={900}
              height={1100}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/20 to-transparent lg:from-navy/70" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
