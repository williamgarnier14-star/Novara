// Questionnaire « Quel site vous faut-il ? » : questions, analyse des réponses et formule conseillée.
// Partagé par la page (src/pages/Questionnaire.jsx) et la fonction d'envoi (api/contact.js).
import { PLANS } from './content.js'

export const MAX_REPONSE = 1500

// exemple : affiché en gris dans le champ. facultatif : la question peut être passée.
export const QUESTIONS = [
  { id: 'entreprise', q: 'Quel est le nom de votre entreprise ou de votre activité ?', exemple: 'Ex. : le nom affiché sur votre vitrine ou vos factures' },
  { id: 'metier', q: 'Quel est votre métier ?', exemple: 'Ex. : menuisier, restauratrice, coach sportif…' },
  { id: 'ville', q: 'Dans quelle ville êtes-vous situé, et quelle est votre zone d’intervention ?', exemple: 'Ex. : Saint-Malo, et 30 km autour' },
  { id: 'but', q: 'Quel est le but principal de votre site ?', exemple: 'Ex. : être trouvé sur Google, recevoir des appels, montrer mes réalisations…' },
  { id: 'clients', q: 'Qui sont vos clients ?', exemple: 'Ex. : particuliers, professionnels, touristes…' },
  { id: 'pages', q: 'Combien de pages souhaitez-vous sur votre site ?', exemple: 'Ex. : une seule page simple, ou plusieurs pages…' },
  { id: 'rubriques', q: 'Quelles rubriques souhaitez-vous ?', exemple: 'Ex. : accueil, services, réalisations, tarifs, à propos, contact…' },
  { id: 'fonctions', q: 'Quelles fonctionnalités souhaitez-vous ?', exemple: 'Ex. : formulaire de contact, réservation en ligne, galerie photos, avis clients, carte…' },
  { id: 'vente', q: 'Souhaitez-vous vendre en ligne sur votre site ?', exemple: 'Ex. : non, ou oui, quelques produits…' },
  { id: 'logo', q: 'Avez-vous déjà un logo ?', exemple: 'Ex. : oui, ou non, il est à créer…' },
  { id: 'photos', q: 'Avez-vous déjà des photos de votre activité ?', exemple: 'Ex. : oui, une dizaine prises au téléphone…' },
  { id: 'visuels', q: 'Que souhaitez-vous voir sur votre site : des animations 3D, des photos, des vidéos, ou autre chose ?', exemple: 'Ex. : surtout des photos de mes chantiers…' },
  { id: 'style', q: 'Quel style souhaitez-vous pour votre site ?', exemple: 'Ex. : sobre, coloré, haut de gamme… Vous pouvez citer un site que vous aimez.' },
  { id: 'existant', q: 'Avez-vous déjà un site internet ou des réseaux sociaux ? Si oui, lesquels ?', exemple: 'Ex. : une page Facebook, un compte Instagram…', facultatif: true },
  { id: 'domaine', q: 'Avez-vous déjà acheté votre nom de domaine ?', exemple: 'Ex. : oui, mon-entreprise.fr, ou non, pas encore…' },
  { id: 'email', q: 'Avez-vous déjà une adresse e-mail professionnelle ?', exemple: 'Ex. : oui, contact@mon-entreprise.fr, ou non…' },
  { id: 'coordonnees', q: 'Quelles coordonnées souhaitez-vous afficher sur le site ?', exemple: 'Ex. : téléphone, e-mail, adresse, horaires…' },
  { id: 'delai', q: 'Pour quand souhaitez-vous votre site ?', exemple: 'Ex. : dès que possible, avant la saison…' },
  { id: 'budget', q: 'Quel budget envisagez-vous ?', exemple: 'Ex. : entre 500 et 800 €, ou je ne sais pas encore…' },
  { id: 'contact', q: 'Quels sont votre nom et votre numéro de téléphone ou adresse e-mail, pour que nous puissions vous recontacter ?', exemple: 'Ex. : votre nom, puis votre téléphone ou votre e-mail' },
]

/* ---------- Coordonnées de la dernière question ---------- */
export const findEmail = (t = '') => t.match(/[^\s@<>,;:()]+@[^\s@<>,;:()]+\.[a-z]{2,}/i)?.[0] || ''
export const findPhone = (t = '') => (t.match(/(?:\+|\b)\d[\d\s().-]{7,}\d/g) || []).find((m) => { const n = m.replace(/\D/g, '').length; return n >= 9 && n <= 15 }) || ''

export function reponseErreur(question, value = '') {
  const v = value.trim()
  if (!v) return question.facultatif ? '' : 'Écrivez quelques mots pour continuer. « Je ne sais pas » convient aussi.'
  if (v.length > MAX_REPONSE) return `${MAX_REPONSE} caractères maximum.`
  if (question.id === 'contact' && !findEmail(v) && !findPhone(v)) return 'Ajoutez un numéro de téléphone ou une adresse e-mail complète.'
  return ''
}

/* ---------- Lecture des réponses écrites ---------- */
const norm = (s = '') => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’`]/g, "'").toLowerCase()
// Tournures qui contiennent « pas » ou « sans » sans être des refus
const FAUX_REFUS = /\b(?:n(?:e |')\w+ )?pas (seulement|que|uniquement|juste|mal|contre)\b|\bpourquoi pas\b|\bsans (doute|hesit\w*|probleme|souci|faute)\b|\bn'hesitez pas\b|\bn(?:e |')\w+ qu(?:e |')/g
const COUPURE = /[.;!?\n,()]|\b(?:mais|sauf|hormis|cependant|par contre|en revanche)\b|\b(?=(?:juste|seulement|uniquement|plutot)\b)|\bet (?=(?:une?|des|je|la|les?|oui)\b|j'|l')/
const REFUS_AVANT = /\bn'|\b(ne|pas|sans|aucune?|ni|non|jamais|inutile|rien|eviter|evitez)\b/
const REFUS_APRES = /^[^:=]{0,25}?[\s:=–-]+(non\b|inutile|pas (necessaire|besoin|utile|pour|la peine|maintenant)|je n'en|n'est pas|ne sont pas)/

// Morceaux de phrase, chacun avec l'information « refus déjà en cours » (« pas de 3D, de vidéo ni de… »)
function morceaux(texte) {
  let refus = false
  return norm(texte).replace(FAUX_REFUS, ' ').split(COUPURE).filter((m) => m?.trim()).map((m) => {
    const herite = refus && /^\s*(de |d'|ni |ou )/.test(m)
    refus = herite || REFUS_AVANT.test(m)
    return { texte: m, herite }
  })
}
// Vrai si le mot-clé est demandé au moins une fois, hors refus
function demande(texte, motif) {
  return morceaux(texte).some(({ texte: m, herite }) => !herite && [...m.matchAll(new RegExp(motif, 'g'))].some((x) => (
    !REFUS_AVANT.test(m.slice(0, x.index)) && !REFUS_APRES.test(m.slice(x.index + x[0].length))
  )))
}

const NOMBRES = { deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, sept: 7, huit: 8, neuf: 9, dix: 10, dizaine: 10, douze: 12, quinze: 15, quinzaine: 15, vingt: 20, vingtaine: 20 }
const NB = `\\d{1,3}|${Object.keys(NOMBRES).join('|')}`
// Un nombre ne compte que s'il désigne des pages (« 4 sections » est ignoré)
const NB_PAGES = new RegExp(`\\b(${NB})\\b(?=\\s*(?:(?:a|ou|et|-|–|/)\\s*(?:${NB})\\b\\s*)?(?:petites?|grandes?|belles?)?\\s*(?:de )?(?:pages?|environ|maxi\\w*|mini\\w*|ou plus|$))`, 'g')

// { max } : nombre de pages, Infinity si « beaucoup », null si inconnu ; { flou } : à préciser
function lirePages(texte) {
  const t = norm(texte)
  const nombres = morceaux(texte).filter((m) => !m.herite).flatMap(({ texte: m }) => (
    [...m.matchAll(NB_PAGES)].filter((x) => !REFUS_AVANT.test(m.slice(0, x.index))).map((x) => NOMBRES[x[1]] || Number(x[1]))
  )).filter((n) => n > 0)
  const max = Math.max(0, ...nombres)
  if (max > 1) return { max, flou: false }
  if (demande(texte, /\b(beaucoup|nombreuses|enormement)\b/)) return { max: Infinity, flou: true }
  const plusieurs = demande(texte, /\b(plusieurs|multi|quelques|differentes)|\bpages? par\b/) || (t.match(/\bune page\b/g) || []).length > 1
  const une = max === 1 || demande(texte, /\bune (seule |simple |unique )*page|\bpage (simple|unique)|\bone[ -]?page|\bune seule\b|^\s*une\s*$/)
  if (plusieurs) return { max: 2, plusieurs: true, flou: une && !/\bpages? par\b/.test(t) }
  return une ? { max: 1, flou: false } : { max: null, flou: true }
}

// Montant le plus haut cité, ou null
export function lireBudget(texte) {
  const t = norm(texte).replace(/(\d+)(?:[.,](\d))?\s?k\b/g, (_, a, b) => String(a * 1000 + (b || 0) * 100)).replace(/\bmille\b/g, '1000')
  const montants = (t.match(/\d{1,3}(?:[ .\u00a0\u202f]\d{3})+|\d+/g) || []).map((m) => Number(m.replace(/\D/g, ''))).filter((n) => n >= 50 && n < 100000)
  return montants.length ? Math.max(...montants) : null
}

function lireVente(texte) {
  const t = norm(texte).trim()
  if (/^\W*(oui|yes|tout a fait|bien sur|absolument|evidemment|volontiers|effectivement)\b/.test(t)) return 'oui'
  if (/ne sais pas|peut[- ]etre|a voir|eventuellement|pourquoi pas|plus tard|pas encore|reflechi/.test(t)) return 'peut-etre'
  if (/^\W*non\b/.test(t)) return 'non'
  if (demande(texte, /\b(vend\w*|vente|boutique|commandes?|paiement|produits?|souhait\w*|voudr\w*|aimer\w*|veux)\b/)) return 'oui'
  return REFUS_AVANT.test(t) ? 'non' : 'peut-etre'
}

const RESERVATION = /\breserv(er|ent|ations?)\b(?! (par|au) tel)|\brendez[- ]?vous en ligne|\bprise de (rendez|rdv)|\brdv en ligne/
const COMMANDE = /\bclick (and|&) collect|(?<!\b(sur|bon de) )\bcommandes?\b|\bcommander\b/
const VENTE = /\bvendre\b|\bvente en ligne|\bboutique en ligne|\be-?commerce|\bpaiement en ligne|\bpayer en ligne|\bbilletterie/
const TROIS_D = /\b3 ?d\b/
const ANIMATION = /\banimations?\b|\banimee?s?\b/
const VIDEO = /\bvideos?\b/
const FORMULAIRE = /\bformulaires?\b|\bdevis en ligne\b/
const CONTENU = /\bbeaucoup (de|d')\s?(pages|contenus?|textes?|rubriques|produits|services|informations?)|\bcatalogue\b|\b(nombreu(x|ses)|dizaines? de) (pages|rubriques|produits|services)/
const SUR_MESURE = /\bsur[- ]mesure\b|\b100 ?% personnalise|\b(entierement|totalement) personnalise|\bdirection artistique\b/
const VAGUE = /^\W*(je (ne )?sais pas( encore| trop)?|j'?sais pas|aucune idee|a voir( ensemble)?|a definir|peu importe|comme vous voulez|a vous de voir|\?+|-+)?\W*$/

// Déduit la formule des réponses : { formule, confirmer, raisons, aConfirmer }
export function analyser(reponses = {}) {
  const r = Object.fromEntries(QUESTIONS.map(({ id }) => [id, String(reponses[id] ?? '')]))
  const dans = (motif, ...ids) => ids.some((id) => demande(r[id], motif))
  const raisons = []
  const aConfirmer = []

  const pages = lirePages(r.pages)
  const rubriques = morceaux(r.rubriques.replace(/\bet\b|\//g, ',')).filter((m) => !m.herite && !REFUS_AVANT.test(m.texte) && !VAGUE.test(m.texte)).length
  const budget = lireBudget(r.budget)
  const vente = lireVente(r.vente)

  // Besoins qui relèvent de Signature
  const tous = ['but', 'rubriques', 'fonctions']
  const venteOui = vente === 'oui' || (vente !== 'non' && dans(VENTE, ...tous))
  const reservation = dans(RESERVATION, ...tous, 'vente')
  const commande = !venteOui && dans(COMMANDE, ...tous)
  const visuels = [
    dans(TROIS_D, 'fonctions', 'visuels', 'style') && 'des animations 3D',
    !dans(TROIS_D, 'fonctions', 'visuels', 'style') && dans(ANIMATION, 'visuels', 'style') && 'des animations',
    dans(VIDEO, 'fonctions', 'visuels', 'style') && 'des vidéos',
  ].filter(Boolean)
  const toutVisuel = !visuels.length && /^\W*(oui,? |un peu de |de )?tout\b|\bles trois\b/.test(norm(r.visuels)) && !REFUS_AVANT.test(norm(r.visuels))
  const contenu = pages.max > 5 || dans(CONTENU, 'pages', 'rubriques', 'fonctions')

  if (visuels.length) raisons.push(`Vous souhaitez ${visuels.join(' et ')} sur votre site.`)
  if (toutVisuel) { raisons.push('Vous aimeriez réunir photos, vidéos et animations.'); aConfirmer.push('Les animations et les vidéos à prévoir.') }
  if (venteOui) { raisons.push('Vous souhaitez vendre en ligne.'); aConfirmer.push('La vente en ligne, à préciser au devis.') }
  if (reservation) { raisons.push('Vous souhaitez proposer la réservation en ligne.'); aConfirmer.push('La réservation en ligne, à préciser au devis.') }
  if (commande) { raisons.push('Vous souhaitez recevoir des commandes par votre site.'); aConfirmer.push('Les commandes en ligne, à préciser au devis.') }
  if (contenu) raisons.push(Number.isFinite(pages.max) && pages.max > 5 ? `Vous prévoyez environ ${pages.max} pages.` : 'Vous avez beaucoup de contenu à présenter.')
  if (dans(SUR_MESURE, 'visuels', 'style')) raisons.push('Vous voulez un design entièrement sur mesure.')

  let formule = 'Signature'
  if (!raisons.length) {
    if (pages.max > 1) raisons.push(pages.plusieurs ? 'Vous souhaitez plusieurs pages.' : `Vous souhaitez ${pages.max} pages : cette formule va jusqu’à 5.`)
    if (dans(FORMULAIRE, ...tous, 'coordonnees')) raisons.push('Vous souhaitez un formulaire de contact.')
    if (!raisons.length && pages.max === null && rubriques >= 5) raisons.push(`Vous citez ${rubriques} rubriques : plusieurs pages seront plus claires.`)
    formule = raisons.length ? 'Pro' : 'Essentiel'
  }
  if (formule === 'Essentiel') {
    if (pages.max === 1) raisons.push('Une seule page vous suffit pour présenter votre activité.')
    raisons.push('Vous n’avez pas demandé de formulaire : le téléphone et l’e-mail cliquables suffisent.')
    if (rubriques > 4) aConfirmer.push(`Vos ${rubriques} rubriques : cette formule prévoit jusqu’à 4 sections.`)
  }

  const plan = PLANS.find((p) => p.name === formule)
  if (budget !== null && budget >= plan.amount) raisons.push('Le budget que vous envisagez couvre cette formule.')
  if (formule !== 'Essentiel' && dans(/\bgoogle\b|\breferenc\w*|\b(etre )?trouvee?s?\b|\bvisib\w*/, 'but')) {
    raisons.push(`Vous voulez être visible sur Google : l’optimisation ${formule === 'Pro' ? 'de base' : 'avancée'} est incluse.`)
  }
  if (raisons.length < 2) {
    raisons.push(formule === 'Signature'
      ? 'Le contenu et le nombre de pages se fixent ensemble au devis.'
      : 'Vous n’avez pas demandé d’animations ni de vidéos : inutile de payer une formule plus chère.')
  }

  if (pages.flou && formule !== 'Signature') aConfirmer.push('Le nombre de pages.')
  if (vente === 'peut-etre' && !venteOui) aConfirmer.push('La vente en ligne, si vous en avez besoin.')
  if (budget !== null && budget < plan.amount) aConfirmer.push(`Le budget : cette formule est à ${plan.price}, voyons ensemble vos priorités.`)
  const floues = ['but', 'pages', 'rubriques', 'fonctions', 'visuels', 'style'].filter((id) => VAGUE.test(norm(r[id]).trim())).length
  if (floues >= 3) aConfirmer.push('Vos besoins, encore à préciser.')

  return { formule, confirmer: aConfirmer.length > 0, raisons: raisons.slice(0, 3), aConfirmer }
}

/* ---------- E-mail envoyé à l'agence ---------- */
export function resumer(reponses, choix = '') {
  const voulue = PLANS.find((p) => p.name === choix)?.name
  const a = analyser(reponses)
  const ligne = (id) => String(reponses[id] ?? '').replace(/\s+/g, ' ').trim()
  return {
    sujet: `Questionnaire site web — ${ligne('entreprise').slice(0, 80)} — formule conseillée : ${a.formule}${a.confirmer ? ' (à confirmer)' : ''}`,
    texte: [
      `Formule conseillée : ${a.formule}${a.confirmer ? ' (à confirmer)' : ''}`,
      ...(voulue ? [`Formule choisie par le client dans les tarifs : ${voulue}`] : []),
      '', 'Pourquoi :', ...a.raisons.map((x) => `- ${x}`),
      ...(a.aConfirmer.length ? ['', 'À confirmer ensemble :', ...a.aConfirmer.map((x) => `- ${x}`)] : []),
      '', `Contact : ${ligne('contact')}`, '', '--- Réponses ---',
      ...QUESTIONS.flatMap(({ id, q }, i) => ['', `${i + 1}. ${q}`, String(reponses[id] ?? '').trim() || '(question passée)']),
    ].join('\n'),
  }
}
