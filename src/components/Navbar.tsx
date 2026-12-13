import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { siteConfig } from '../config/siteConfig'
import { Button } from './ui/Button'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12)
      const ids = siteConfig.navItems.map((item) => item.href.slice(1))
      const current = ids.findLast((id) => {
        const el = document.getElementById(id)
        return el ? el.getBoundingClientRect().top <= 120 : false
      })
      if (current) setActive(`#${current}`)
    }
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
  const solid = scrolled || open

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? 'border-b border-white/10 bg-[#070b14]/88 shadow-[0_16px_40px_-28px_rgba(0,0,0,0.8)] backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav
        className="section-shell flex h-[4.5rem] items-center gap-4 lg:gap-6"
        aria-label="Primary"
      >
        <a href="#home" className="flex min-w-0 shrink items-center gap-3" onClick={closeMenu}>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-[11px] font-semibold tracking-[0.14em] text-gold">
            KSA
          </span>
          <span className="min-w-0">
            <span className="block truncate font-display text-xl leading-none text-white">
              {siteConfig.logoText}
            </span>
            <span className="mt-1 hidden truncate text-[11px] uppercase tracking-[0.16em] text-white/50 xl:block">
              {siteConfig.navSubtitle}
            </span>
          </span>
        </a>

        <ul className="ml-auto hidden items-center gap-1 xl:flex">
          {siteConfig.navItems.map((item) => (
            <li key={item.href} className="shrink-0">
              <a
                href={item.href}
                className={`inline-flex whitespace-nowrap px-2.5 py-2 text-[13px] font-medium tracking-wide transition ${
                  active === item.href ? 'text-gold' : 'text-white/75 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex shrink-0 items-center gap-2 xl:ml-1">
          <div className="hidden sm:block">
            <Button href="#contact" variant="gold" size="sm" className="whitespace-nowrap">
              Enquire Now
            </Button>
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white xl:hidden"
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
            className="border-t border-white/10 bg-[#070b14] xl:hidden"
          >
            <ul className="section-shell flex flex-col gap-1 py-4">
              {siteConfig.navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={closeMenu}
                    className="block px-1 py-3 text-base font-medium text-white hover:text-gold"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <Button href="#contact" variant="gold" className="w-full" onClick={closeMenu}>
                  Enquire Now
                </Button>
              </li>
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
