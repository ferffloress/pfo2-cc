const SOCIALS = [
  {
    label: 'Instagram',
    href: '#',
    path: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
      </>
    ),
  },
  {
    label: 'LinkedIn',
    href: '#',
    path: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M7 10v7M7 7v.01M11 17v-4.5c0-1.4 1-2.5 2.5-2.5S16 11.1 16 12.5V17M11 10v7" />
      </>
    ),
  },
  {
    label: 'Behance',
    href: '#',
    path: (
      <>
        <path d="M3 6h5.5a2.5 2.5 0 0 1 0 5H3V6Z" />
        <path d="M3 11h6a2.5 2.5 0 0 1 0 6H3v-6Z" />
        <path d="M14 14a3.5 3.5 0 1 0 7 0c0-2-1.5-3.5-3.5-3.5S14 12 14 14Z" />
        <path d="M14.5 11.5h6M15 8h5" />
      </>
    ),
  },
  {
    label: 'TikTok',
    href: '#',
    path: (
      <path d="M14 3v10.5a3.2 3.2 0 1 1-3.2-3.2c.4 0 .8.05 1.2.16V7.3a6.3 6.3 0 0 0-1.2-.1A6.4 6.4 0 1 0 17.2 13V9.4a6.8 6.8 0 0 0 3.8 1.1V7.3A4.6 4.6 0 0 1 17.2 3H14Z" />
    ),
  },
]

// Footer: logo repetido, redes sociales y tagline bilingüe.
export default function Footer() {
  return (
    <footer className="relative bg-ink border-t-2 border-crimson pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col items-center text-center gap-6">
          <a href="#inicio" className="flex items-center gap-3">
            <span className="font-jp font-black text-2xl text-crimson">ラーメン</span>
            <span className="font-label text-xl tracking-widest text-paper">RAMEN ESTUDIO</span>
          </a>

          <ul className="flex items-center gap-4">
            {SOCIALS.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  aria-label={social.label}
                  className="panel panel-hover w-11 h-11 flex items-center justify-center bg-ink-soft text-paper hover:text-crimson transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-5 h-5"
                    aria-hidden="true"
                  >
                    {social.path}
                  </svg>
                </a>
              </li>
            ))}
          </ul>

          <div>
            <p className="font-jp text-paper/80 text-base">物語は止まらない。</p>
            <p className="text-paper/50 text-sm font-body">La historia nunca se detiene.</p>
          </div>

          <p className="text-paper/40 text-xs font-body tracking-wide">
            © 2025 Ramen Estudio. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
