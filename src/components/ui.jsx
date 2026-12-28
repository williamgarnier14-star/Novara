import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react'
import { NAV, FOOTER_LINKS, IDENTITY, FORM_WEB } from '../content.js'

export function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      <div className="absolute inset-0 bg-navy-950" />
      {/* Lumières douces : bleu en haut, puis la couleur de la page (bleu pétrole) */}
      <div className="bg-lights absolute inset-0" />
      <div className="bg-grid absolute inset-0" />
      <div className="bg-grain absolute inset-0" />
    </div>
  )
}

// Les blocs sous l'écran glissent légèrement à leur arrivée. Le contenu, lui, est toujours
// visible : sans JavaScript, avant son chargement et lors d'un saut vers une ancre.
export function RevealOnScroll() {
  useEffect(() => {
    document.documentElement.classList.remove('no-js')
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return
        e.target.classList.remove('reveal-wait')
        io.unobserve(e.target)
      })
    })
    document.querySelectorAll('.fade-up').forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) return
      el.classList.add('reveal-wait')
      io.observe(el)
    })
    return () => io.disconnect()
  }, [])
  return null
}

export function ScrollProgress() {
  const bar = useRef(null)
  useEffect(() => {
    function update() {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const pct = max > 0 ? (window.scrollY / max) * 100 : 0
      if (bar.current) bar.current.style.width = `${pct}%`
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
  return (
    <div className="fixed inset-x-0 top-0 z-[60] h-[3px]" aria-hidden="true">
      <div ref={bar} className="h-full bg-blue-glow transition-[width] duration-100 ease-linear" style={{ width: '0%' }} />
    </div>
  )
}

export function Logo({ className = 'text-lg', size = 46, compact = false }) {
  return (
    <span className={`inline-flex items-center ${compact ? 'gap-2.5 lg:gap-3.5' : 'gap-3.5'} ${className}`}>
      <img
        src="/logo-novara.png"
        alt=""
        width={size}
        height={size}
        className={`flex-none rounded-full ${compact ? 'h-9 w-9 lg:h-[46px] lg:w-[46px]' : ''}`}
        style={{ ...(compact ? {} : { width: size, height: size }), boxShadow: '0 14px 26px -14px rgba(2,6,23,0.85)' }}
      />
      <span className="font-display font-semibold tracking-[0.04em] text-white">
        <span className="whitespace-nowrap">AGENCE NOVARA</span>
      </span>
    </span>
  )
}

// Sur la page Automatisations, « Tarifs » et « Contact » restent sur la page
export function pageNav(current) {
  if (current !== '/automatisations') return NAV
  return NAV.map((l) =>
    l.label === 'Tarifs' ? { ...l, href: '/automatisations#tarifs' }
      : l.label === 'Contact' ? { ...l, href: '/automatisations#questionnaire' }
      : l,
  )
}

export function Header({ current = '/', cta = { label: 'Démarrer mon projet', short: 'Démarrer', href: FORM_WEB } }) {
  const [open, setOpen] = useState(false)
  const isCurrent = (href) => href === current
  const links = pageNav(current)
  return (
    // Questionnaire sur mobile : l'en-tête défile avec la page, pour laisser la place au clavier
    <header className={`${current === '/questionnaire' ? 'relative lg:sticky' : 'sticky'} top-0 z-50 border-b border-white/[0.06] bg-navy-950/70 backdrop-blur-md`}>
      <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-3 px-5 py-2.5 max-[359px]:gap-1 max-[359px]:px-3 lg:gap-6 lg:px-6 lg:py-5">
        <a href="/" aria-label="Agence Novara, accueil"><Logo compact className="text-[15px] max-[359px]:text-[12px] lg:text-lg" /></a>
        <nav className="hidden gap-5 whitespace-nowrap text-sm font-medium text-slate-body lg:flex xl:gap-6" aria-label="Navigation principale">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              aria-current={isCurrent(l.href) ? 'page' : undefined}
              className={`transition-colors duration-200 hover:text-white ${l.href === '/questionnaire' ? 'hidden min-[1440px]:inline' : ''} ${isCurrent(l.href) ? 'text-white' : ''}`}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a href={`tel:${IDENTITY.phoneIntl}`} aria-label={`Appeler le ${IDENTITY.phone}`} className="hidden min-h-11 flex-none items-center gap-2 whitespace-nowrap text-sm font-semibold text-white transition-colors duration-200 hover:text-blue-soft lg:inline-flex">
          <Phone size={16} /> <span className="hidden min-[1120px]:inline">{IDENTITY.phone}</span>
        </a>
        <a
          href={cta.href}
          className="hidden flex-none items-center gap-1.5 whitespace-nowrap rounded-full bg-blue-glow px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 active:scale-[0.97] hover:bg-blue-deep lg:inline-flex"
        >
          <span className="xl:hidden">{cta.short || cta.label}</span>
          <span className="hidden xl:inline">{cta.label}</span> <ArrowUpRight size={15} />
        </a>
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={cta.href}
              className="inline-flex min-h-11 items-center rounded-full bg-blue-glow px-4 text-[13.5px] font-semibold text-white transition-colors duration-200 active:scale-[0.97] hover:bg-blue-deep"
          >
            {cta.short || cta.label}
          </a>
          <button type="button" onClick={() => setOpen((o) => !o)} aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open} className="flex h-11 w-11 items-center justify-center text-white">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {/* Onglets mobiles : passer d'une offre à l'autre, toujours visibles en haut */}
      <div className="mx-auto flex max-w-[1180px] items-stretch gap-2 px-5 pb-2.5 max-[359px]:px-3 lg:hidden">
        <nav className="grid flex-1 grid-cols-2 gap-1 rounded-xl border border-white/10 bg-white/[0.04] p-0.5" aria-label="Offres">
          {[
            { label: 'Site web', href: '/' },
            { label: 'Automatisation', href: '/automatisations' },
          ].map((t) => {
            const active = current === t.href
            return (
              <a
                key={t.href}
                href={t.href}
                aria-current={active ? 'page' : undefined}
                className={`flex min-h-10 items-center justify-center rounded-[10px] text-center text-[13px] font-semibold transition-colors duration-200 ${active ? 'bg-blue-glow text-white' : 'text-slate-body hover:text-white'}`}
                style={active ? { boxShadow: '0 14px 26px -14px rgba(2,6,23,0.85)' } : undefined}
              >
                {t.label}
              </a>
            )
          })}
        </nav>
        <a href={`tel:${IDENTITY.phoneIntl}`} aria-label={`Appeler le ${IDENTITY.phone}`} className="inline-flex flex-none items-center gap-1.5 rounded-xl border border-blue-soft/60 px-3 text-[13px] font-semibold text-white">
          <Phone size={15} /> Appeler
        </a>
      </div>
      {open && (
        <div className="border-b border-white/[0.06] bg-navy-900 lg:hidden">
          <nav className="mx-auto flex max-w-[1180px] flex-col px-6" aria-label="Navigation mobile">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={isCurrent(l.href) ? 'page' : undefined}
                className={`border-t border-white/[0.05] py-3.5 text-base ${isCurrent(l.href) ? 'text-white' : 'text-slate-body'}`}
              >
                {l.label}
              </a>
            ))}
            <a href={cta.href} onClick={() => setOpen(false)} className="my-4 rounded-xl bg-blue-glow px-5 py-3 text-center text-sm font-semibold text-white">
              {cta.label}
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}

export function Footer({ current = '/' }) {
  const footerLinks = current === '/automatisations' ? FOOTER_LINKS.map((l) => (l.label === 'Contact' ? { ...l, href: '/automatisations#questionnaire' } : l)) : FOOTER_LINKS
  return (
    <footer className="border-t border-white/[0.06] px-6 py-10">
      <div className="mx-auto flex max-w-[1180px] flex-col items-center justify-between gap-5 md:flex-row">
        <Logo className="text-sm" size={36} />
        <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-[13px] text-slate-body" aria-label="Liens utiles">
          {footerLinks.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors duration-200 hover:text-white">{l.label}</a>
          ))}
        </nav>
        <p className="text-[13px] text-slate-body">© 2026 {IDENTITY.brand}</p>
      </div>
      <address className="mx-auto mt-6 flex max-w-[1180px] flex-col items-center gap-x-6 gap-y-2 border-t border-white/[0.06] pt-6 text-center text-[13px] not-italic text-slate-body md:flex-row md:justify-center">
        <a href={`tel:${IDENTITY.phoneIntl}`} className="transition-colors duration-200 hover:text-white">{IDENTITY.phone}</a>
        <a href={`mailto:${IDENTITY.email}`} className="transition-colors duration-200 hover:text-white">{IDENTITY.email}</a>
        <span>{IDENTITY.street}, {IDENTITY.postalCode} {IDENTITY.city} · {IDENTITY.region}</span>
      </address>
    </footer>
  )
}

export function SectionHead({ eyebrow, title, className = '', id }) {
  return (
    <div className="text-center">
      <span className="fade-up stripes mx-auto flex h-5 w-fit items-end gap-[3px]" aria-hidden="true">
        <i className="block h-full w-[2px] rounded-full bg-blue-soft/70" />
        <i className="block h-full w-[2px] rounded-full bg-blue-soft/70" />
        <i className="block h-full w-[2px] rounded-full bg-blue-glow" />
      </span>
      <h2 id={id} className={`fade-up fade-up-1 mt-4 text-3xl font-bold tracking-tight text-white md:text-4xl ${className}`}>{title}</h2>
    </div>
  )
}

export const card = 'rounded-2xl glow-card'

export function Shell({ current, cta, children }) {
  return (
    <>
      <Background />
      <RevealOnScroll />
      <ScrollProgress />
      <div className="relative z-10">
        <Header current={current} cta={cta} />
        <main>{children}</main>
        <Footer current={current} />
      </div>
    </>
  )
}
