import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { ArrowUpRight } from 'lucide-react'
import { accommodationItems } from '../data/content'

export default function Accommodation() {
  const { t } = useTranslation()

  return (
    <section id="accommodation" className="bg-sand/30 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-ocean">
            {t('accommodation.eyebrow')}
          </p>
          <h2 className="font-display text-3xl font-medium text-ink sm:text-4xl lg:text-5xl">
            {t('accommodation.title')}
          </h2>
          <p className="mt-4 text-balance text-ink/70">{t('accommodation.subtitle')}</p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2">
          {accommodationItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.1 }}
              className="group relative overflow-hidden rounded-[2rem] bg-white shadow-sm"
            >
              <div className="relative h-72 overflow-hidden sm:h-80">
                <img
                  src={item.image}
                  alt={t(`accommodation.items.${item.id}.name`)}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
                {/* Porthole corner accent */}
                <div className="absolute right-5 top-5 h-10 w-10 rounded-full border-2 border-white/70 bg-white/10 backdrop-blur-sm" />
              </div>
              <div className="flex items-center justify-between gap-4 p-6">
                <div>
                  <h3 className="font-display text-xl font-medium text-ink">
                    {t(`accommodation.items.${item.id}.name`)}
                  </h3>
                  <p className="mt-1 text-sm text-ink/65">
                    {t(`accommodation.items.${item.id}.desc`)}
                  </p>
                </div>
                <a
                  href="#booking"
                  aria-label={t('accommodation.cta')}
                  className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-ocean text-white transition group-hover:bg-dawn group-hover:text-ink"
                >
                  <ArrowUpRight size={18} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
