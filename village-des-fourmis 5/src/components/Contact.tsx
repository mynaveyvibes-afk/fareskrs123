import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Phone, MapPin } from 'lucide-react'
import { resortInfo } from '../data/content'

export default function Contact() {
  const { t } = useTranslation()

  return (
    <section id="contact" className="bg-sand/30 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-ocean">
            {t('contact.eyebrow')}
          </p>
          <h2 className="font-display text-3xl font-medium text-ink sm:text-4xl lg:text-5xl">
            {t('contact.title')}
          </h2>
        </div>

        <div className="mx-auto mt-14 grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-2">
          <motion.a
            href={`tel:${resortInfo.phoneHref}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-4 rounded-2xl bg-white p-6 shadow-sm transition hover:shadow-md"
          >
            <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-ocean/10 text-ocean">
              <Phone size={20} />
            </span>
            <div>
              <p className="text-xs uppercase tracking-wide text-ink/50">
                {t('contact.phoneLabel')}
              </p>
              <p dir="ltr" className="text-base font-medium text-ink">
                {resortInfo.phone}
              </p>
            </div>
          </motion.a>

          <motion.a
            href={resortInfo.mapLinkUrl}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center gap-4 rounded-2xl bg-white p-6 shadow-sm transition hover:shadow-md"
          >
            <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-ocean/10 text-ocean">
              <MapPin size={20} />
            </span>
            <div>
              <p className="text-xs uppercase tracking-wide text-ink/50">
                {t('contact.locationLabel')}
              </p>
              <p className="text-base font-medium text-ink">{t('contact.addressValue')}</p>
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  )
}
