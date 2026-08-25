import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import LanguageSwitcher from './LanguageSwitcher'

const LINKS = [
  { key: 'about', href: '#about' },
  { key: 'accommodation', href: '#accommodation' },
  { key: 'activities', href: '#activities' },
  { key: 'gallery', href: '#gallery' },
  { key: 'location', href: '#location' },
  { key: 'contact', href: '#contact' },
] as const

export default function Navbar() {
  const { t } = useTranslation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const dark = !scrolled && !open

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open ? 'bg-pearl/90 shadow-sm backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <a
          href="#home"
          className={`font-display text-lg font-medium tracking-wide transition ${
            dark ? 'text-white' : 'text-ink'
          }`}
        >
          Village <span className="text-dawn">des Fourmis</span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {LINKS.map((link) => (
            <a
              key={link.key}
              href={link.href}
              className={`text-sm font-medium transition hover:opacity-70 ${
                dark ? 'text-white' : 'text-ink'
              }`}
            >
              {t(`nav.${link.key}`)}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher dark={dark} />
          <a
            href="#booking"
            className="rounded-full bg-ocean px-5 py-2 text-sm font-medium text-white shadow-md transition hover:bg-ocean-light"
          >
            {t('nav.bookNow')}
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher dark={dark} />
          <button
            aria-label="Menu"
            onClick={() => setOpen((o) => !o)}
            className={`flex h-9 w-9 items-center justify-center rounded-full ${
              dark ? 'text-white' : 'text-ink'
            }`}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-pearl lg:hidden"
          >
            <nav className="flex flex-col gap-1 px-6 pb-6 pt-2">
              {LINKS.map((link) => (
                <a
                  key={link.key}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 text-base font-medium text-ink hover:bg-sand/40"
                >
                  {t(`nav.${link.key}`)}
                </a>
              ))}
              <a
                href="#booking"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-full bg-ocean px-5 py-3 text-center text-sm font-medium text-white"
              >
                {t('nav.bookNow')}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
