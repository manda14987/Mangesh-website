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
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className="group flex h-full flex-col rounded-2xl border border-navy/8 bg-white p-6 shadow-[0_10px_40px_-24px_rgba(20,43,74,0.35)] transition duration-300 hover:-translate-y-1 hover:border-royal/25 hover:shadow-[0_18px_50px_-28px_rgba(37,99,235,0.45)]"
    >
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-ice text-royal transition group-hover:bg-royal group-hover:text-white">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </div>

      <h3 className="text-xl font-semibold text-navy">{course.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted">{course.shortDescription}</p>

      <ul className="mt-5 flex-1 space-y-2.5">
        {course.highlights.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6">
        <Button href={enquireUrl} target="_blank" rel="noopener noreferrer" variant="outline" className="w-full">
          Learn More
        </Button>
      </div>
    </motion.article>
  )
}
