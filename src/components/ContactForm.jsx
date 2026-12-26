import { useEffect, useRef, useState } from 'react'
import { CheckCircle2, Mail, Phone, Send } from 'lucide-react'
import { IDENTITY } from '../content.js'
import { FORMULES, HONEYPOT, UNDECIDED, validate } from '../contact.js'

const field = 'mt-2 w-full rounded-xl border bg-navy-950/60 px-4 py-3 text-base text-white placeholder:text-slate-body/80 focus:border-blue-soft focus:outline-none focus:ring-2 focus:ring-blue-glow/50'
const linkCls = 'font-semibold text-white underline decoration-white/30 underline-offset-2 hover:text-blue-soft'

function Field({ name, label, error, children }) {
  return (
    <div>
      <label htmlFor={`contact-${name}`} className="text-[14.5px] font-semibold text-white">{label}</label>
      {children({
        id: `contact-${name}`,
        name,
        className: `${field} ${error ? 'border-red-400' : 'border-white/20'}`,
        'aria-invalid': error ? true : undefined,
        'aria-describedby': error ? `contact-${name}-erreur` : undefined,
      })}
      {error && <p id={`contact-${name}-erreur`} className="mt-1.5 text-[13.5px] text-red-300">{error}</p>}
    </div>
  )
}

// sujet : « site » (avec choix de la formule) ou « automatisation »
export default function ContactForm({ sujet = 'site', formule = UNDECIDED, onFormule }) {
  const auto = sujet === 'automatisation'
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle, sending, sent, failed
  const doneRef = useRef(null)
  const formRef = useRef(null)

  useEffect(() => { if (status === 'sent') doneRef.current?.focus() }, [status])

  function showErrors(found) {
    setErrors(found)
    formRef.current?.elements[Object.keys(found)[0]]?.focus()
  }

  async function submit(e) {
    e.preventDefault()
    if (status === 'sending') return
    const input = Object.fromEntries(new FormData(e.currentTarget))
    const { errors: found } = validate(input)
    if (Object.keys(found).length) { setStatus('idle'); showErrors(found); return }
    setErrors({})
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
        signal: AbortSignal.timeout?.(15000),
      })
      const body = await res.json()
      if (res.ok && body.ok) setStatus('sent')
      else if (body.errors) { setStatus('idle'); showErrors(body.errors) }
      else setStatus('failed')
    } catch {
      setStatus('failed')
    }
  }

  if (status === 'sent') {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="mt-10 rounded-2xl border border-blue-soft/50 bg-blue-glow/10 p-8 text-center focus:outline-none">
        <CheckCircle2 size={34} className="mx-auto text-blue-soft" />
        <p className="mt-4 text-xl font-bold text-white">Votre demande est bien partie.</p>
        <p className="mt-2 text-[15px] leading-relaxed text-slate-body">Merci ! Je vous recontacte personnellement pour convenir d’un premier échange de 30 minutes, offert et sans engagement.</p>
      </div>
    )
  }

  return (
    <>
      <form ref={formRef} onSubmit={submit} action="/api/contact" method="post" noValidate className="mt-10 grid gap-5 text-left sm:grid-cols-2">
        <input type="hidden" name="sujet" value={sujet} />
        {/* Champ piège anti-robots : à laisser vide */}
        <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
          <label>Ne pas remplir<input type="text" name={HONEYPOT} tabIndex={-1} autoComplete="off" /></label>
        </div>
        <Field name="nom" label="Prénom et nom" error={errors.nom}>
          {(p) => <input {...p} type="text" autoComplete="name" maxLength={100} required />}
        </Field>
        <Field name="activite" label="Votre activité" error={errors.activite}>
          {(p) => <input {...p} type="text" placeholder="Ex. restaurant, artisan" maxLength={120} required />}
        </Field>
        <Field name="telephone" label="Téléphone" error={errors.telephone}>
          {(p) => <input {...p} type="tel" autoComplete="tel" maxLength={30} required />}
        </Field>
        <Field name="email" label="E-mail" error={errors.email}>
          {(p) => <input {...p} type="email" autoComplete="email" maxLength={160} required />}
        </Field>
        {!auto && (
          <div className="sm:col-span-2">
            <Field name="formule" label="Formule souhaitée">
              {(p) => (
                <select {...p} className={`${p.className} h-[50px] [&>option]:bg-navy-900`} value={formule} onChange={(e) => onFormule(e.target.value)}>
                  {FORMULES.map((f) => <option key={f.value} value={f.value}>{f.label}</option>)}
                </select>
              )}
            </Field>
          </div>
        )}
        <div className="sm:col-span-2">
          <Field name="message" label={auto ? 'Ce que vous aimeriez simplifier (facultatif)' : 'Votre message (facultatif)'} error={errors.message}>
            {(p) => <textarea {...p} rows={4} maxLength={1500} placeholder={auto ? 'Une tâche qui revient souvent, les outils que vous utilisez…' : 'Votre projet en quelques mots'} />}
          </Field>
        </div>
        <div className="sm:col-span-2">
          {status === 'failed' && (
            <p role="alert" className="mb-4 rounded-xl border border-red-400/60 bg-red-400/10 px-4 py-3 text-[14.5px] leading-relaxed text-white">
              Votre demande n’a pas pu être envoyée. Réessayez, ou joignez-moi directement au{' '}
              <a href={`tel:${IDENTITY.phoneIntl}`} className={`whitespace-nowrap ${linkCls}`}>{IDENTITY.phone}</a> ou à{' '}
              <a href={`mailto:${IDENTITY.email}`} className={linkCls}>{IDENTITY.email}</a>.
            </p>
          )}
          <button
            type="submit"
            disabled={status === 'sending'}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-glow px-7 py-3.5 font-semibold text-white transition-colors duration-200 hover:bg-blue-deep disabled:opacity-60"
            style={{ boxShadow: '0 14px 32px -14px rgba(2,6,23,0.85)' }}
          >
            {status === 'sending' ? 'Envoi en cours…' : 'Envoyer ma demande'} <Send size={16} />
          </button>
          <p className="mt-3 text-center text-[13px] leading-relaxed text-slate-body">
            Sans engagement. Vos informations servent uniquement à vous recontacter.{' '}
            <a href="/confidentialite" className="underline decoration-white/30 underline-offset-2 hover:text-white">Confidentialité</a>
          </p>
        </div>
      </form>
      <div className="mt-6 flex flex-col items-center justify-center gap-x-8 gap-y-1 border-t border-white/10 pt-5 text-[15px] sm:flex-row">
        <a href={`tel:${IDENTITY.phoneIntl}`} className="inline-flex min-h-11 items-center gap-2 font-semibold text-white hover:text-blue-soft"><Phone size={16} /> {IDENTITY.phone}</a>
        <a href={`mailto:${IDENTITY.email}`} className="inline-flex min-h-11 items-center gap-2 font-semibold text-white hover:text-blue-soft"><Mail size={16} /> {IDENTITY.email}</a>
      </div>
    </>
  )
}
