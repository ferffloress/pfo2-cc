import { motion } from 'framer-motion'
import { PanelTag } from './SignatureFX'

const TESTIMONIALS = [
  {
    name: 'Lucía Bonet',
    role: 'Directora de Marca, Kaiju Sneakers',
    initials: 'LB',
    accent: 'crimson',
    quote:
      '“Ramen Estudio entendió nuestra marca mejor que nosotros mismos. El rebranding multiplicó por tres nuestras menciones en redes en menos de dos meses.”',
  },
  {
    name: 'Martín Aguirre',
    role: 'Fundador, Dōjō Coffee',
    initials: 'MA',
    accent: 'cyan',
    quote:
      '“Cada entregable se sentía como el episodio de una serie que no querés que termine. Profesionalismo total con una estética que nadie más tiene.”',
  },
  {
    name: 'Naomi Sato',
    role: 'Head of Growth, Nimbus Apps',
    initials: 'NS',
    accent: 'crimson',
    quote:
      '“Las campañas pagas que armaron bajaron nuestro costo de adquisición un 40%. Y encima quedaron hermosas. Volveríamos a trabajar con ellos sin dudarlo.”',
  },
]

const cardVariant = {
  hidden: { y: 30, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.5, ease: 'easeOut' } },
}

// Testimonios: 3 reseñas de clientes ficticios con avatar de iniciales.
export default function Testimonials() {
  return (
    <section id="testimonios" className="relative bg-paper text-ink py-24 overflow-hidden">
      <div className="absolute inset-0 halftone text-ink/10" />
      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <div className="text-center mb-14">
          <PanelTag index="03" label="Testimonios" light />
          <h2 className="font-display text-4xl sm:text-5xl uppercase">Voces de nuestro fandom</h2>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ staggerChildren: 0.12 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {TESTIMONIALS.map((t) => (
            <motion.div
              key={t.name}
              variants={cardVariant}
              className="relative panel bg-ink text-paper p-7 flex flex-col"
            >
              <span
                className={`font-display text-7xl absolute top-2 right-4 select-none ${
                  t.accent === 'crimson' ? 'text-crimson/25' : 'text-cyan/25'
                }`}
                aria-hidden="true"
              >
                “
              </span>
              <p className="relative font-body text-paper/85 leading-relaxed mb-6 grow">
                {t.quote}
              </p>
              <div className="flex items-center gap-3 mt-auto">
                <div
                  className={`w-11 h-11 flex items-center justify-center font-label text-sm border-2 border-ink ${
                    t.accent === 'crimson' ? 'bg-crimson text-ink' : 'bg-cyan text-ink'
                  }`}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="font-label tracking-wide uppercase text-sm">{t.name}</p>
                  <p className="text-xs text-paper/60">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
