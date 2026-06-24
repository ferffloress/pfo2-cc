import { motion } from 'framer-motion'
import { PanelTag } from './SignatureFX'
import Counter from './Counter'

const STATS = [
  { value: 8, suffix: '+', label: 'Años de trayectoria' },
  { value: 120, suffix: '+', label: 'Proyectos completados' },
  { value: 35, suffix: '', label: 'Clientes activos' },
]

const fadeUp = {
  hidden: { y: 24, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } },
}

// Sobre Nosotros: presentación de la agencia + stats con contador animado.
export default function About() {
  return (
    <section id="nosotros" className="relative bg-paper text-ink py-24 overflow-hidden">
      <div className="absolute inset-0 halftone text-ink/10" />
      <div className="relative max-w-5xl mx-auto px-5 sm:px-8 text-center">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={fadeUp}
        >
          <PanelTag index="01" label="Sobre nosotros" light />
          <h2 className="font-display text-4xl sm:text-5xl uppercase leading-tight">
            Somos el estudio que dibuja
            <br /> tu próximo arco narrativo.
          </h2>
          <p className="mt-6 text-lg text-ink/75 max-w-2xl mx-auto font-body">
            Ramen Estudio nació en 2017 de la obsesión compartida por el anime y el diseño
            de marcas. Mezclamos estrategia de marketing con una estética de cómic
            japonés para crear identidades que no pasan desapercibidas: cada campaña se
            construye como un capítulo, con su propio ritmo, tensión y clímax visual.
            Trabajamos con marcas que quieren dejar de competir por atención y empezar a
            generar fandom.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ staggerChildren: 0.15 }}
          className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6"
        >
          {STATS.map((stat) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              className="panel bg-ink text-paper px-6 py-10"
            >
              <div className="font-display text-5xl sm:text-6xl text-crimson">
                <Counter to={stat.value} suffix={stat.suffix} />
              </div>
              <p className="mt-3 font-label tracking-widest uppercase text-sm text-paper/80">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
