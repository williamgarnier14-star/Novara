import { useEffect, useRef } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'

// Hero 3D : les sites d'exemple se construisent au scroll sur un tourniquet,
// qu'on fait tourner (glisser au doigt ou à la souris, flèches, clic) pour
// choisir le site à consulter. Le texte (intro, nom du site, liens) reste en
// HTML ; la scène three.js est chargée à part, seulement si WebGL est disponible.
//
// États de la section (classes sur <section>) :
//   aucune      : hero classique (sans JS, sans WebGL, ou avant chargement)
//   is-3d       : piste haute + bloc sticky + canevas animé
//   is-3d-still : mouvement réduit, image fixe sous le texte (flèches actives)
const clamp01 = (v) => Math.min(1, Math.max(0, v))
const smooth = (a, b, v) => { const t = clamp01((v - a) / (b - a)); return t * t * (3 - 2 * t) }
const EXTERNAL = { target: '_blank', rel: 'noopener noreferrer' }

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')))
  } catch {
    return false
  }
}

export default function Hero3D({ intro, projects, cta }) {
  const stageRef = useRef(null)
  const canvasRef = useRef(null)
  const introRef = useRef(null)
  const outroRef = useRef(null)
  const labelsRef = useRef(null)
  const siteRef = useRef(null)
  const edgesRef = useRef(null)

  useEffect(() => {
    const stage = stageRef.current
    const wrap = canvasRef.current
    if (!stage || !hasWebGL()) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const mobile = window.matchMedia('(max-width: 767px)').matches
    let api = null
    let disposed = false
    let rafId = 0
    let visible = true
    let frontBuilt = 0
    const cleanups = []
    const on = (el, type, fn, opts) => { el.addEventListener(type, fn, opts); cleanups.push(() => el.removeEventListener(type, fn, opts)) }

    function measure() {
      const header = document.querySelector('header')
      const out = outroRef.current
      const m = {
        top: reduce ? 0 : header ? header.offsetHeight : 90,
        bottom: out && !reduce ? out.offsetHeight + 28 : 24,
      }
      // centre vertical du site de face, pour placer les grandes flèches
      const h = wrap.clientHeight || window.innerHeight
      stage.style.setProperty('--card-cy', `${Math.round((m.top + 16 + h - m.bottom - 16) / 2)}px`)
      return m
    }
    const placeEdges = () => { if (api) stage.style.setProperty('--card-half', `${Math.round(api.cardPx / 2)}px`) }

    function readScroll() {
      const rect = stage.getBoundingClientRect()
      const track = rect.height - window.innerHeight
      return track > 0 ? clamp01(-rect.top / track) : 0
    }

    // Intro et bloc du bas en phase avec le scroll
    let lastIntro = -1, lastOutro = -1
    function syncPhase(p) {
      const i = 1 - smooth(0.005, 0.06, p)
      const o = smooth(0.1, 0.18, p)
      if (Math.abs(i - lastIntro) > 0.002 && introRef.current) {
        const el = introRef.current
        el.style.opacity = i.toFixed(3)
        el.style.transform = i < 1 ? `translate3d(0, ${(-28 * (1 - i)).toFixed(1)}px, 0)` : ''
        el.style.pointerEvents = i < 0.05 ? 'none' : ''
        el.inert = i < 0.05
        lastIntro = i
      }
      if (Math.abs(o - lastOutro) > 0.002 && outroRef.current) {
        for (const el of [outroRef.current, edgesRef.current]) {
          if (!el) continue
          el.style.opacity = o.toFixed(3)
          el.inert = o < 0.5
        }
        lastOutro = o
      }
    }

    // Nom du site de face, affiché une fois qu'il est presque construit
    let lastIndex = -2, lastPill = -1
    function syncLabel({ index, built }) {
      frontBuilt = built
      if (index !== lastPill) {
        outroRef.current?.querySelectorAll('[data-go]').forEach((el) => {
          const on = Number(el.dataset.go) === index
          el.classList.toggle('is-active', on)
          el.setAttribute('aria-pressed', on ? 'true' : 'false')
        })
        lastPill = index
      }
      const shown = built > 0.7 ? index : -1
      if (shown === lastIndex) return
      labelsRef.current?.querySelectorAll('[data-label]').forEach((el) => {
        el.classList.toggle('is-active', Number(el.dataset.label) === shown)
      })
      const pr = projects[shown]
      if (siteRef.current) {
        siteRef.current.classList.toggle('is-ready', !!pr)
        if (pr) {
          siteRef.current.href = pr.url
          siteRef.current.setAttribute('aria-label', `Voir le site ${pr.name} (nouvel onglet)`)
        }
      }
      lastIndex = shown
    }

    function loop(time) {
      rafId = 0
      if (!visible || disposed) return
      api.setTarget(readScroll())
      const info = api.tick(time)
      syncPhase(info.p)
      syncLabel(info)
      rafId = requestAnimationFrame(loop)
    }
    const start = () => { if (!rafId && visible && !reduce && api) rafId = requestAnimationFrame(loop) }
    // Mouvement réduit : on redessine seulement après une action
    const refresh = () => { if (reduce && api) syncLabel(api.renderStill()) }

    function bindInteraction() {
      // Glisser (souris ou doigt) : le défilement vertical reste au navigateur
      let down = null
      on(wrap, 'pointerdown', (e) => {
        if (e.button > 0) return
        down = { x: e.clientX, y: e.clientY, lastX: e.clientX, lastT: performance.now(), vel: 0, moved: false }
      })
      on(wrap, 'pointermove', (e) => {
        if (!down) return
        if (!down.moved) {
          const ax = Math.abs(e.clientX - down.x), ay = Math.abs(e.clientY - down.y)
          if (ax < 6 || ax < ay) return
          down.moved = true
          down.lastX = e.clientX
          if (!reduce) api.dragStart()
          wrap.setPointerCapture?.(e.pointerId)
          wrap.classList.add('is-dragging')
          return
        }
        if (reduce) return
        const now = performance.now()
        const delta = -(e.clientX - down.lastX) / api.cardPx
        api.dragBy(delta)
        const frames = Math.max(1, (now - down.lastT) / 16.7)
        down.vel = down.vel * 0.7 + (delta / frames) * 0.3
        down.lastX = e.clientX
        down.lastT = now
      })
      const end = (e, cancelled) => {
        if (!down) return
        wrap.classList.remove('is-dragging')
        if (down.moved) {
          if (reduce) { if (!cancelled) api.step(e.clientX < down.x ? 1 : -1) }
          else api.dragEnd(performance.now() - down.lastT > 90 ? 0 : down.vel)
        } else if (!cancelled) {
          // Clic : un site sur le côté vient de face ; le site de face s'ouvre
          const i = api.pick(e.clientX, e.clientY)
          if (i >= 0 && i === api.front && frontBuilt > 0.7) window.open(projects[i].url, '_blank', 'noopener')
          else if (i >= 0) api.goTo(i)
        }
        down = null
        refresh()
      }
      on(wrap, 'pointerup', (e) => end(e, false))
      on(wrap, 'pointercancel', (e) => end(e, true))

      // Pavé tactile : balayage horizontal à deux doigts
      let wheelTimer = 0
      on(wrap, 'wheel', (e) => {
        if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return
        e.preventDefault()
        if (reduce) {
          if (!wheelTimer) { api.step(e.deltaX > 0 ? 1 : -1); refresh() }
          clearTimeout(wheelTimer)
          wheelTimer = setTimeout(() => { wheelTimer = 0 }, 250)
          return
        }
        api.dragStart()
        api.dragBy(e.deltaX / api.cardPx)
        clearTimeout(wheelTimer)
        wheelTimer = setTimeout(() => { wheelTimer = 0; api.dragEnd(0) }, 120)
      }, { passive: false })
      cleanups.push(() => clearTimeout(wheelTimer))

      // Survol à la souris : le tourniquet s'arrête pour laisser choisir
      if (window.matchMedia('(hover: hover)').matches) {
        let overCard = false, overText = false
        let lastPick = 0
        on(wrap, 'pointermove', (e) => {
          const now = performance.now()
          if (now - lastPick < 80) return // un test toutes les 80 ms suffit
          lastPick = now
          overCard = api.pick(e.clientX, e.clientY) >= 0
          api.setHold(overCard || overText)
        })
        on(wrap, 'pointerleave', () => { overCard = false; api.setHold(overText) })
        on(outroRef.current, 'pointerenter', () => { overText = true; api.setHold(true) })
        on(outroRef.current, 'pointerleave', () => { overText = false; api.setHold(overCard) })
      }

      // Flèches
      // Flèches et noms des sites (délégation sur les deux zones de commandes)
      const onControl = (e) => {
        const stepBtn = e.target.closest('[data-step]')
        const goBtn = e.target.closest('[data-go]')
        if (stepBtn) api.step(Number(stepBtn.dataset.step))
        else if (goBtn) api.goTo(Number(goBtn.dataset.go))
        else return
        refresh()
      }
      for (const el of [outroRef.current, edgesRef.current]) on(el, 'click', onControl)
      for (const el of [edgesRef.current]) {
        on(el, 'pointerenter', () => api.setHold?.(true))
        on(el, 'pointerleave', () => api.setHold?.(false))
      }

      // Clavier : flèches gauche et droite quand le tourniquet est à l'écran
      on(window, 'keydown', (e) => {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
        if (e.altKey || e.ctrlKey || e.metaKey || /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || '')) return
        if (!reduce && lastOutro < 0.5) return
        const r = stage.getBoundingClientRect()
        if (r.bottom < window.innerHeight * 0.5 || r.top > window.innerHeight * 0.5) return
        e.preventDefault()
        api.step(e.key === 'ArrowRight' ? 1 : -1)
        refresh()
      })
    }

    // La scène 3D se prépare après l'arrivée : page chargée, animation d'entrée
    // terminée (1,6 s), ou dès que le visiteur commence à défiler.
    const whenIdle = new Promise((resolve) => {
      let timer = 0
      const go = () => { clearTimeout(timer); window.removeEventListener('scroll', go); resolve() }
      const arm = () => { timer = setTimeout(go, 1600) }
      if (document.readyState === 'complete') arm()
      else window.addEventListener('load', arm, { once: true })
      window.addEventListener('scroll', go, { passive: true, once: true })
      cleanups.push(() => { clearTimeout(timer); window.removeEventListener('scroll', go); window.removeEventListener('load', arm) })
    })
    Promise.all([import('./scene.js'), whenIdle]).then(([{ createHeroScene }]) => {
      if (disposed) return
      stage.classList.add(reduce ? 'is-3d-still' : 'is-3d')
      try {
        api = createHeroScene(wrap, { mobile, images: projects.map((p) => p.image) })
      } catch {
        stage.classList.remove('is-3d', 'is-3d-still')
        return
      }
      api.resize(measure())
      placeEdges()
      bindInteraction()

      if (reduce) {
        outroRef.current.inert = false
        syncLabel(api.renderStill())
        const ro = new ResizeObserver(() => { api.resize(measure()); placeEdges(); refresh() })
        ro.observe(wrap)
        cleanups.push(() => ro.disconnect())
        return
      }

      api.jump(readScroll())
      const ro = new ResizeObserver(() => { api.resize(measure()); placeEdges() })
      ro.observe(wrap)
      cleanups.push(() => ro.disconnect())

      // Boucle arrêtée hors écran
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; start() })
      io.observe(stage)
      cleanups.push(() => io.disconnect())

      if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        on(window, 'pointermove', (e) => api.setPointer((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1), { passive: true })
      }
      // Première image seulement quand shaders et photos sont prêts
      api.ready.then(() => { if (!disposed) { api.jump(readScroll()); start() } })
    })

    return () => {
      disposed = true
      cancelAnimationFrame(rafId)
      cleanups.forEach((fn) => fn())
      api?.dispose()
      stage.classList.remove('is-3d', 'is-3d-still')
      for (const el of [introRef.current, outroRef.current, edgesRef.current]) {
        if (el) { el.style.opacity = ''; el.style.transform = ''; el.style.pointerEvents = ''; el.inert = false }
      }
    }
  }, [projects])

  const arrow = 'hero3d-arrow flex h-11 w-11 flex-none items-center justify-center rounded-full border border-white/15 text-white transition-colors duration-200 hover:border-white/35 hover:bg-white/[0.05] active:scale-[0.96]'
  return (
    <section ref={stageRef} className="hero3d-stage relative" aria-label="Agence Novara, création de sites web">
      <div className="hero3d-sticky">
        <div ref={canvasRef} className="hero3d-canvas-wrap" aria-hidden="true" />
        <div ref={introRef} className="hero3d-intro relative z-10">{intro}</div>
        {/* Grandes flèches de part et d'autre du site de face (ordinateur) */}
        <div ref={edgesRef} className="hero3d-edges z-10" inert>
          <button type="button" data-step="-1" className="hero3d-edge hero3d-edge-left" aria-label="Site précédent">
            <ChevronLeft size={26} />
          </button>
          <button type="button" data-step="1" className="hero3d-edge hero3d-edge-right" aria-label="Site suivant">
            <ChevronRight size={26} />
          </button>
        </div>
        <div ref={outroRef} className="hero3d-outro z-10 px-6 text-center" inert>
          {/* Mobile : nom du site au centre, flèches de part et d'autre */}
          <div className="mx-auto flex max-w-[560px] items-center justify-center gap-2 md:hidden">
            <button type="button" data-step="-1" className={arrow} aria-label="Site précédent">
              <ChevronLeft size={20} />
            </button>
            <div ref={labelsRef} className="relative h-[52px] min-w-0 flex-1" aria-live="polite">
              {projects.map((p, i) => (
                <div key={p.url} data-label={i} className="hero3d-label absolute inset-0">
                  <p className="truncate text-[12px] font-semibold uppercase tracking-[0.14em] text-blue-soft">{p.category}</p>
                  <p className="mt-1 truncate font-display text-[17px] font-semibold text-white md:text-xl">{p.name}</p>
                </div>
              ))}
            </div>
            <button type="button" data-step="1" className={arrow} aria-label="Site suivant">
              <ChevronRight size={20} />
            </button>
          </div>
          <p className="mt-2 text-[12px] text-slate-body md:hidden">Faites glisser pour choisir un site</p>
          {/* Ordinateur : un bouton par site, on clique pour l'afficher */}
          <div className="hidden flex-wrap items-center justify-center gap-2 md:flex" role="group" aria-label="Choisir un site">
            {projects.map((p, i) => (
              <button key={p.url} type="button" data-go={i} aria-pressed={i === 0} className={`hero3d-pill ${i === 0 ? 'is-active' : ''}`}>
                <span className="hero3d-pill-cat">{p.activity}</span>
                {p.name}
              </button>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <a
              ref={siteRef}
              href={projects[0]?.url}
              {...EXTERNAL}
              className="hero3d-site inline-flex items-center gap-2 rounded-xl border-2 border-white/15 px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:border-white/30 hover:bg-white/[0.03]"
            >
              Voir le site <ArrowUpRight size={16} />
            </a>
            <a
              href={cta.href}
              {...(cta.href.startsWith('http') ? EXTERNAL : {})}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-glow px-6 py-3 text-sm font-semibold text-white transition-all duration-200 active:scale-[0.97] hover:bg-blue-deep"
              style={{ boxShadow: '0 14px 32px -14px rgba(2,6,23,0.85)' }}
            >
              {cta.label} <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
