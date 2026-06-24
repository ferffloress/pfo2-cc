// Elemento visual firma de Ramen Estudio: speed lines radiales (acción manga)
// + marcas de esquina tipo viñeta. Se repite en Hero, Servicios y CTA final
// para que sea el motivo recordable del sitio.

/** Ráfaga de líneas de velocidad radiales, como un impacto de manga. */
export function SpeedBurst({ className = '', color = 'var(--color-crimson)', lines = 28 }) {
  const rays = Array.from({ length: lines }, (_, i) => {
    const angle = (360 / lines) * i
    const length = 36 + ((i * 7) % 22)
    return (
      <line
        key={i}
        x1="50"
        y1="50"
        x2={50 + length * Math.cos((angle * Math.PI) / 180)}
        y2={50 + length * Math.sin((angle * Math.PI) / 180)}
        stroke={color}
        strokeWidth={i % 3 === 0 ? 1.4 : 0.6}
        strokeLinecap="round"
      />
    )
  })
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      {rays}
    </svg>
  )
}

/** Marcas de esquina HUD/viñeta — enmarcan una sección como si fuera un panel. */
export function CornerMarks({ color = 'currentColor', size = 22 }) {
  const stroke = { stroke: color, strokeWidth: 3, fill: 'none' }
  return (
    <>
      <svg
        className="absolute -top-2 -left-2 pointer-events-none"
        width={size}
        height={size}
        viewBox="0 0 22 22"
        aria-hidden="true"
      >
        <path d="M22 1 H1 V22" {...stroke} />
      </svg>
      <svg
        className="absolute -top-2 -right-2 pointer-events-none"
        width={size}
        height={size}
        viewBox="0 0 22 22"
        aria-hidden="true"
      >
        <path d="M0 1 H21 V22" {...stroke} />
      </svg>
      <svg
        className="absolute -bottom-2 -left-2 pointer-events-none"
        width={size}
        height={size}
        viewBox="0 0 22 22"
        aria-hidden="true"
      >
        <path d="M22 21 H1 V0" {...stroke} />
      </svg>
      <svg
        className="absolute -bottom-2 -right-2 pointer-events-none"
        width={size}
        height={size}
        viewBox="0 0 22 22"
        aria-hidden="true"
      >
        <path d="M0 21 H21 V0" {...stroke} />
      </svg>
    </>
  )
}

/** Etiqueta tipo "número de panel" usada como eyebrow de sección. */
export function PanelTag({ index, label, light = false }) {
  return (
    <div
      className={`inline-flex items-center gap-2 px-3 py-1 mb-5 font-label text-sm tracking-[0.2em] uppercase ${
        light ? 'text-ink bg-paper' : 'text-paper bg-ink'
      } border-2 border-crimson`}
    >
      <span className="text-crimson">{index}</span>
      <span>{label}</span>
    </div>
  )
}
