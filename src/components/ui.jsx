import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, Star, X } from 'lucide-react'
import { NAV, FOOTER_LINKS, IDENTITY, FORM_WEB, EXTERNAL } from '../content.js'

export function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      <div className="absolute inset-0 bg-navy-950" />
      {/* Lumières douces : bleu en haut, bleu pétrole à gauche, violet profond en bas à droite */}
      <div className="absolute inset-0" style={{ background: 'radial-gradient(55% 45% at 50% -5%, rgba(59,108,224,0.30) 0%, rgba(59,108,224,0.08) 50%, transparent 80%), radial-gradient(50% 45% at 0% 50%, rgba(23,74,101,0.8) 0%, rgba(23,74,101,0.25) 45%, transparent 75%), radial-gradient(60% 55% at 100% 90%, rgba(73,52,119,0.85) 0%, rgba(73,52,119,0.28) 45%, transparent 75%)' }} />
      <div className="bg-grid absolute inset-0" />
      <div className="bg-grain absolute inset-0" />
    </div>
  )
}

const FADE = '.fade-up, .fade-up-1, .fade-up-2, .fade-up-3, .fade-up-4'
export function RevealOnScroll() {
  useEffect(() => {
    document.documentElement.classList.remove('no-js')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in-view')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    )
    document.querySelectorAll(FADE).forEach((el) => io.observe(el))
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
  const ext = cta.href.startsWith('http') ? EXTERNAL : {}
  const [open, setOpen] = useState(false)
  const isCurrent = (href) => href === current
  const links = pageNav(current)
  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-navy-950/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-3 px-5 py-2.5 lg:gap-6 lg:px-6 lg:py-5">
        <a href="/" aria-label="Agence Novara, accueil"><Logo compact className="text-[15px] lg:text-lg" /></a>
        <nav className="hidden gap-5 whitespace-nowrap text-sm font-medium text-slate-body lg:flex xl:gap-7" aria-label="Navigation principale">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              aria-current={isCurrent(l.href) ? 'page' : undefined}
              className={`transition-colors duration-200 hover:text-white ${isCurrent(l.href) ? 'text-white' : ''}`}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href={cta.href}
          {...ext}
          className="hidden flex-none items-center gap-1.5 whitespace-nowrap rounded-full bg-blue-glow px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 active:scale-[0.97] hover:bg-blue-deep lg:inline-flex"
        >
          <span className="xl:hidden">{cta.short || cta.label}</span>
          <span className="hidden xl:inline">{cta.label}</span> <ArrowUpRight size={15} />
        </a>
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={cta.href}
            {...ext}
            className="rounded-full bg-blue-glow px-3.5 py-1.5 text-[13px] font-semibold text-white transition-colors duration-200 active:scale-[0.97] hover:bg-blue-deep"
          >
            {cta.short || cta.label}
          </a>
          <button type="button" onClick={() => setOpen((o) => !o)} aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open} className="flex h-10 w-10 items-center justify-center text-white">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {/* Onglets mobiles : passer d'une offre à l'autre, toujours visibles en haut */}
      <div className="mx-auto max-w-[1180px] px-5 pb-2.5 lg:hidden">
        <nav className="grid grid-cols-2 gap-1 rounded-xl border border-white/10 bg-white/[0.04] p-0.5" aria-label="Nos offres">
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
                className={`rounded-[10px] py-1.5 text-center text-[13px] font-semibold transition-colors duration-200 ${active ? 'bg-blue-glow text-white' : 'text-slate-body hover:text-white'}`}
                style={active ? { boxShadow: '0 14px 26px -14px rgba(2,6,23,0.85)' } : undefined}
              >
                {t.label}
              </a>
            )
          })}
        </nav>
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
            <a href={cta.href} {...ext} onClick={() => setOpen(false)} className="my-4 rounded-xl bg-blue-glow px-5 py-3 text-center text-sm font-semibold text-white">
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

export function Stars({ rating, size = 16 }) {
  return (
    <div className="flex gap-0.5 text-blue-soft">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={size} fill={i < rating ? 'currentColor' : 'none'} className={i < rating ? '' : 'text-white/20'} />
      ))}
    </div>
  )
}

export const inputCls =
  'w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-body/70 focus:border-blue-glow focus:outline-none'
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
