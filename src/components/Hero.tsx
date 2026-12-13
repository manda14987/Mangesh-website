import { ArrowRight, MessageCircle, Sparkles, Users } from 'lucide-react'
import { motion } from 'framer-motion'
import { siteConfig } from '../config/siteConfig'
import { getWhatsAppUrl } from '../utils/whatsapp'
import { Button } from './ui/Button'

const highlightIcons = [Users, MessageCircle, Sparkles]

export function Hero() {
  const demoUrl = getWhatsAppUrl(siteConfig.whatsappMessages.demo)

  return (
    <section id="home" className="relative overflow-hidden bg-[#070b14] pt-[4.5rem] text-white">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-gold/20 blur-[110px]" />
        <div className="absolute right-0 top-24 h-96 w-96 rounded-full bg-[#3a2a12]/70 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-gold/10 blur-[90px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.06),transparent_42%)]" />
      </div>

      <div className="section-shell relative grid items-center gap-12 py-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="max-w-xl"
        >
          <p className="inline-flex rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
            {siteConfig.instituteName} · {siteConfig.location.short}
          </p>
          <p className="mt-6 text-sm tracking-wide text-white/60">{siteConfig.tagline}</p>
          <h1 className="mt-4 text-4xl leading-[1.02] text-white sm:text-5xl lg:text-[3.7rem]">
            {siteConfig.hero.heading}
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-white/70 sm:text-lg">
            {siteConfig.hero.supporting}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href="#contact" variant="gold" size="lg">
              {siteConfig.hero.primaryCta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button href="#courses" variant="white" size="lg">
              {siteConfig.hero.secondaryCta}
            </Button>
          </div>

          <a
            href={demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex text-sm text-white/65 underline-offset-4 hover:text-gold hover:underline"
          >
            Prefer WhatsApp? Book a free demo class
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.12 }}
          className="relative"
        >
          <div className="absolute -inset-4 rounded-[2rem] bg-gold/10 blur-2xl" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[1.8rem] border border-white/12 shadow-[0_40px_80px_-36px_rgba(0,0,0,0.85)]">
            <img
              src={siteConfig.hero.image}
              alt={siteConfig.hero.imageAlt}
              className="aspect-[4/5] w-full object-cover sm:aspect-[5/4] lg:aspect-[4/5]"
              fetchPriority="high"
              width={1400}
              height={933}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-[#070b14]/20 to-transparent" />
            <div className="absolute inset-x-4 bottom-4 grid gap-3 sm:grid-cols-3">
              {siteConfig.hero.highlights.map((item, index) => {
                const Icon = highlightIcons[index] ?? Sparkles
                return (
                  <div key={item} className="glass-card rounded-2xl p-3.5">
                    <Icon className="h-4 w-4 text-gold" aria-hidden="true" />
                    <p className="mt-2 text-xs leading-snug text-white/90 sm:text-[13px]">{item}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
