import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { PanelTag, SpeedBurst } from './SignatureFX'

const SERVICES = [
  'Branding & Identidad Visual',
  'Social Media Management',
  'Producción de Contenido',
  'Diseño Web & UX',
  'Campañas Pagas (SEM/Meta Ads)',
  'Estrategia Digital',
]

const initialForm = { nombre: '', email: '', empresa: '', servicio: '', mensaje: '' }

const inputClasses =
  'w-full bg-ink-soft border-2 border-ink-line focus:border-crimson focus:outline-none text-paper placeholder:text-paper/40 px-4 py-3 transition-colors'

// Formulario de contacto: sin backend, simula envío y muestra estado de éxito.
export default function ContactForm() {
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setForm(initialForm)
  }

  return (
    <section id="contacto" className="relative bg-ink py-24 overflow-hidden">
      <div className="absolute inset-0 halftone text-ink-line opacity-50" />
      <div className="relative max-w-3xl mx-auto px-5 sm:px-8">
        <div className="text-center mb-12">
          <PanelTag index="04" label="Contacto" />
          <h2 className="font-display text-4xl sm:text-5xl uppercase text-paper">
            Contanos tu próxima saga
          </h2>
          <p className="mt-4 text-paper/70 font-body">
            Completá el formulario y te respondemos en menos de 48hs con una propuesta.
          </p>
        </div>

        <div className="panel-crimson relative bg-ink-soft p-7 sm:p-10">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="relative text-center py-10"
              >
                <SpeedBurst
                  className="absolute inset-0 w-full h-full opacity-40 -z-0"
                  color="var(--color-crimson)"
                  lines={20}
                />
                <div className="relative z-10">
                  <p className="font-jp font-black text-5xl text-crimson mb-4">完了</p>
                  <h3 className="font-display text-3xl uppercase text-paper mb-2">
                    ¡Mensaje enviado!
                  </h3>
                  <p className="text-paper/75 font-body max-w-sm mx-auto">
                    Recibimos tu proyecto. Nuestro equipo te va a contactar muy pronto para
                    coordinar el próximo paso.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="panel panel-hover panel-press mt-8 bg-crimson text-ink font-label tracking-widest uppercase px-6 py-3"
                  >
                    Enviar otro mensaje
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="grid sm:grid-cols-2 gap-5"
              >
                <div className="sm:col-span-1">
                  <label htmlFor="nombre" className="block font-label tracking-wide uppercase text-sm text-paper/80 mb-2">
                    Nombre
                  </label>
                  <input
                    id="nombre"
                    name="nombre"
                    type="text"
                    required
                    value={form.nombre}
                    onChange={handleChange}
                    placeholder="Tu nombre"
                    className={inputClasses}
                  />
                </div>

                <div className="sm:col-span-1">
                  <label htmlFor="email" className="block font-label tracking-wide uppercase text-sm text-paper/80 mb-2">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="tu@email.com"
                    className={inputClasses}
                  />
                </div>

                <div className="sm:col-span-1">
                  <label htmlFor="empresa" className="block font-label tracking-wide uppercase text-sm text-paper/80 mb-2">
                    Empresa <span className="text-paper/40">(opcional)</span>
                  </label>
                  <input
                    id="empresa"
                    name="empresa"
                    type="text"
                    value={form.empresa}
                    onChange={handleChange}
                    placeholder="Nombre de tu empresa"
                    className={inputClasses}
                  />
                </div>

                <div className="sm:col-span-1">
                  <label htmlFor="servicio" className="block font-label tracking-wide uppercase text-sm text-paper/80 mb-2">
                    Servicio de interés
                  </label>
                  <select
                    id="servicio"
                    name="servicio"
                    required
                    value={form.servicio}
                    onChange={handleChange}
                    className={inputClasses}
                  >
                    <option value="" disabled>
                      Elegí un servicio
                    </option>
                    {SERVICES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="mensaje" className="block font-label tracking-wide uppercase text-sm text-paper/80 mb-2">
                    Mensaje
                  </label>
                  <textarea
                    id="mensaje"
                    name="mensaje"
                    required
                    rows={5}
                    value={form.mensaje}
                    onChange={handleChange}
                    placeholder="Contanos sobre tu proyecto..."
                    className={`${inputClasses} resize-none`}
                  />
                </div>

                <div className="sm:col-span-2 flex justify-center mt-2">
                  <button
                    type="submit"
                    className="panel panel-hover panel-press bg-crimson text-ink font-label tracking-widest uppercase px-9 py-3.5"
                  >
                    Mandanos tu proyecto
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
