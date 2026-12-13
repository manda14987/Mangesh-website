import {
  BriefcaseBusiness,
  HeartHandshake,
  MessagesSquare,
  Mic2,
  Sprout,
  Sparkles,
  UserRound,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { siteConfig, type WhyChooseItem } from '../config/siteConfig'
import { SectionHeading } from './ui/SectionHeading'

const iconMap: Record<WhyChooseItem['icon'], LucideIcon> = {
  mic: Mic2,
  user: UserRound,
  sprout: Sprout,
  users: Users,
  spark: Sparkles,
  briefcase: BriefcaseBusiness,
  heart: HeartHandshake,
  message: MessagesSquare,
}

const tones = [
  'bg-amber-50 text-amber-600',
  'bg-sky-50 text-sky-600',
  'bg-orange-50 text-orange-600',
  'bg-emerald-50 text-emerald-600',
  'bg-violet-50 text-violet-600',
  'bg-rose-50 text-rose-600',
  'bg-cyan-50 text-cyan-700',
  'bg-indigo-50 text-indigo-600',
]

export function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-[#f4f7fb] py-16 sm:py-20">
      <div className="section-shell">
        <div className="grid items-end gap-6 lg:grid-cols-[1fr_auto]">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Your Success is Our Priority"
            description={`${siteConfig.instituteName} focuses on practical speaking, confidence building, and skills you can use in school, college, interviews, work, and daily life.`}
            align="left"
          />
          <p className="hidden max-w-xs text-right font-display text-2xl italic leading-tight text-navy/70 lg:block">
            Build Confidence for Life
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.whyChooseUs.map((item, index) => {
            const Icon = iconMap[item.icon]
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.03 }}
                className="light-card depth-card rounded-2xl p-5 transition duration-300 hover:-translate-y-1"
              >
                <div className={`flex h-11 w-11 items-center justify-center rounded-full ${tones[index]}`}>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg leading-snug text-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
