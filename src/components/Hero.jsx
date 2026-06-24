import { motion } from 'framer-motion'
import { SpeedBurst } from './SignatureFX'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
}
const item = {
  hidden: { y: 28, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } },
}

// Hero: titular + halo de speed lines giratorio (firma visual del sitio).
export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden bg-ink"
    >
      {/* Halftone de fondo */}
      <div className="absolute inset-0 halftone text-ink-line opacity-60" />
      {/* Glow radial cian/crimson */}
      <div className="absolute -top-32 -right-32 w-[36rem] h-[36rem] rounded-full bg-crimson/20 blur-3xl" />
      <div className="absolute bottom-0 -left-24 w-[28rem] h-[28rem] rounded-full bg-cyan/15 blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 grid md:grid-cols-2 gap-12 items-center w-full">
        <motion.div initial="hidden" animate="show" variants={container}>
          <motion.div
            variants={item}
            className="font-label tracking-widest uppercase text-cyan text-sm mb-4 flex items-center gap-3"
          >
            <span className="h-px w-10 bg-cyan" />
            Agencia creativa · Estudio 042
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display text-5xl sm:text-6xl md:text-7xl leading-[0.95] uppercase text-paper"
          >
            Tu marca, <span className="text-crimson text-glow-crimson">a toda velocidad.</span>
          </motion.h1>

          <motion.p variants={item} className="mt-6 text-lg text-paper/80 max-w-md font-body">
            Branding, contenido y campañas con la energía de un climax de anime.
            Diseñamos estudios de marca que se sienten como un opening: directos,
            intensos y memorables desde el primer fotograma.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap gap-4">
            <a
              href="#contacto"
              className="panel panel-hover panel-press bg-crimson text-ink font-label tracking-widest uppercase px-7 py-3.5"
            >
              Trabajemos juntos
            </a>
            <a
              href="#servicios"
              className="panel-light panel-hover panel-press text-paper font-label tracking-widest uppercase px-7 py-3.5"
            >
              Ver servicios
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
          className="relative aspect-square flex items-center justify-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 motion-reduce:animate-none"
          >
            <SpeedBurst className="w-full h-full" color="rgba(255,31,77,0.55)" lines={36} />
          </motion.div>
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-8 motion-reduce:animate-none"
          >
            <SpeedBurst className="w-full h-full" color="rgba(46,230,214,0.4)" lines={24} />
          </motion.div>

          <div className="panel-crimson relative z-10 bg-ink-soft w-52 h-52 sm:w-64 sm:h-64 flex items-center justify-center">
            <span className="font-jp font-black text-7xl sm:text-8xl text-paper">麺</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
