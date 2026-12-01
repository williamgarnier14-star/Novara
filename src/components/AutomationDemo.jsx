import { useEffect, useRef, useState } from 'react'
import { Mail, Sparkles, Table2, BellRing, Check } from 'lucide-react'

// Démonstration animée : une demande reçue par e-mail est lue, rangée dans le
// tableau des devis, puis une relance est préparée pour validation.
// Sans JS ou en mouvement réduit : toutes les étapes sont affichées.
const STEPS = [
  { icon: Mail, title: 'Une demande arrive', caption: 'Une cliente écrit pour un devis, comme chaque semaine.' },
  { icon: Sparkles, title: 'Lecture automatique', caption: 'Les informations utiles sont relevées, sans ressaisie.' },
  { icon: Table2, title: 'Tableau des devis', caption: 'La demande rejoint votre tableau de suivi, au bon statut.' },
  { icon: BellRing, title: 'Relance prête', caption: 'Un rappel et un brouillon de relance vous attendent. Vous validez.' },
]
const STEP_MS = 1900
const HOLD_MS = 3600

function Item({ i, children, className = '' }) {
  return <div className={`demo-item ${className}`} style={{ '--d': `${i * 0.14}s` }}>{children}</div>
}

export default function AutomationDemo() {
  const [step, setStep] = useState(STEPS.length) // état complet au premier rendu (prérendu, robots)
  const rootRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let timer = 0
    let running = false
    const run = (s) => {
      setStep(s)
      const wait = s === STEPS.length ? HOLD_MS : s === 0 ? 500 : STEP_MS
      timer = setTimeout(() => run(s === STEPS.length ? 0 : s + 1), wait)
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !running) { running = true; run(0) }
      else if (!e.isIntersecting && running) { running = false; clearTimeout(timer); setStep(STEPS.length) }
    }, { threshold: 0.35 })
    io.observe(rootRef.current)
    return () => { io.disconnect(); clearTimeout(timer) }
  }, [])

  const on = (i) => step > i
  const current = Math.max(0, Math.min(STEPS.length - 1, step - 1))
  return (
    <div ref={rootRef} className="mt-10 md:mt-12">
      <p className="mx-auto min-h-[3rem] max-w-xl text-center text-[15px] leading-relaxed text-white/90 md:min-h-0" aria-live="off">
        <span className="mr-2 font-semibold text-blue-soft">Étape {current + 1}/4</span>
        {STEPS[current].caption}
      </p>
      <ol className="mt-6 grid gap-3 md:grid-cols-4 md:gap-4">
        {STEPS.map((s, i) => (
          <li key={s.title} className={`demo-panel relative flex flex-col rounded-2xl border p-5 ${on(i) ? 'is-on' : ''}`}>
            {i < STEPS.length - 1 && <span className={`demo-link ${on(i + 1) ? 'is-flow' : ''}`} aria-hidden="true" />}
            <div className="flex items-center gap-2.5">
              <span className="demo-icon flex h-8 w-8 flex-none items-center justify-center rounded-full">
                <s.icon size={16} />
              </span>
              <span className="text-[13px] font-semibold text-white">{s.title}</span>
            </div>
            <div className="mt-4 flex flex-1 flex-col gap-2 text-[13px]">
              {i === 0 && (
                <>
                  <Item i={0} className="flex items-center justify-between text-slate-body"><span className="font-semibold text-white">Claire M.</span><span>9 h 12</span></Item>
                  <Item i={1} className="font-medium text-white/90">Demande de devis, salle de bain</Item>
                  <Item i={2} className="text-slate-body">« Bonjour, je souhaiterais un devis pour rénover ma salle de bain. Vous pouvez me joindre au 06 •• •• •• 78. »</Item>
                </>
              )}
              {i === 1 && [
                ['Nom', 'Claire M.'],
                ['Besoin', 'Rénovation salle de bain'],
                ['Téléphone', '06 •• •• •• 78'],
                ['Délai', 'Cette semaine'],
              ].map(([k, v], j) => (
                <Item key={k} i={j} className="flex items-center justify-between gap-3 rounded-lg bg-white/[0.04] px-3 py-1.5">
                  <span className="text-slate-body">{k}</span><span className="truncate font-medium text-white">{v}</span>
                </Item>
              ))}
              {i === 2 && (
                <>
                  {[['Paul R.', 'Cuisine', 'Envoyé'], ['Sophie L.', 'Terrasse', 'Signé']].map(([n, b, st]) => (
                    <div key={n} className="flex items-center justify-between gap-2 border-b border-white/[0.06] pb-1.5 text-slate-body">
                      <span>{n}</span><span className="truncate">{b}</span><span>{st}</span>
                    </div>
                  ))}
                  <Item i={0} className="demo-row flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 font-medium text-white">
                    <span>Claire M.</span><span className="truncate">Salle de bain</span><span className="text-blue-soft">À chiffrer</span>
                  </Item>
                </>
              )}
              {i === 3 && (
                <>
                  <Item i={0} className="text-white/90">Relancer <span className="font-semibold text-white">Claire M.</span> dans 3 jours</Item>
                  <Item i={1} className="rounded-lg bg-white/[0.04] px-3 py-2 text-slate-body">« Bonjour Claire, avez-vous pu regarder notre proposition ? »</Item>
                  <Item i={2} className="mt-auto">
                    <span className="demo-validate inline-flex items-center gap-1.5 rounded-lg bg-blue-glow px-3 py-1.5 font-semibold text-white">
                      <Check size={14} /> Valider l’envoi
                    </span>
                  </Item>
                </>
              )}
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-center text-[12.5px] text-slate-body">Exemple illustratif. Rien n’est envoyé sans votre validation.</p>
    </div>
  )
}
