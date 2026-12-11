import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { motion } from 'framer-motion'
import { siteConfig } from '../config/siteConfig'
import { getWhatsAppUrl } from '../utils/whatsapp'
import { Button } from './ui/Button'

export function Hero() {
  const joinUrl = getWhatsAppUrl(siteConfig.whatsappMessages.join)
  const demoUrl = getWhatsAppUrl(siteConfig.whatsappMessages.demo)

  return (
    <section id="home" className="relative min-h-[100svh] overflow-hidden bg-navy">
      <div className="absolute inset-0">
        <img
          src={siteConfig.hero.image}
          alt={siteConfig.hero.imageAlt}
          className="h-full w-full object-cover object-center"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/78 to-navy/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/25 to-navy/45" />
        <div className="noise-overlay absolute inset-0 opacity-25" />
      </div>

      <div className="section-shell relative flex min-h-[100svh] flex-col justify-center pb-16 pt-28 sm:pb-20 sm:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-gold">
            {siteConfig.instituteName}
          </p>
          <p className="mb-5 text-sm font-medium text-white/80 sm:text-base">
            {siteConfig.tagline}
          </p>

          <h1 className="text-3xl font-bold leading-[1.15] text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
            {siteConfig.hero.heading}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            {siteConfig.hero.supporting}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              href={joinUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="gold"
              size="lg"
            >
              {siteConfig.hero.primaryCta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="white"
              size="lg"
            >
              {siteConfig.hero.secondaryCta}
            </Button>
          </div>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-12 grid max-w-4xl gap-3 sm:grid-cols-3"
        >
          {siteConfig.hero.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 border-t border-white/15 pt-4 text-sm font-medium text-white/90 sm:border-t-0 sm:border-l sm:pl-4 sm:pt-0 first:border-l-0 first:pl-0"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
