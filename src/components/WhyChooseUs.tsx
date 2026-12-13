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

export function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-cream py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Why Learners Choose KSA Classes in Bhandara"
          description="KSA Classes focuses on practical speaking, confidence building, and skills you can use in school, college, interviews, work, and daily life."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.whyChooseUs.map((item, index) => {
            const Icon = iconMap[item.icon]
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.03 }}
                className="light-card rounded-[1.4rem] p-6 transition duration-300 hover:-translate-y-1"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-navy text-gold">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-xl text-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
