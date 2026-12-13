import {
  BriefcaseBusiness,
  GraduationCap,
  Home,
  School,
  UserRoundSearch,
  type LucideIcon,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { siteConfig, type AudienceGroup } from '../config/siteConfig'
import { SectionHeading } from './ui/SectionHeading'

const iconMap: Record<AudienceGroup['icon'], LucideIcon> = {
  school: School,
  college: GraduationCap,
  career: UserRoundSearch,
  professional: BriefcaseBusiness,
  home: Home,
}

const tones = [
  'bg-amber-50 text-amber-600',
  'bg-sky-50 text-sky-600',
  'bg-orange-50 text-orange-600',
  'bg-violet-50 text-violet-600',
  'bg-emerald-50 text-emerald-600',
]

export function AudienceGroups() {
  return (
    <section id="for-everyone" className="bg-white py-16 sm:py-20">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Who Can Join"
          title={siteConfig.audiences.heading}
          description={siteConfig.audiences.description}
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {siteConfig.audiences.groups.map((group, index) => {
            const Icon = iconMap[group.icon]
            return (
              <motion.article
                key={group.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                className="light-card depth-card flex h-full flex-col rounded-2xl p-5 transition duration-300 hover:-translate-y-1"
              >
                <div className={`flex h-11 w-11 items-center justify-center rounded-full ${tones[index]}`}>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg leading-snug text-navy">{group.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{group.description}</p>
                <ul className="mt-4 space-y-2">
                  {group.highlights.map((item) => (
                    <li key={item} className="text-sm leading-relaxed text-ink">
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
