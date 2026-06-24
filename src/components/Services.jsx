import { motion } from 'framer-motion'
import { CornerMarks, PanelTag } from './SignatureFX'

const ICONS = {
  branding: (
    <path d="M12 2 4 6v6c0 5 3.6 8.4 8 10 4.4-1.6 8-5 8-10V6l-8-4Z" />
  ),
  social: (
    <>
      <circle cx="7" cy="12" r="3" />
      <circle cx="17" cy="6" r="3" />
      <circle cx="17" cy="18" r="3" />
      <path d="M9.6 10.6 14.4 7.4M9.6 13.4l4.8 3.2" />
    </>
  ),
  content: (
    <>
      <rect x="3" y="4" width="18" height="13" rx="1.5" />
      <path d="M9 21h6M12 17v4" />
      <path d="m9.5 8 4 2.5-4 2.5Z" />
    </>
  ),
  web: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="1.5" />
      <path d="M3 9h18M7 4v5" />
    </>
  ),
  ads: (
    <>
      <path d="M3 11h4l5-5v12l-5-5H3v-2Z" />
      <path d="M15 9a3 3 0 0 1 0 6M18 6a6 6 0 0 1 0 12" />
    </>
  ),
  strategy: (
    <>
      <path d="M4 19V11M10 19V5M16 19v-8M22 19H2" />
    </>
  ),
}

const SERVICES = [
  {
    icon: 'branding',
    title: 'Branding & Identidad Visual',
    desc: 'Construimos universos de marca completos: logo, paleta, tipografía y un sistema visual con tanta personalidad como un protagonista shonen.',
  },
  {
    icon: 'social',
    title: 'Social Media Management',
    desc: 'Calendarios, comunidad y contenido diario para que tu marca tenga presencia constante sin perder coherencia narrativa.',
  },
  {
    icon: 'content',
    title: 'Producción de Contenido',
    desc: 'Fotografía, video y motion graphics con dirección de arte propia, pensados para detener el scroll en dos segundos.',
  },
  {
    icon: 'web',
    title: 'Diseño Web & UX',
    desc: 'Sitios e interfaces rápidas, accesibles y memorables — experiencias digitales con la misma intención de cada frame de un opening.',
  },
  {
    icon: 'ads',
    title: 'Campañas Pagas (SEM/Meta Ads)',
    desc: 'Estrategias de adquisición basadas en datos: segmentación precisa, creatividades de alto impacto y optimización constante.',
  },
  {
    icon: 'strategy',
    title: 'Estrategia Digital',
    desc: 'Investigación, posicionamiento y roadmap de contenidos para que cada acción responda a un objetivo de negocio real.',
  },
]

const cardVariant = {
  hidden: { y: 30, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.5, ease: 'easeOut' } },
}

// Servicios: grid de 6 cards con borde duro tipo panel manga + ícono propio.
export default function Services() {
  return (
    <section id="servicios" className="relative bg-ink py-24 overflow-hidden">
      <div className="absolute inset-0 halftone text-ink-line opacity-50" />
      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <div className="text-center mb-14">
          <PanelTag index="02" label="Servicios" />
          <h2 className="font-display text-4xl sm:text-5xl uppercase text-paper">
            Nuestro arsenal creativo
          </h2>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          transition={{ staggerChildren: 0.1 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.title}
              variants={cardVariant}
              className="panel panel-hover relative bg-ink-soft p-7 group"
            >
              <CornerMarks color={i % 2 === 0 ? 'var(--color-crimson)' : 'var(--color-cyan)'} />
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke={i % 2 === 0 ? 'var(--color-crimson)' : 'var(--color-cyan)'}
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-10 h-10 mb-5 group-hover:scale-110 transition-transform"
              >
                {ICONS[service.icon]}
              </svg>
              <h3 className="font-label text-xl tracking-wide uppercase text-paper mb-2">
                {service.title}
              </h3>
              <p className="text-paper/70 text-sm leading-relaxed font-body">{service.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
