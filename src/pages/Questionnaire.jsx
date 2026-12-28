import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Phone } from 'lucide-react'
import { Shell } from '../components/ui.jsx'
import { IDENTITY, PLANS } from '../content.js'
import { HONEYPOT } from '../contact.js'
import { MAX_REPONSE, QUESTIONS, analyser, reponseErreur } from '../questionnaire.js'

const TOTAL = QUESTIONS.length
const BROUILLON = 'novara-questionnaire'
const primary = 'inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-blue-glow px-7 font-semibold text-white transition-colors duration-200 hover:bg-blue-deep'
const secondary = 'inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border-2 border-white/15 px-6 font-semibold text-white transition-colors duration-200 hover:border-white/30'

// Brouillon gardé dans l'onglet : un rechargement ne fait pas perdre les réponses
const brouillon = {
  lire() { try { return JSON.parse(sessionStorage.getItem(BROUILLON)) } catch { return null } },
  ecrire(v) { try { sessionStorage.setItem(BROUILLON, JSON.stringify(v)) } catch { /* stockage indisponible */ } },
  effacer() { try { sessionStorage.removeItem(BROUILLON) } catch { /* stockage indisponible */ } },
}

function Resultat({ resultat, envoi, onRetry }) {
  const titre = useRef(null)
  const plan = PLANS.find((p) => p.name === resultat.formule)
  useEffect(() => { titre.current?.focus({ preventScroll: true }) }, [])
  return (
    <section className="mx-auto max-w-[780px] px-4 pb-20 pt-8 sm:px-6 md:pb-28 md:pt-16">
      <div role="status" className={`rounded-2xl border px-5 py-4 text-[15.5px] leading-relaxed text-white ${envoi === 'echec' ? 'border-red-400/60 bg-red-400/10' : 'border-blue-soft/50 bg-blue-glow/10'}`}>
        {envoi === 'envoi' && 'Envoi de vos réponses…'}
        {envoi === 'ok' && <span className="flex items-start gap-3"><CheckCircle2 size={22} className="mt-0.5 flex-none text-blue-soft" /> Merci ! Vos réponses ont bien été envoyées. Nous vous recontactons très vite.</span>}
        {envoi === 'echec' && (
          <>
            Vos réponses n’ont pas pu être envoyées. Appelez-nous au{' '}
            <a href={`tel:${IDENTITY.phoneIntl}`} className="whitespace-nowrap font-semibold underline underline-offset-2">{IDENTITY.phone}</a>, ou{' '}
            <button type="button" onClick={onRetry} className="font-semibold underline underline-offset-2">réessayez l’envoi</button>.
          </>
        )}
      </div>

      <div className="mt-6 rounded-3xl glow-card glow-card-strong px-5 py-9 sm:p-10 md:p-12">
        <p className="text-[15px] font-semibold text-blue-soft">La formule adaptée à vos réponses</p>
        <h1 ref={titre} tabIndex={-1} className="mt-2 text-4xl font-bold text-white focus:outline-none md:text-5xl">{plan.name} — {plan.price}</h1>
        {resultat.confirmer && <p className="mt-4 inline-block rounded-full border border-blue-soft/60 px-3.5 py-1 text-[13.5px] font-semibold text-white">À confirmer ensemble</p>}

        <h2 className="mt-8 text-lg font-bold text-white">Pourquoi cette formule</h2>
        <ul className="mt-3 flex flex-col gap-2.5 text-[15.5px] leading-relaxed text-slate-body">
          {resultat.raisons.map((t) => <li key={t} className="flex items-start gap-3"><span className="mt-2.5 h-1.5 w-1.5 flex-none rounded-full bg-blue-soft" />{t}</li>)}
        </ul>

        {resultat.aConfirmer.length > 0 && (
          <>
            <h2 className="mt-8 text-lg font-bold text-white">Ce que nous verrons ensemble</h2>
            <ul className="mt-3 flex flex-col gap-2.5 text-[15.5px] leading-relaxed text-slate-body">
              {resultat.aConfirmer.map((t) => <li key={t} className="flex items-start gap-3"><span className="mt-2.5 h-1.5 w-1.5 flex-none rounded-full border border-blue-soft" />{t}</li>)}
            </ul>
          </>
        )}

        <h2 className="mt-8 text-lg font-bold text-white">Ce qui est inclus</h2>
        <ul className="mt-3 grid gap-x-6 gap-y-2.5 text-[15px] leading-relaxed text-slate-body sm:grid-cols-2">
          {plan.features.map((f) => <li key={f} className="flex items-start gap-2.5"><Check size={17} className="mt-1 flex-none text-blue-soft" />{f}</li>)}
        </ul>

        <p className="mt-8 border-t border-white/10 pt-6 text-[15.5px] leading-relaxed text-white">Sans acompte, vous payez à la livraison. TVA non applicable.</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a href={`tel:${IDENTITY.phoneIntl}`} className={primary}><Phone size={17} /> {IDENTITY.phone}</a>
          <a href="/#tarifs" className={secondary}>Comparer les formules</a>
        </div>
      </div>
    </section>
  )
}

export default function Questionnaire() {
  const [etape, setEtape] = useState(0)
  const [reponses, setReponses] = useState({})
  const [erreur, setErreur] = useState('')
  const [resultat, setResultat] = useState(null)
  const [envoi, setEnvoi] = useState('envoi') // envoi, ok, echec
  const champ = useRef(null)
  const carte = useRef(null)
  const piege = useRef(null)
  const aBouge = useRef(false)
  const choix = useRef('') // formule choisie dans les tarifs, transmise dans l'e-mail

  useEffect(() => {
    const demandee = new URLSearchParams(window.location.search).get('formule')
    choix.current = PLANS.find((p) => p.name === demandee)?.name || ''
    const b = brouillon.lire()
    if (!b?.reponses) return
    setReponses(b.reponses)
    setEtape(Math.min(Math.max(Number(b.etape) || 0, 0), TOTAL - 1))
  }, [])

  // Mobile : la carte se place en haut de l'écran, au-dessus du clavier
  function cadrer() {
    if (window.matchMedia('(min-width: 1024px)').matches) window.scrollTo(0, 0)
    else carte.current?.scrollIntoView({ block: 'start' })
  }

  // À chaque nouvelle question : carte en haut et curseur dans le champ
  useEffect(() => {
    if (!aBouge.current || resultat) return
    cadrer()
    champ.current?.focus({ preventScroll: true })
  }, [etape, resultat])

  const question = QUESTIONS[etape]
  const valeur = reponses[question.id] || ''

  function aller(vers, suite = reponses) {
    aBouge.current = true
    setErreur('')
    setEtape(vers)
    brouillon.ecrire({ etape: vers, reponses: suite })
  }

  async function envoyer(suite) {
    setEnvoi('envoi')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sujet: 'questionnaire', choix: choix.current, reponses: suite, [HONEYPOT]: piege.current || '' }),
        signal: AbortSignal.timeout?.(15000),
      })
      const ok = res.ok && (await res.json()).ok
      setEnvoi(ok ? 'ok' : 'echec')
      if (ok) brouillon.effacer()
    } catch {
      setEnvoi('echec')
    }
  }

  function terminer(suite) {
    // Une réponse manquante (brouillon modifié) : on y retourne
    const manque = QUESTIONS.findIndex((q) => reponseErreur(q, suite[q.id]))
    if (manque >= 0) { aller(manque, suite); setErreur(reponseErreur(QUESTIONS[manque], suite[QUESTIONS[manque].id])); return }
    setResultat(analyser(suite))
    window.scrollTo(0, 0)
    envoyer(suite)
  }

  function suivant(e) {
    e.preventDefault()
    const probleme = reponseErreur(question, valeur)
    if (probleme) { setErreur(probleme); champ.current?.focus(); return }
    if (etape < TOTAL - 1) aller(etape + 1)
    else terminer(reponses)
  }

  function passer() {
    const suite = { ...reponses, [question.id]: '' }
    setReponses(suite)
    aller(etape + 1, suite)
  }

  if (resultat) return <Shell current="/questionnaire"><Resultat resultat={resultat} envoi={envoi} onRetry={() => envoyer(reponses)} /></Shell>

  return (
    <Shell current="/questionnaire">
      <section className="mx-auto max-w-[780px] px-4 pb-20 pt-8 sm:px-6 md:pb-28 md:pt-16">
        <div className={`text-center ${etape ? 'md:mb-5' : 'mb-6 md:mb-10'}`}>
          <h1 className={`font-bold text-white ${etape ? 'sr-only md:not-sr-only md:text-2xl' : 'text-4xl md:text-6xl'}`}>Quel site vous faut-il ?</h1>
          {etape === 0 && <p className="mx-auto mt-4 max-w-xl text-[16.5px] leading-relaxed text-slate-body md:text-lg">Répondez à 20 questions simples sur votre activité et ce que vous souhaitez. À la fin, nous vous indiquerons la formule adaptée.</p>}
        </div>
        <form ref={carte} onSubmit={suivant} noValidate className="relative scroll-mt-2 rounded-2xl glow-card px-4 py-4 sm:p-7 md:rounded-3xl md:p-8">
          {/* Champ piège anti-robots : à laisser vide */}
          <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
            <label>Ne pas remplir<input type="text" name={HONEYPOT} tabIndex={-1} autoComplete="off" onChange={(e) => { piege.current = e.target.value }} /></label>
          </div>
          <p className="text-[14.5px] font-semibold text-blue-soft" aria-live="polite">Question {etape + 1} sur {TOTAL}</p>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
            <div className="h-full origin-left rounded-full bg-blue-glow transition-transform duration-300 ease-out" style={{ transform: `scaleX(${(etape + 1) / TOTAL})` }} />
          </div>
          <label htmlFor="reponse" className="mt-4 block font-display text-[1.2rem] font-semibold leading-snug tracking-[-0.01em] text-white [text-wrap:balance] md:text-[1.6rem]">
            {question.q}{question.facultatif && <span className="ml-2 font-sans text-[15px] font-medium tracking-normal text-slate-body">(facultatif)</span>}
          </label>
          <textarea
            key={question.id}
            ref={champ}
            id="reponse"
            rows={3}
            enterKeyHint={etape < TOTAL - 1 ? 'next' : 'done'}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) suivant(e) }}
            onFocus={() => setTimeout(cadrer, 300)}
            maxLength={MAX_REPONSE}
            value={valeur}
            onChange={(e) => { setReponses({ ...reponses, [question.id]: e.target.value }); if (erreur) setErreur('') }}
            onBlur={() => brouillon.ecrire({ etape, reponses })}
            placeholder={question.exemple}
            aria-invalid={erreur ? true : undefined}
            aria-describedby={erreur ? 'reponse-erreur' : undefined}
            className={`mt-3 block w-full resize-none rounded-xl border bg-navy-950/60 px-4 py-2.5 text-[17px] md:mt-4 md:resize-y leading-relaxed text-white placeholder:text-slate-body/80 focus:border-blue-soft focus:outline-none focus:ring-2 focus:ring-blue-glow/50 ${erreur ? 'border-red-400' : 'border-white/20'}`}
          />
          {erreur && <p id="reponse-erreur" role="alert" className="mt-2 text-[14.5px] text-red-300">{erreur}</p>}
          <div className="mt-3 flex gap-3 md:mt-4">
            {etape > 0 && <button type="button" onClick={() => aller(etape - 1)} className={`${secondary} !min-h-12 !px-4 sm:!px-6`}><ArrowLeft size={17} /> Précédent</button>}
            <button type="submit" className={`${primary} !min-h-12 flex-1 whitespace-nowrap !px-3`}>{etape < TOTAL - 1 ? <>Suivant <ArrowRight size={17} /></> : 'Voir ma formule'}</button>
          </div>
          {question.facultatif && <button type="button" onClick={passer} className="mx-auto mt-1 flex min-h-11 items-center px-4 text-[15px] font-semibold text-slate-body underline underline-offset-4 hover:text-white">Passer cette question</button>}
          {etape === TOTAL - 1 && (
            <p className="mt-4 text-center text-[13.5px] leading-relaxed text-slate-body">
              En validant, vos réponses nous sont envoyées pour préparer votre devis. <a href="/confidentialite" className="underline underline-offset-2 hover:text-white">Confidentialité</a>
            </p>
          )}
        </form>
        <p className="mt-6 text-center text-[14.5px] leading-relaxed text-slate-body">
          Vous préférez appeler ? <a href={`tel:${IDENTITY.phoneIntl}`} className="font-semibold text-white underline decoration-white/30 underline-offset-4 hover:text-blue-soft">{IDENTITY.phone}</a>
        </p>
      </section>
    </Shell>
  )
}
