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
    <section id="for-everyone" className="bg-white py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Who Can Join"
          title={siteConfig.audiences.heading}
          description={siteConfig.audiences.description}
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {siteConfig.audiences.groups.map((group, index) => {
            const Icon = iconMap[group.icon]
            return (
              <motion.article
                key={group.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="flex h-full flex-col rounded-2xl border border-navy/8 bg-ice/50 p-5 transition hover:border-royal/20 hover:bg-white hover:shadow-[0_16px_40px_-28px_rgba(20,43,74,0.4)]"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-royal shadow-sm">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-base font-semibold text-navy">{group.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{group.description}</p>
                <ul className="mt-4 space-y-2">
                  {group.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-ink">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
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
