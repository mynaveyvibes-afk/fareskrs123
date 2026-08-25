import { useState, useRef, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Globe, Check } from 'lucide-react'
import { LANGUAGES, type LanguageCode } from '../i18n'

interface LanguageSwitcherProps {
  dark?: boolean
}

export default function LanguageSwitcher({ dark }: LanguageSwitcherProps) {
  const { i18n } = useTranslation()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const current = (i18n.language?.slice(0, 2) as LanguageCode) || 'fr'

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium uppercase tracking-wide transition ${
          dark
            ? 'border-white/30 text-white hover:bg-white/10'
            : 'border-ink/15 text-ink hover:bg-sand/40'
        }`}
      >
        <Globe size={14} />
        {current}
      </button>
      {open && (
        <ul
          role="listbox"
          className="absolute end-0 z-50 mt-2 w-40 overflow-hidden rounded-2xl border border-ink/10 bg-white py-1 shadow-2xl"
        >
          {(Object.keys(LANGUAGES) as LanguageCode[]).map((code) => (
            <li key={code}>
              <button
                role="option"
                aria-selected={current === code}
                onClick={() => {
                  i18n.changeLanguage(code)
                  setOpen(false)
                }}
                className="flex w-full items-center justify-between px-4 py-2.5 text-start text-sm text-ink hover:bg-sand/40"
              >
                {LANGUAGES[code].label}
                {current === code && <Check size={14} className="text-ocean" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
