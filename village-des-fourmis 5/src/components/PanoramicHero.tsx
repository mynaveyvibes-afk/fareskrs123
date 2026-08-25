import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, useMotionValue, useScroll, useTransform, animate } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { ChevronDown, Minus, Plus, Move } from 'lucide-react'
import { heroImages, panorama360Src } from '../data/content'
import True360Viewer from './True360Viewer'

// Floating particles — a summer-breeze / sea-mist atmosphere over the hero
function FloatingParticles({ count = 22 }: { count?: number }) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 2 + Math.random() * 4,
        duration: 10 + Math.random() * 14,
        delay: Math.random() * 10,
        drift: (Math.random() - 0.5) * 80,
      })),
    [count],
  )

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-white/70 backdrop-blur-sm"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            bottom: '-5%',
          }}
          animate={{
            y: ['0%', '-120vh'],
            x: [0, p.drift],
            opacity: [0, 0.9, 0.9, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  )
}

const CLAMP = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max)

export default function PanoramicHero() {
  const { t } = useTranslation()
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const [zoom, setZoom] = useState(1)
  const [dragged, setDragged] = useState(false)
  const [trackWidth, setTrackWidth] = useState(0)
  const [viewWidth, setViewWidth] = useState(0)

  const x = useMotionValue(0)

  // Parallax tied to page scroll — subtle cinematic drift as the user scrolls past the hero
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const parallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const parallaxScale = useTransform(scrollYProgress, [0, 1], [1, 1.08])
  const fade = useTransform(scrollYProgress, [0, 0.85, 1], [1, 1, 0])

  // Measure track/container for drag bounds and looping math
  useEffect(() => {
    function measure() {
      if (trackRef.current) setTrackWidth(trackRef.current.scrollWidth / zoom)
      if (containerRef.current) setViewWidth(containerRef.current.clientWidth)
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [zoom])

  const minX = Math.min(0, viewWidth - trackWidth)

  // Gentle autonomous drift when idle — "subtle cinematic movement"
  useEffect(() => {
    if (dragged || panorama360Src) return
    const controls = animate(x, [x.get(), minX * 0.4], {
      duration: 26,
      ease: 'easeInOut',
      onUpdate: (v) => x.set(v),
    })
    return () => controls.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dragged, minX])

  const handleZoom = (delta: number) => {
    setZoom((z) => CLAMP(Number((z + delta).toFixed(2)), 1, 2.2))
  }

  const use360 = Boolean(panorama360Src)

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative h-[100svh] min-h-[560px] w-full overflow-hidden bg-ocean-deep"
    >
      {use360 ? (
        <True360Viewer src={panorama360Src as string} />
      ) : (
        <motion.div
          ref={containerRef}
          className="absolute inset-0 h-full w-full cursor-grab touch-pan-y active:cursor-grabbing"
          style={{ y: parallaxY, scale: parallaxScale }}
        >
          <motion.div
            ref={trackRef}
            drag="x"
            dragConstraints={{ left: minX, right: 0 }}
            dragElastic={0.06}
            dragMomentum={true}
            onDragStart={() => setDragged(true)}
            style={{ x, transformOrigin: 'center center' }}
            animate={{ scale: zoom }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="flex h-full w-max select-none will-change-transform"
            onPointerDown={() => x.stop()}
          >
            {heroImages.map((src, i) => (
              <div
                key={src}
                className="relative h-full w-[100vw] flex-shrink-0 md:w-[70vw]"
              >
                <img
                  src={src}
                  alt=""
                  draggable={false}
                  className="h-full w-full object-cover"
                  loading={i === 0 ? 'eager' : 'lazy'}
                />
              </div>
            ))}
          </motion.div>
        </motion.div>
      )}

      {/* Ocean-tinted cinematic gradient */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-ocean-deep/30" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/30 via-transparent to-ink/30" />

      <FloatingParticles />

      {/* Content */}
      <motion.div
        style={{ opacity: fade }}
        className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white"
      >
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="mb-4 text-xs uppercase tracking-[0.4em] text-dawn/90 ltr-only"
        >
          {t('hero.eyebrow')}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-display text-5xl font-medium leading-[1.05] text-balance drop-shadow-lg sm:text-6xl md:text-7xl lg:text-8xl"
        >
          {t('hero.title')}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.65 }}
          className="mt-6 max-w-xl text-balance text-base text-white/90 sm:text-lg"
        >
          {t('hero.subtitle')}
        </motion.p>
        <motion.a
          href="#about"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="pointer-events-auto mt-10 inline-flex items-center gap-2 rounded-full bg-white/95 px-7 py-3 font-body text-sm font-medium text-ink shadow-xl transition hover:bg-dawn"
        >
          {t('hero.cta')}
        </motion.a>
      </motion.div>

      {/* Drag hint */}
      {!use360 && (
        <div className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 items-center justify-center gap-2 text-white/70">
          <motion.div
            animate={{ opacity: dragged ? 0 : [0.4, 1, 0.4] }}
            transition={{ duration: 2.4, repeat: Infinity }}
            className="flex items-center gap-2 rounded-full bg-ink/30 px-4 py-2 text-xs uppercase tracking-widest backdrop-blur-sm"
          >
            <Move size={14} />
            {t('hero.drag')}
          </motion.div>
        </div>
      )}

      {/* Zoom controls */}
      {!use360 && (
        <div className="absolute bottom-28 right-5 z-10 flex flex-col gap-2 sm:right-8">
          <button
            aria-label="Zoom in"
            onClick={() => handleZoom(0.2)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-ink shadow-lg backdrop-blur transition hover:bg-white"
          >
            <Plus size={18} />
          </button>
          <button
            aria-label="Zoom out"
            onClick={() => handleZoom(-0.2)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-ink shadow-lg backdrop-blur transition hover:bg-white"
          >
            <Minus size={18} />
          </button>
        </div>
      )}

      {/* Scroll cue */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-white/80"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">{t('hero.scroll')}</span>
        <ChevronDown size={18} />
      </motion.div>
    </section>
  )
}
