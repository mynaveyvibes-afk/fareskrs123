import { useTranslation } from 'react-i18next'
import { Instagram, Facebook } from 'lucide-react'
import { resortInfo } from '../data/content'

const LINKS = [
  { key: 'about', href: '#about' },
  { key: 'accommodation', href: '#accommodation' },
  { key: 'activities', href: '#activities' },
  { key: 'gallery', href: '#gallery' },
  { key: 'booking', href: '#booking' },
] as const

export default function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()

  return (
    <footer className="bg-ink py-16 text-white/80">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
          <div>
            <p className="font-display text-xl text-white">
              Village <span className="text-dawn">des Fourmis</span>
            </p>
            <p className="mt-3 max-w-xs text-sm">{t('footer.tagline')}</p>
          </div>

          <div>
            <p className="mb-4 text-xs uppercase tracking-widest text-white/50">
              {t('footer.quickLinks')}
            </p>
            <ul className="space-y-2 text-sm">
              {LINKS.map((l) => (
                <li key={l.key}>
                  <a href={l.href} className="transition hover:text-dawn">
                    {t(`nav.${l.key}`)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs uppercase tracking-widest text-white/50">
              {t('footer.followUs')}
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-dawn hover:text-ink"
              >
                <Instagram size={17} />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-dawn hover:text-ink"
              >
                <Facebook size={17} />
              </a>
            </div>
            <p dir="ltr" className="mt-5 text-sm">
              {resortInfo.phone}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
          <p>
            © {year} Village des Fourmis. {t('footer.rights')}
          </p>
        </div>
      </div>
    </footer>
  )
}
