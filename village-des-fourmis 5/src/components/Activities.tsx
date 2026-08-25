import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import {
  Waves,
  Droplets,
  Bike,
  Umbrella,
  Users,
  Sunset as SunsetIcon,
  Car,
  type LucideIcon,
} from 'lucide-react'
import { activityItems } from '../data/content'

// A simple horse glyph — lucide has no horse icon, so a lightweight custom one keeps the set visually consistent
function HorseIcon({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}>
      <path d="M5 20l1.2-5.2c.3-1.3 1-2.5 2-3.4l1-1c.6-.5.9-1.3.8-2L9.6 5.7A2 2 0 0 1 11.5 3h.8c1 0 1.9.7 2.1 1.7l.4 1.8 2 .5c1 .3 1.7 1.1 1.9 2.1l.3 1.9-1.8.6-.5 3 1.3 5.4" />
      <circle cx="14.5" cy="6.5" r=".6" fill="currentColor" />
    </svg>
  )
}

const ICONS: Record<string, LucideIcon | typeof HorseIcon> = {
  horse: HorseIcon,
  waves: Waves,
  droplets: Droplets,
  car: Car,
  bike: Bike,
  umbrella: Umbrella,
  users: Users,
  sunset: SunsetIcon,
}

export default function Activities() {
  const { t } = useTranslation()

  return (
    <section id="activities" className="bg-pearl py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-ocean">
            {t('activities.eyebrow')}
          </p>
          <h2 className="font-display text-3xl font-medium text-ink sm:text-4xl lg:text-5xl">
            {t('activities.title')}
          </h2>
          <p className="mt-4 text-balance text-ink/70">{t('activities.subtitle')}</p>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {activityItems.map((item, i) => {
            const Icon = ICONS[item.icon]
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
                className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-3xl"
              >
                {item.image ? (
                  <img
                    src={item.image}
                    alt={t(`activities.items.${item.id}.name`)}
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-ocean via-ocean-light to-sky transition duration-700 group-hover:scale-105" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />

                {!item.image && (
                  <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm">
                    <Icon size={18} />
                  </div>
                )}

                <div className="relative z-10 p-4 sm:p-5">
                  <h3 className="font-display text-base font-medium text-white sm:text-lg">
                    {t(`activities.items.${item.id}.name`)}
                  </h3>
                  <p className="mt-1 text-xs leading-snug text-white/75 sm:text-sm">
                    {t(`activities.items.${item.id}.desc`)}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
