// Règles du formulaire de contact, partagées par le navigateur
// (src/components/ContactForm.jsx) et la fonction d'envoi (api/contact.js).
import { PLANS } from './content.js'

export const UNDECIDED = 'Je ne sais pas encore'
export const FORMULES = [...PLANS.map((p) => ({ value: p.name, label: `${p.name} — ${p.price}` })), { value: UNDECIDED, label: UNDECIDED }]

// Champ piège : invisible pour les visiteurs, souvent rempli par les robots
export const HONEYPOT = 'complement'

const LIMITS = { nom: 100, activite: 120, contact: 160, message: 1500 }
const EMAIL = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]{2,}$/

export const isEmail = (v) => EMAIL.test(v)
export function isPhone(v) {
  const digits = v.replace(/\D/g, '')
  return /^[+\d\s().-]+$/.test(v) && digits.length >= 9 && digits.length <= 15
}

// Renvoie { data, errors } ; errors est vide quand la demande est valable
export function validate(input = {}) {
  const line = (k) => String(input[k] ?? '').replace(/\s+/g, ' ').trim()
  const data = {
    sujet: input.sujet === 'automatisation' ? 'automatisation' : 'site',
    nom: line('nom'),
    activite: line('activite'),
    contact: line('contact'),
    formule: FORMULES.some((f) => f.value === input.formule) ? input.formule : UNDECIDED,
    message: String(input.message ?? '').trim(),
  }
  const errors = {}
  if (!data.nom) errors.nom = 'Indiquez votre nom.'
  if (!data.activite) errors.activite = 'Indiquez votre activité.'
  if (!data.contact) errors.contact = 'Indiquez un téléphone ou un e-mail.'
  else if (!isEmail(data.contact) && !isPhone(data.contact)) errors.contact = 'Ce téléphone ou cet e-mail semble incomplet.'
  for (const [k, max] of Object.entries(LIMITS)) if (data[k].length > max) errors[k] = `${max} caractères maximum.`
  return { data, errors }
}
