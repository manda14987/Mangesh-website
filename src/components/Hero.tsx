import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { siteConfig } from '../config/siteConfig'
import { getWhatsAppUrl } from '../utils/whatsapp'
import { HeroScene } from './HeroScene'
import { Button } from './ui/Button'

export function Hero() {
  const demoUrl = getWhatsAppUrl(siteConfig.whatsappMessages.demo)

  return (
    <section id="home" className="relative isolate overflow-hidden bg-navy pt-[4.4rem] text-white">
      <img
        src={siteConfig.hero.image}
        alt={siteConfig.hero.imageAlt}
        className="absolute inset-y-0 right-0 h-full w-full object-cover object-[70%_center] lg:w-[62%]"
        fetchPriority="high"
        width={1600}
        height={1000}
      />
      <div className="absolute inset-0 bg-[#0b2344]/72 lg:bg-transparent" />
      <div className="absolute inset-y-0 left-0 hidden w-[58%] bg-gradient-to-r from-[#0b2344] via-[#0b2344]/96 to-transparent lg:block" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#081a33]/35 via-transparent to-transparent lg:hidden" />
      <HeroScene />

      <div className="section-shell relative z-10 grid min-h-[560px] items-center gap-8 py-14 lg:min-h-[640px] lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="max-w-xl"
        >
          <p className="text-sm font-semibold text-gold">{siteConfig.instituteName}</p>
          <p className="mt-2 text-sm font-semibold tracking-[0.16em] text-white/85 uppercase">
            {siteConfig.tagline}
          </p>
          <h1 className="mt-3 text-[2.5rem] leading-[1.05] text-white sm:text-5xl lg:text-[3.6rem]">
            Speak Confidently,
            <span className="mt-1 block">
              Achieve <span className="text-gold">More</span>
            </span>
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-white/88 sm:text-lg">
            {siteConfig.hero.supporting}
          </p>
          <p className="mt-3 text-sm font-semibold text-gold">{siteConfig.hero.heading}</p>
          <p className="mt-2 text-sm text-white/75">{siteConfig.supportingTagline}</p>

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
            className="mt-5 inline-flex text-sm text-white/80 underline-offset-4 hover:text-gold hover:underline"
          >
            Prefer WhatsApp? Book a free demo class
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12 }}
          className="hidden lg:block"
        >
          <div className="depth-card ml-auto max-w-sm rounded-2xl border border-white/20 bg-white/95 p-5 text-navy shadow-[0_24px_50px_-28px_rgba(0,0,0,0.55)]">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-gold-dark">
              {siteConfig.instituteName}
            </p>
            <p className="mt-2 text-lg font-extrabold leading-snug">{siteConfig.tagline}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Practical spoken English classes for students, job seekers, professionals, and homemakers.
            </p>
            <ul className="mt-4 space-y-2">
              {siteConfig.hero.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-ink">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>

      <ul className="section-shell relative z-10 flex flex-wrap gap-2 pb-16 pr-16 lg:hidden">
        {siteConfig.hero.highlights.map((item) => (
          <li
            key={item}
            className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white/90"
          >
            {item}
          </li>
        ))}
      </ul>
    </section>
  )
}
