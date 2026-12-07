import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, Star, X } from 'lucide-react'
import { NAV, FOOTER_LINKS, IDENTITY, FORM_WEB, EXTERNAL } from '../content.js'

export function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      <div className="absolute inset-0 bg-navy-950" />
      <div
        className="animate-breathe absolute h-[900px] w-[900px] rounded-full blur-[120px]"
        style={{ top: '-200px', right: '-200px', background: 'radial-gradient(circle, rgba(59,108,224,0.18) 0%, transparent 70%)' }}
      />
      <div
        className="animate-breathe absolute h-[600px] w-[600px] rounded-full blur-[100px]"
        style={{ bottom: '-150px', left: '-100px', background: 'radial-gradient(circle, rgba(110,143,232,0.10) 0%, transparent 70%)', animationDelay: '2s' }}
      />
      <svg className="n-motif absolute -right-24 top-24 h-[620px] w-[620px] opacity-[0.07] md:right-0" viewBox="0 0 24 24" fill="none" stroke="#6E8FE8" strokeWidth="0.35">
        <path d="M2.5 2V22M4.4 2V22M6.3 2V22M17.7 2V22M19.6 2V22M21.5 2V22" />
        <path d="M6.3 2.3L17.7 16.8M6.3 4.9L17.7 19.4M6.3 7.5L17.7 22" />
      </svg>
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
      <span className="font-semibold tracking-[0.12em] text-white">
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
            <a href={cta.href} {...ext} onClick={() => setOpen(false)} className="btn-primary my-4">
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
  const offers = [
    { label: 'Création de sites web', href: '/' },
    { label: 'Automatisation IA', href: '/automatisations' },
    { label: 'À propos', href: '/a-propos' },
  ]
  const col = 'flex flex-col gap-2.5 text-[14px] text-slate-body'
  return (
    <footer className="border-t border-white/[0.07] pb-10 pt-16 md:pt-20">
      <div className="mx-auto grid max-w-[1180px] gap-10 px-6 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo className="text-sm" size={40} />
          <p className="mt-5 max-w-sm text-[14.5px] leading-relaxed text-slate-body">
            Sites web et automatisations pour les indépendants et les petites entreprises, depuis le {IDENTITY.region}.
          </p>
        </div>
        <nav className="md:col-span-3 md:col-start-7" aria-label="Nos offres">
          <p className="eyebrow">Offres</p>
          <ul className={`mt-5 ${col}`}>
            {offers.map((l) => <li key={l.href}><a href={l.href} className="transition-colors duration-200 hover:text-white">{l.label}</a></li>)}
          </ul>
        </nav>
        <nav className="md:col-span-3" aria-label="Liens utiles">
          <p className="eyebrow">Informations</p>
          <ul className={`mt-5 ${col}`}>
            {footerLinks.map((l) => <li key={l.href}><a href={l.href} className="transition-colors duration-200 hover:text-white">{l.label}</a></li>)}
          </ul>
        </nav>
      </div>
      <div className="mx-auto mt-14 max-w-[1180px] px-6">
        <div className="flex flex-col justify-between gap-2 border-t border-white/[0.07] pt-6 text-[13px] text-slate-body sm:flex-row">
          <p>© 2026 {IDENTITY.brand}</p>
          <p>{IDENTITY.region}, Bretagne</p>
        </div>
      </div>
    </footer>
  )
}

// Titre de section éditorial : petite ligne + rubrique, grand titre en serif,
// et un court texte d'introduction à droite sur ordinateur.
export function SectionHead({ eyebrow, title, intro, id, className = '' }) {
  return (
    <div className={`grid gap-5 md:grid-cols-12 md:items-end md:gap-10 ${className}`}>
      <div className="md:col-span-7">
        <p className="fade-up eyebrow">{eyebrow}</p>
        <h2 id={id} className="fade-up fade-up-1 title-xl mt-5">{title}</h2>
      </div>
      {intro && <p className="fade-up fade-up-2 text-[15.5px] leading-relaxed text-slate-body md:col-span-5 md:pb-2">{intro}</p>}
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
export const card = 'rounded-2xl border border-white/10 bg-white/[0.04]'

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
