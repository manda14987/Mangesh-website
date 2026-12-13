import {
  BriefcaseBusiness,
  MessageCircle,
  Mic2,
  Sparkles,
  Trophy,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { motion } from 'framer-motion'
import type { Course } from '../../config/siteConfig'
import { siteConfig } from '../../config/siteConfig'
import { getWhatsAppUrl } from '../../utils/whatsapp'
import { Button } from './Button'

const iconMap: Record<Course['icon'], LucideIcon> = {
  beginner: MessageCircle,
  intermediate: Users,
  advanced: BriefcaseBusiness,
  personality: Sparkles,
  interview: Trophy,
  speaking: Mic2,
}

type CourseCardProps = {
  course: Course
  index?: number
}

export function CourseCard({ course, index = 0 }: CourseCardProps) {
  const Icon = iconMap[course.icon]
  const enquireUrl = getWhatsAppUrl(siteConfig.whatsappMessages.course(course.title))

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="glass-card group flex h-full flex-col rounded-[1.5rem] p-6 transition duration-300 hover:-translate-y-1 hover:border-gold/40"
    >
      <div className="mb-5 flex items-center justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <span className="font-display text-2xl text-white/25">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <h3 className="text-2xl text-white">{course.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-white/65">{course.shortDescription}</p>

      <ul className="mt-5 flex-1 space-y-2">
        {course.highlights.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-sm text-white/80">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-col gap-2 pr-14 sm:flex-row sm:pr-0">
        <Button href="#contact" variant="gold" className="flex-1">
          Enquire Now
        </Button>
        <Button
          href={enquireUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant="white"
          className="flex-1"
        >
          Ask on WhatsApp
        </Button>
      </div>
    </motion.article>
  )
}
