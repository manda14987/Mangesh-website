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

export function AudienceGroups() {
  return (
    <section id="for-everyone" className="bg-ice py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Who Can Join"
          title={siteConfig.audiences.heading}
          description={siteConfig.audiences.description}
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {siteConfig.audiences.groups.map((group, index) => {
            const Icon = iconMap[group.icon]
            return (
              <motion.article
                key={group.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                className="light-card flex h-full flex-col rounded-[1.4rem] p-5 transition duration-300 hover:-translate-y-1"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-navy text-gold">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-xl text-navy">{group.title}</h3>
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
