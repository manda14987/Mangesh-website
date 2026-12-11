import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { siteConfig } from '../config/siteConfig'
import { getWhatsAppUrl } from '../utils/whatsapp'
import { Button } from './ui/Button'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const demoUrl = getWhatsAppUrl(siteConfig.whatsappMessages.demo)
  const solid = scrolled || open

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const closeMenu = () => setOpen(false)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? 'border-b border-navy/8 bg-white/95 shadow-sm backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <nav
        className="section-shell flex h-16 items-center gap-4 sm:h-[4.5rem] lg:gap-6"
        aria-label="Primary"
      >
        <a
          href="#home"
          className="flex min-w-0 shrink items-center gap-2.5"
          onClick={closeMenu}
        >
          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${
              solid ? 'bg-navy text-gold' : 'bg-white/15 text-gold ring-1 ring-white/25'
            }`}
          >
            KSA
          </span>
          <span className="min-w-0">
            <span
              className={`block truncate text-sm font-bold leading-tight sm:text-base ${
                solid ? 'text-navy' : 'text-white'
              }`}
            >
              {siteConfig.logoText}
            </span>
            <span
              className={`hidden truncate text-xs xl:block ${solid ? 'text-muted' : 'text-white/70'}`}
            >
              {siteConfig.navSubtitle}
            </span>
          </span>
        </a>

        <ul className="ml-auto hidden items-center gap-0.5 xl:flex">
          {siteConfig.navItems.map((item) => (
            <li key={item.href} className="shrink-0">
              <a
                href={item.href}
                className={`inline-flex whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium transition ${
                  solid
                    ? 'text-ink/80 hover:bg-ice hover:text-navy'
                    : 'text-white/85 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-2 xl:ml-1">
          <Button
            href={demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="gold"
            size="sm"
            className="hidden whitespace-nowrap sm:inline-flex"
          >
            Book Free Demo
          </Button>

          <button
            type="button"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-xl xl:hidden ${
              solid
                ? 'border border-navy/10 text-navy'
                : 'border border-white/25 text-white'
            }`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-navy/8 bg-white xl:hidden"
          >
            <ul className="section-shell flex flex-col gap-1 py-4">
              {siteConfig.navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={closeMenu}
                    className="block rounded-xl px-3 py-3 text-base font-medium text-navy hover:bg-ice"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="pt-2 sm:hidden">
                <Button
                  href={demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="gold"
                  className="w-full whitespace-nowrap"
                  onClick={closeMenu}
                >
                  Book Free Demo
                </Button>
              </li>
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
