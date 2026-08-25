import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
}

export default function About() {
  const { t } = useTranslation()

  const stats = [
    { label: t('about.stat1Label'), value: t('about.stat1Value') },
    { label: t('about.stat2Label'), value: t('about.stat2Value') },
    { label: t('about.stat3Label'), value: t('about.stat3Value') },
  ]

  return (
    <section id="about" className="relative overflow-hidden bg-pearl py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 sm:px-8 lg:grid-cols-2">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={fadeUp}
        >
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-ocean">
            {t('about.eyebrow')}
          </p>
          <h2 className="font-display text-3xl font-medium leading-tight text-ink sm:text-4xl lg:text-5xl">
            {t('about.title')}
          </h2>
          <p className="mt-6 text-balance text-base leading-relaxed text-ink/75 sm:text-lg">
            {t('about.body1')}
          </p>
          <p className="mt-4 text-balance text-base leading-relaxed text-ink/75 sm:text-lg">
            {t('about.body2')}
          </p>

          <div className="mt-10 grid grid-cols-3 gap-6 border-t border-ink/10 pt-8">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="font-display text-3xl font-medium text-ocean sm:text-4xl">
                  {s.value}
                </p>
                <p className="mt-1 text-xs uppercase tracking-wide text-ink/60">{s.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="relative flex items-center justify-center"
        >
          <div className="porthole-frame aspect-square w-full max-w-md">
            <img
              src="/images/accommodation/villa-exterior.jpg"
              alt="Village des Fourmis architecture"
              className="h-full w-full object-cover"
            />
          </div>
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-6 -left-4 h-28 w-28 overflow-hidden rounded-full border-4 border-pearl shadow-xl sm:-left-8 sm:h-36 sm:w-36"
          >
            <img
              src="/images/gallery/gallery-03.jpg"
              alt="Sunset over the bay"
              className="h-full w-full object-cover"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
