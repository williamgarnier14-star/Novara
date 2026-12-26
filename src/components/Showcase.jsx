import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { SectionHead } from './ui.jsx'

// Vitrine des sites d'exemple : rail horizontal natif (glisser au doigt, pavé
// tactile, flèches), effet « coverflow » léger en CSS (perspective, inclinaison,
// échelle), rotation automatique qui s'arrête dès que le visiteur interagit.
// Aucune 3D WebGL : seulement transform et opacity, calculés au défilement.
const AUTO_DELAY = 4200 // ms entre deux sites
const RESUME_AFTER = 6000 // reprise après une action du visiteur

export default function Showcase({ projects }) {
  const sectionRef = useRef(null)
  const railRef = useRef(null)
  const cardsRef = useRef([])
  const [active, setActive] = useState(0)
  const activeRef = useRef(0)
  const goRef = useRef(() => {})

  useEffect(() => {
    const section = sectionRef.current
    const rail = railRef.current
    if (!section || !rail) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const cards = cardsRef.current.filter(Boolean)
    let raf = 0
    let visible = false
    let lastAction = 0
    let timer = 0
    const cleanups = []
    const on = (el, type, fn, opts) => { el.addEventListener(type, fn, opts); cleanups.push(() => el.removeEventListener(type, fn, opts)) }

    function paint() {
      raf = 0
      const mid = rail.scrollLeft + rail.clientWidth / 2
      let best = 0, bestDist = Infinity
      cards.forEach((card, i) => {
        const c = card.offsetLeft + card.offsetWidth / 2
        const step = card.offsetWidth * 0.85 || 1
        const d = Math.max(-2, Math.min(2, (c - mid) / step))
        const a = Math.min(1, Math.abs(d))
        if (Math.abs(c - mid) < bestDist) { bestDist = Math.abs(c - mid); best = i }
        if (!reduce) {
          card.firstElementChild.style.transform = `perspective(1600px) rotateY(${(-d * 16).toFixed(2)}deg) scale(${(1 - a * 0.12).toFixed(3)})`
          card.style.setProperty('--shine', `${(50 + d * 40).toFixed(1)}%`)
        }
        card.style.opacity = (1 - a * 0.5).toFixed(3)
      })
      if (best !== activeRef.current) { activeRef.current = best; setActive(best) }
    }
    const schedule = () => { if (!raf) raf = requestAnimationFrame(paint) }

    function go(i) {
      const n = cards.length
      const idx = ((i % n) + n) % n
      const card = cards[idx]
      rail.scrollTo({ left: card.offsetLeft - (rail.clientWidth - card.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' })
    }
    goRef.current = (i) => { lastAction = performance.now(); go(i) }

    // Rotation automatique : seulement à l'écran, sans interaction récente
    function tick() {
      if (visible && !reduce && performance.now() - lastAction > RESUME_AFTER && !document.hidden) go(activeRef.current + 1)
    }
    if (!reduce) { timer = setInterval(tick, AUTO_DELAY); cleanups.push(() => clearInterval(timer)) }

    const touch = () => { lastAction = performance.now() }
    on(rail, 'scroll', schedule, { passive: true })
    on(rail, 'pointerdown', touch, { passive: true })
    on(rail, 'touchstart', touch, { passive: true })
    on(rail, 'wheel', touch, { passive: true })
    on(section, 'focusin', touch)
    if (window.matchMedia('(hover: hover)').matches) {
      on(rail, 'pointermove', touch, { passive: true })
    }
    on(window, 'resize', schedule, { passive: true })

    // La rotation démarre peu après l'arrivée de la vitrine à l'écran
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (e.isIntersecting) { lastAction = performance.now() - RESUME_AFTER + 1800 }
    }, { threshold: 0.25 })
    io.observe(section)
    cleanups.push(() => io.disconnect())

    // Site de départ centré, sans animation
    const first = cards[0]
    if (first) rail.scrollLeft = first.offsetLeft - (rail.clientWidth - first.offsetWidth) / 2
    paint()

    return () => {
      cancelAnimationFrame(raf)
      cleanups.forEach((fn) => fn())
    }
  }, [projects])

  const onCardClick = (e, i) => {
    // Un site sur le côté vient d'abord au centre ; celui du centre s'ouvre
    if (i !== activeRef.current) { e.preventDefault(); goRef.current(i) }
  }
  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); goRef.current(activeRef.current + 1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); goRef.current(activeRef.current - 1) }
  }

  const arrow = 'sc-arrow flex h-11 w-11 flex-none items-center justify-center rounded-full border border-white/15 text-white transition-colors duration-200 hover:border-blue-glow hover:bg-blue-glow active:scale-[0.96]'
  return (
    <section id="realisations" ref={sectionRef} className="sc relative scroll-mt-36 pb-16 md:scroll-mt-28 md:pb-24" aria-roledescription="carrousel" aria-label="Exemples de sites">
      <SectionHead title="Exemples de sites que je peux créer pour votre métier" className="mx-auto max-w-[760px] px-5" />
      {/* Métiers : un clic amène le site correspondant au centre */}
      <div className="mx-auto mb-4 mt-7 flex max-w-[1080px] flex-wrap justify-center gap-2 px-5 md:mt-9 md:gap-2.5" role="group" aria-label="Choisir un métier">
        {projects.map((p, i) => (
          <button
            key={p.url}
            type="button"
            onClick={() => goRef.current(i)}
            aria-pressed={i === active}
            className={`min-h-11 rounded-full border px-4 text-[13.5px] font-semibold transition-colors duration-200 md:px-5 md:text-sm ${i === active ? 'border-blue-glow bg-blue-glow text-white' : 'border-white/15 bg-white/[0.04] text-slate-body hover:border-white/30 hover:text-white'}`}
          >
            {p.activity}
          </button>
        ))}
      </div>

      <div ref={railRef} className="sc-rail" onKeyDown={onKey}>
        {projects.map((p, i) => (
          <a
            key={p.url}
            ref={(el) => { cardsRef.current[i] = el }}
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => onCardClick(e, i)}
            className="sc-card"
            aria-label={`${p.badge} : ${p.name}, ${p.category}, voir le site (nouvel onglet)`}
            aria-current={i === active ? 'true' : undefined}
          >
            <div className="sc-inner glow-card rounded-2xl">
              <div className="sc-shot">
                <img src={p.image} alt="" width="1600" height="1000" loading={i === 0 ? 'eager' : 'lazy'} decoding="async" draggable="false" />
                <span className="sc-shine" aria-hidden="true" />
                <span className="absolute bottom-3 left-3 rounded-full border border-white/20 bg-navy-950/90 px-3 py-1 text-[12.5px] font-semibold text-white">{p.badge}</span>
              </div>
              <div className="flex items-center justify-between gap-4 px-5 py-4 md:px-6">
                <div className="min-w-0 text-left">
                  <p className="truncate text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-soft">{p.category}</p>
                  <p className="mt-1 truncate font-display text-lg font-semibold text-white md:text-xl">{p.name}</p>
                </div>
                <span className="sc-open flex h-10 w-10 flex-none items-center justify-center rounded-full border border-white/15 text-white" aria-hidden="true">
                  <ArrowUpRight size={18} />
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-center gap-4 px-6">
        <button type="button" className={arrow} aria-label="Site précédent" onClick={() => goRef.current(activeRef.current - 1)}>
          <ChevronLeft size={20} />
        </button>
        <div className="flex items-center gap-2" role="group" aria-label="Choisir un site">
          {projects.map((p, i) => (
            <button
              key={p.url}
              type="button"
              className={`sc-dot ${i === active ? 'is-active' : ''}`}
              aria-label={`Afficher ${p.name}`}
              aria-pressed={i === active}
              onClick={() => goRef.current(i)}
            />
          ))}
        </div>
        <button type="button" className={arrow} aria-label="Site suivant" onClick={() => goRef.current(activeRef.current + 1)}>
          <ChevronRight size={20} />
        </button>
      </div>
    </section>
  )
}
