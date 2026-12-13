import { siteConfig } from '../config/siteConfig'
import { getWhatsAppUrl } from '../utils/whatsapp'

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M14 8.5h2.5V5.8c-.4-.1-1.7-.2-3.2-.2-3.2 0-5.3 1.9-5.3 5.4V14H5.5v3.2H8v7.3h3.5v-7.3H14l.5-3.2h-3v-2.2c0-.9.3-1.7 1.5-1.7z" />
    </svg>
  )
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4c0 3.2-2.6 5.8-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8C2 4.6 4.6 2 7.8 2zm0 2C5.7 4 4 5.7 4 7.8v8.4C4 18.3 5.7 20 7.8 20h8.4c2.1 0 3.8-1.7 3.8-3.8V7.8C20 5.7 18.3 4 16.2 4H7.8zM12 7a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6zm5.5-3.2a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" />
    </svg>
  )
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.5 7.2a3 3 0 00-2.1-2.1C19.5 4.6 12 4.6 12 4.6s-7.5 0-9.4.5A3 3 0 00.5 7.2 31.6 31.6 0 000 12a31.6 31.6 0 00.5 4.8 3 3 0 002.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 002.1-2.1A31.6 31.6 0 0024 12a31.6 31.6 0 00-.5-4.8zM9.8 15.5v-7l6.3 3.5-6.3 3.5z" />
    </svg>
  )
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.3 9.3H3.1V21h3.2V9.3zM4.7 3A1.9 1.9 0 102 4.9 1.9 1.9 0 004.7 3zM21 21h-3.2v-5.7c0-1.4 0-3.1-1.9-3.1s-2.2 1.5-2.2 3v5.8H10.5V9.3h3.1v1.6h.1a3.4 3.4 0 013-1.7c3.2 0 3.8 2.1 3.8 4.9V21z" />
    </svg>
  )
}

export function Footer() {
  const year = new Date().getFullYear()
  const whatsappUrl = getWhatsAppUrl(siteConfig.whatsappMessages.general)

  const socialLinks = [
    { label: 'Facebook', href: siteConfig.social.facebook, Icon: FacebookIcon },
    { label: 'Instagram', href: siteConfig.social.instagram, Icon: InstagramIcon },
    { label: 'YouTube', href: siteConfig.social.youtube, Icon: YoutubeIcon },
    { label: 'LinkedIn', href: siteConfig.social.linkedin, Icon: LinkedInIcon },
  ]

  return (
    <footer className="bg-navy-deep text-white">
      <div className="section-shell grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-2xl">{siteConfig.footer.copyrightName}</p>
          <p className="mt-3 text-sm leading-relaxed text-white/70">{siteConfig.footer.description}</p>
          <div className="mt-6 flex gap-3">
            {socialLinks.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-gold hover:text-gold"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-2.5">
            {siteConfig.navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-sm text-white/75 transition hover:text-white">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">Courses</h3>
          <ul className="mt-4 space-y-2.5">
            {siteConfig.courses.map((course) => (
              <li key={course.id}>
                <a href="#courses" className="text-sm text-white/75 transition hover:text-white">
                  {course.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">Contact</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/75">
            <li>{siteConfig.contact.address}</li>
            <li>
              <a href={`tel:${siteConfig.contact.phone}`} className="hover:text-white">
                {siteConfig.contact.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-white">
                {siteConfig.contact.email}
              </a>
            </li>
            <li>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold hover:text-white"
              >
                Chat on WhatsApp
              </a>
            </li>
            <li>
              <a href="#contact" className="text-gold hover:text-white">
                Enquire Now
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="section-shell flex flex-col gap-2 py-5 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.footer.copyrightName}. All rights reserved.
          </p>
          <p>KSA Classes · Bhandara, Maharashtra</p>
        </div>
      </div>
    </footer>
  )
}
