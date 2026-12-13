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
import { TiltCard } from './TiltCard'

const iconMap: Record<Course['icon'], LucideIcon> = {
  beginner: MessageCircle,
  intermediate: Users,
  advanced: BriefcaseBusiness,
  personality: Sparkles,
  interview: Trophy,
  speaking: Mic2,
}

const toneMap: Record<Course['icon'], string> = {
  beginner: 'bg-amber-50 text-amber-600',
  intermediate: 'bg-sky-50 text-sky-600',
  advanced: 'bg-orange-50 text-orange-600',
  personality: 'bg-violet-50 text-violet-600',
  interview: 'bg-emerald-50 text-emerald-600',
  speaking: 'bg-rose-50 text-rose-600',
}

type CourseCardProps = {
  course: Course
  index?: number
}

export function CourseCard({ course, index = 0 }: CourseCardProps) {
  const Icon = iconMap[course.icon]
  const enquireUrl = getWhatsAppUrl(siteConfig.whatsappMessages.course(course.title))

  return (
    <TiltCard className="h-full">
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="light-card depth-card group flex h-full flex-col rounded-2xl p-6"
    >
      <div className={`flex h-12 w-12 items-center justify-center rounded-full ${toneMap[course.icon]}`}>
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>

      <h3 className="mt-4 text-xl leading-snug text-navy">{course.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{course.shortDescription}</p>

      <ul className="mt-4 flex-1 space-y-2">
        {course.highlights.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-col gap-2 pr-[4.75rem] sm:flex-row sm:pr-0">
        <Button href="#contact" variant="gold" className="flex-1">
          Enquire Now
        </Button>
        <Button
          href={enquireUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant="outline"
          className="flex-1"
        >
          Ask on WhatsApp
        </Button>
      </div>
    </motion.article>
    </TiltCard>
  )
}
