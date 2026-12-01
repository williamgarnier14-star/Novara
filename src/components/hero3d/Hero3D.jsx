import { useEffect, useRef } from 'react'

// Hero 3D piloté par le scroll. Le texte (intro, bouton final) reste en HTML ;
// la scène three.js est chargée à part, seulement si WebGL est disponible.
//
// États de la section (classes sur <section>) :
//   aucune      : hero classique (sans JS, sans WebGL, ou avant chargement)
//   is-3d       : piste haute + bloc sticky + canevas animé
//   is-3d-still : mouvement réduit, une image fixe sous le texte
const clamp01 = (v) => Math.min(1, Math.max(0, v))
const smooth = (a, b, v) => { const t = clamp01((v - a) / (b - a)); return t * t * (3 - 2 * t) }

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')))
  } catch {
    return false
  }
}

export default function Hero3D({ intro, outro }) {
  const stageRef = useRef(null)
  const canvasRef = useRef(null)
  const introRef = useRef(null)
  const outroRef = useRef(null)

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
        bottom: out && !reduce ? out.offsetHeight + 32 : 24,
      }
    }

    function readScroll() {
      const rect = stage.getBoundingClientRect()
      const track = rect.height - window.innerHeight
      return track > 0 ? clamp01(-rect.top / track) : 0
    }

    // Texte HTML en phase avec la scène
    let lastIntro = -1, lastOutro = -1
    function syncText(p) {
      const i = 1 - smooth(0.03, 0.15, p)
      const o = smooth(0.8, 0.9, p)
      if (Math.abs(i - lastIntro) > 0.002 && introRef.current) {
        introRef.current.style.opacity = i.toFixed(3)
        introRef.current.style.transform = i < 1 ? `translate3d(0, ${(-28 * (1 - i)).toFixed(1)}px, 0)` : ''
        introRef.current.inert = i < 0.05
        lastIntro = i
      }
      if (Math.abs(o - lastOutro) > 0.002 && outroRef.current) {
        outroRef.current.style.opacity = o.toFixed(3)
        outroRef.current.style.transform = `translate3d(0, ${(16 * (1 - o)).toFixed(1)}px, 0)`
        outroRef.current.inert = o < 0.5
        lastOutro = o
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

    import('./scene.js').then(async ({ createHeroScene, SETTINGS }) => {
      // Police du lettrage NOVARA chargée avant de la dessiner
      try { await document.fonts.load('700 120px "Space Grotesk"') } catch { /* police de secours */ }
      if (disposed) return
      stage.classList.add(reduce ? 'is-3d-still' : 'is-3d')
      try {
        api = createHeroScene(canvasRef.current, { mobile })
      } catch {
        stage.classList.remove('is-3d', 'is-3d-still')
        return
      }
      api.resize(measure())

      if (reduce) {
        api.renderStill(SETTINGS.stillFrame)
        const ro = new ResizeObserver(() => { api.resize(measure()); api.renderStill(SETTINGS.stillFrame) })
        ro.observe(canvasRef.current)
        cleanups.push(() => ro.disconnect())
        return
      }

      api.jump(readScroll())
      syncText(readScroll())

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
  }, [])

  return (
    <section ref={stageRef} className="hero3d-stage relative" aria-label="Agence Novara, création de sites web">
      <div className="hero3d-sticky">
        <div ref={canvasRef} className="hero3d-canvas-wrap" aria-hidden="true" />
        <div ref={introRef} className="hero3d-intro relative z-10">{intro}</div>
        <div ref={outroRef} className="hero3d-outro z-10" inert>{outro}</div>
      </div>
    </section>
  )
}
