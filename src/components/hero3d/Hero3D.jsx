import { useEffect, useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'

// Hero 3D piloté par le scroll : les sites d'exemple se construisent et défilent.
// Le texte (intro, nom du site, liens) reste en HTML ; la scène three.js est
// chargée à part, seulement si WebGL est disponible.
//
// États de la section (classes sur <section>) :
//   aucune      : hero classique (sans JS, sans WebGL, ou avant chargement)
//   is-3d       : piste haute + bloc sticky + canevas animé
//   is-3d-still : mouvement réduit, une image fixe sous le texte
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

  useEffect(() => {
    const stage = stageRef.current
    if (!stage || !hasWebGL()) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const mobile = window.matchMedia('(max-width: 767px)').matches
    let api = null
    let disposed = false
    let rafId = 0
    let visible = true
    const cleanups = []

    function measure() {
      const header = document.querySelector('header')
      const out = outroRef.current
      return {
        top: reduce ? 0 : header ? header.offsetHeight : 90,
        bottom: out && !reduce ? out.offsetHeight + 28 : 24,
      }
    }

    function readScroll() {
      const rect = stage.getBoundingClientRect()
      const track = rect.height - window.innerHeight
      return track > 0 ? clamp01(-rect.top / track) : 0
    }

    // Texte HTML en phase avec la scène
    let lastIntro = -1, lastOutro = -1, lastIndex = -1
    function syncText({ p, index, built }) {
      const i = 1 - smooth(0.02, 0.1, p)
      const o = smooth(0.14, 0.24, p)
      if (Math.abs(i - lastIntro) > 0.002 && introRef.current) {
        introRef.current.style.opacity = i.toFixed(3)
        introRef.current.style.transform = i < 1 ? `translate3d(0, ${(-28 * (1 - i)).toFixed(1)}px, 0)` : ''
        introRef.current.inert = i < 0.05
        lastIntro = i
      }
      if (Math.abs(o - lastOutro) > 0.002 && outroRef.current) {
        outroRef.current.style.opacity = o.toFixed(3)
        outroRef.current.inert = o < 0.5
        lastOutro = o
      }
      // Nom du site au centre, affiché une fois qu'il est presque construit
      const shown = built > 0.7 ? index : -1
      if (shown !== lastIndex && labelsRef.current) {
        labelsRef.current.querySelectorAll('[data-label]').forEach((el) => {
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
    }

    function loop(time) {
      rafId = 0
      if (!visible || disposed) return
      api.setTarget(readScroll())
      syncText(api.tick(time))
      rafId = requestAnimationFrame(loop)
    }
    const start = () => { if (!rafId && visible && !reduce && api) rafId = requestAnimationFrame(loop) }

    import('./scene.js').then(({ createHeroScene }) => {
      if (disposed) return
      stage.classList.add(reduce ? 'is-3d-still' : 'is-3d')
      try {
        api = createHeroScene(canvasRef.current, { mobile, images: projects.map((p) => p.image) })
      } catch {
        stage.classList.remove('is-3d', 'is-3d-still')
        return
      }
      api.resize(measure())

      if (reduce) {
        api.renderStill()
        const ro = new ResizeObserver(() => { api.resize(measure()); api.renderStill() })
        ro.observe(canvasRef.current)
        cleanups.push(() => ro.disconnect())
        return
      }

      api.jump(readScroll())
      const ro = new ResizeObserver(() => api.resize(measure()))
      ro.observe(canvasRef.current)
      cleanups.push(() => ro.disconnect())

      // Boucle arrêtée hors écran
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; start() })
      io.observe(stage)
      cleanups.push(() => io.disconnect())

      if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        const onMove = (e) => api.setPointer((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1)
        window.addEventListener('pointermove', onMove, { passive: true })
        cleanups.push(() => window.removeEventListener('pointermove', onMove))
      }
      start()
    })

    return () => {
      disposed = true
      cancelAnimationFrame(rafId)
      cleanups.forEach((fn) => fn())
      api?.dispose()
      stage.classList.remove('is-3d', 'is-3d-still')
      for (const el of [introRef.current, outroRef.current]) {
        if (el) { el.style.opacity = ''; el.style.transform = ''; el.inert = false }
      }
    }
  }, [projects])

  return (
    <section ref={stageRef} className="hero3d-stage relative" aria-label="Agence Novara, création de sites web">
      <div className="hero3d-sticky">
        <div ref={canvasRef} className="hero3d-canvas-wrap" aria-hidden="true" />
        <div ref={introRef} className="hero3d-intro relative z-10">{intro}</div>
        <div ref={outroRef} className="hero3d-outro z-10 px-6 text-center" inert>
          <div ref={labelsRef} className="relative mx-auto h-[52px] max-w-[520px]" aria-live="polite">
            {projects.map((p, i) => (
              <div key={p.url} data-label={i} className="hero3d-label absolute inset-0">
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-blue-soft">{p.category}</p>
                <p className="mt-1 font-display text-xl font-semibold text-white">{p.name}</p>
              </div>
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
