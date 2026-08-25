import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { MapPin, ExternalLink } from 'lucide-react'
import { resortInfo } from '../data/content'

export default function LocationMap() {
  const { t } = useTranslation()

  return (
    <section id="location" className="bg-pearl py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-ocean">
            {t('location.eyebrow')}
          </p>
          <h2 className="font-display text-3xl font-medium text-ink sm:text-4xl lg:text-5xl">
            {t('location.title')}
          </h2>
          <p className="mt-4 text-balance text-ink/70">{t('location.subtitle')}</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto mt-14 max-w-5xl overflow-hidden rounded-[2rem] border-8 border-white shadow-2xl"
        >
          <iframe
            title="Village des Fourmis location"
            src={resortInfo.mapEmbedUrl}
            className="h-[420px] w-full sm:h-[480px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="absolute bottom-5 start-5 flex items-center gap-3 rounded-2xl bg-white/95 px-5 py-3 shadow-xl backdrop-blur">
            <MapPin className="text-ocean" size={20} />
            <div>
              <p className="text-xs uppercase tracking-wide text-ink/50">
                {t('location.addressLabel')}
              </p>
              <p className="text-sm font-medium text-ink">{resortInfo.address}</p>
            </div>
            <a
              href={resortInfo.mapLinkUrl}
              target="_blank"
              rel="noreferrer"
              className="ms-2 flex h-9 w-9 items-center justify-center rounded-full bg-ocean text-white transition hover:bg-ocean-light"
              aria-label={t('location.openInMaps')}
            >
              <ExternalLink size={15} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
