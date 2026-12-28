// Fonction Vercel : reçoit les formulaires et le questionnaire du site et les envoie par e-mail via Resend.
// Variables d'environnement (Vercel > Settings > Environment Variables) :
//   RESEND_API_KEY  obligatoire  clé d'API Resend
//   CONTACT_TO      facultative  adresse qui reçoit les demandes (par défaut : l'e-mail du site)
//   CONTACT_FROM    facultative  expéditeur, une fois le domaine vérifié dans Resend
import { IDENTITY } from '../src/content.js'
import { HONEYPOT, validate } from '../src/contact.js'
import { MAX_REPONSE, QUESTIONS, findEmail, reponseErreur, resumer } from '../src/questionnaire.js'

const json = (status, body) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } })

// Réponse lisible si le formulaire part avant le chargement du JavaScript
function page(status, title, text) {
  return new Response(
    `<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>${title}</title><body style="margin:0;min-height:100vh;display:grid;place-content:center;padding:24px;box-sizing:border-box;text-align:center;background:#060912;color:#e6eaf2;font:18px/1.6 Figtree,sans-serif"><h1>${title}</h1><p>${text}</p><p><a style="color:#6E8FE8" href="/">Retour à l’accueil</a></p></body></html>`,
    { status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } },
  )
}

// Demande rapide (accueil et page Automatisation)
function mailContact(input) {
  const { data, errors } = validate(input)
  if (Object.keys(errors).length) return { errors }
  const auto = data.sujet === 'automatisation'
  return {
    subject: `${auto ? 'Demande automatisation' : `Projet web (${data.formule})`} : ${data.nom}, ${data.activite}`,
    text: [
      `Nom : ${data.nom}`,
      `Activité : ${data.activite}`,
      `Téléphone : ${data.telephone}`,
      `E-mail : ${data.email}`,
      auto ? 'Demande : automatisation IA' : `Formule souhaitée : ${data.formule}`,
      '',
      'Message :',
      data.message || '(aucun)',
    ].join('\n'),
    reply_to: data.email,
  }
}

// Questionnaire : la formule conseillée est recalculée ici à partir des réponses
function mailQuestionnaire(input) {
  const brut = input.reponses && typeof input.reponses === 'object' ? input.reponses : {}
  const reponses = Object.fromEntries(QUESTIONS.map(({ id }) => [id, String(brut[id] ?? '').slice(0, MAX_REPONSE)]))
  const errors = {}
  for (const q of QUESTIONS) {
    const e = reponseErreur(q, reponses[q.id])
    if (e) errors[q.id] = e
  }
  if (Object.keys(errors).length) return { errors }
  const { sujet, texte } = resumer(reponses, input.choix)
  const email = findEmail(reponses.contact)
  return { subject: sujet, text: texte, ...(email ? { reply_to: email } : {}) }
}

export async function POST(request) {
  const isJson = (request.headers.get('content-type') || '').includes('application/json')
  const direct = `Appelez-moi au ${IDENTITY.phone} ou écrivez à ${IDENTITY.email}.`
  const success = () => (isJson ? json(200, { ok: true }) : page(200, 'Demande envoyée', 'Merci, votre demande est bien partie. Je vous recontacte rapidement.'))
  const failure = (status, error, errors) => (isJson ? json(status, { ok: false, error, errors }) : page(status, 'Demande non envoyée', `${error} ${direct}`))

  let input
  try {
    const raw = isJson ? await request.json() : Object.fromEntries(await request.formData())
    input = raw && typeof raw === 'object' ? raw : {}
  } catch {
    return failure(400, 'Demande illisible.')
  }

  // Robot : on répond comme si tout allait bien, sans rien envoyer
  if (input[HONEYPOT]) return success()

  const { errors, ...mail } = input.sujet === 'questionnaire' ? mailQuestionnaire(input) : mailContact(input)
  if (errors) return failure(400, 'Certains champs sont à compléter.', errors)

  if (!process.env.RESEND_API_KEY) {
    console.error('Formulaire : variable RESEND_API_KEY manquante')
    return failure(503, 'L’envoi est momentanément indisponible.')
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || 'Agence Novara <onboarding@resend.dev>',
        to: [process.env.CONTACT_TO || IDENTITY.email],
        ...mail,
      }),
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) {
      console.error('Formulaire : refus de Resend', res.status, await res.text())
      return failure(502, 'La demande n’a pas pu être envoyée.')
    }
  } catch (e) {
    console.error('Formulaire : Resend injoignable', e?.name)
    return failure(502, 'La demande n’a pas pu être envoyée.')
  }
  return success()
}
