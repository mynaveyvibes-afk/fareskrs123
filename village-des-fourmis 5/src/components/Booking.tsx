import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Calendar, Users, Home, User, Mail, Phone, Send, CheckCircle2 } from 'lucide-react'

interface BookingFormState {
  checkIn: string
  checkOut: string
  adults: number
  children: number
  accommodationType: string
  fullName: string
  email: string
  phone: string
  message: string
}

const initialState: BookingFormState = {
  checkIn: '',
  checkOut: '',
  adults: 2,
  children: 0,
  accommodationType: 'horizon',
  fullName: '',
  email: '',
  phone: '',
  message: '',
}

const fieldClass =
  'w-full rounded-xl border border-ink/15 bg-white py-3 ps-11 pe-4 text-sm text-ink placeholder:text-ink/40 focus:border-ocean focus:outline-none'

export default function Booking() {
  const { t } = useTranslation()
  const [form, setForm] = useState<BookingFormState>(initialState)
  const [submitted, setSubmitted] = useState(false)

  const update = <K extends keyof BookingFormState>(key: K, value: BookingFormState[K]) =>
    setForm((f) => ({ ...f, [key]: value }))

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    // Wire this up to your booking backend / email service.
    setSubmitted(true)
  }

  const accommodationOptions = ['horizon', 'colline', 'panorama', 'jardin']

  return (
    <section id="booking" className="relative overflow-hidden bg-ocean-deep py-24 sm:py-32">
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, white 2px, transparent 2px), radial-gradient(circle at 70% 60%, white 2px, transparent 2px)',
          backgroundSize: '80px 80px',
        }}
      />
      <div className="relative mx-auto max-w-3xl px-6 sm:px-8">
        <div className="mx-auto max-w-xl text-center">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-dawn">
            {t('booking.eyebrow')}
          </p>
          <h2 className="font-display text-3xl font-medium text-white sm:text-4xl lg:text-5xl">
            {t('booking.title')}
          </h2>
          <p className="mt-4 text-balance text-white/70">{t('booking.subtitle')}</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mt-12 rounded-[2rem] bg-pearl p-6 shadow-2xl sm:p-10"
        >
          {submitted ? (
            <div className="flex flex-col items-center gap-4 py-10 text-center">
              <CheckCircle2 size={48} className="text-ocean" />
              <p className="max-w-sm text-ink/80">{t('booking.success')}</p>
              <button
                onClick={() => {
                  setForm(initialState)
                  setSubmitted(false)
                }}
                className="mt-2 rounded-full bg-ocean px-6 py-2.5 text-sm font-medium text-white hover:bg-ocean-light"
              >
                {t('nav.bookNow')}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="relative block">
                  <Calendar className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-ocean" size={18} />
                  <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-ink/60">
                    {t('booking.checkIn')}
                  </span>
                  <input
                    required
                    type="date"
                    value={form.checkIn}
                    onChange={(e) => update('checkIn', e.target.value)}
                    className={fieldClass}
                  />
                </label>
                <label className="relative block">
                  <Calendar className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-ocean" size={18} />
                  <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-ink/60">
                    {t('booking.checkOut')}
                  </span>
                  <input
                    required
                    type="date"
                    value={form.checkOut}
                    onChange={(e) => update('checkOut', e.target.value)}
                    className={fieldClass}
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                <label className="relative block">
                  <Users className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-ocean" size={18} />
                  <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-ink/60">
                    {t('booking.adults')}
                  </span>
                  <input
                    required
                    type="number"
                    min={1}
                    value={form.adults}
                    onChange={(e) => update('adults', Number(e.target.value))}
                    className={fieldClass}
                  />
                </label>
                <label className="relative block">
                  <Users className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-ocean" size={18} />
                  <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-ink/60">
                    {t('booking.children')}
                  </span>
                  <input
                    type="number"
                    min={0}
                    value={form.children}
                    onChange={(e) => update('children', Number(e.target.value))}
                    className={fieldClass}
                  />
                </label>
                <label className="relative block">
                  <Home className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-ocean" size={18} />
                  <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-ink/60">
                    {t('booking.accommodationType')}
                  </span>
                  <select
                    value={form.accommodationType}
                    onChange={(e) => update('accommodationType', e.target.value)}
                    className={`${fieldClass} appearance-none`}
                  >
                    {accommodationOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {t(`booking.accommodationOptions.${opt}`)}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="relative block">
                  <User className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-ocean" size={18} />
                  <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-ink/60">
                    {t('booking.fullName')}
                  </span>
                  <input
                    required
                    type="text"
                    value={form.fullName}
                    onChange={(e) => update('fullName', e.target.value)}
                    className={fieldClass}
                  />
                </label>
                <label className="relative block">
                  <Mail className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-ocean" size={18} />
                  <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-ink/60">
                    {t('booking.email')}
                  </span>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => update('email', e.target.value)}
                    className={fieldClass}
                  />
                </label>
              </div>

              <label className="relative block">
                <Phone className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-ocean" size={18} />
                <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-ink/60">
                  {t('booking.phone')}
                </span>
                <input
                  required
                  type="tel"
                  value={form.phone}
                  onChange={(e) => update('phone', e.target.value)}
                  className={fieldClass}
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-ink/60">
                  {t('booking.message')}
                </span>
                <textarea
                  rows={3}
                  value={form.message}
                  onChange={(e) => update('message', e.target.value)}
                  className="w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/40 focus:border-ocean focus:outline-none"
                />
              </label>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-ocean py-3.5 text-sm font-medium text-white shadow-lg transition hover:bg-ocean-light"
              >
                <Send size={16} />
                {t('booking.submit')}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}
