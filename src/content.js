// Tous les textes du site au même endroit.
// Le prérendu s'en sert aussi pour générer les données structurées (GEO).

export const SITE_URL = 'https://www.agencenovara.fr'

// Formulaires intégrés au site (src/components/ContactForm.jsx, envoi par api/contact.js)
export const FORM_WEB = '/questionnaire'
export const QUESTIONNAIRE = '/questionnaire'
export const FORM_AUTO = '/automatisations#questionnaire'

// Identité publique (mentions légales, CGV, données structurées)
export const IDENTITY = {
  brand: 'Agence Novara',
  owner: 'Émilie Caignet',
  legalForm: 'Entreprise individuelle (EI)',
  legalName: 'Émilie Caignet (EI), exerçant sous le nom commercial Agence Novara',
  siret: '792 214 116 00016',
  street: '22 La Herlise',
  postalCode: '35540',
  city: 'Miniac-Morvan',
  region: 'Pays de Saint-Malo',
  email: 'contact@agencenovara.fr',
  phone: '06 72 36 40 97',
  phoneIntl: '+33672364097',
  // À vérifier avec les CGV validées
  vat: 'TVA non applicable, article 293 B du Code général des impôts.',
}

// À COMPLÉTER : photo de la fondatrice. Déposer le fichier dans public/ (carré, 640 px ou plus)
// puis écrire son chemin, ex. '/emilie.jpg'. Tant que c'est null, les initiales s'affichent.
export const FOUNDER_PHOTO = null

// À COMPLÉTER : vrais avis clients uniquement, avec leur accord. La section apparaît dès le premier avis.
// { name: '', activity: '', city: '', text: '', url: '' }  (url : lien vers l'avis Google, facultatif)
export const REVIEWS = []

export const NAV = [
  { label: 'Sites web', href: '/' },
  { label: 'Automatisation IA', href: '/automatisations' },
  { label: 'Réalisations', href: '/#realisations' },
  { label: 'Tarifs', href: '/#tarifs' },
  { label: 'À propos', href: '/a-propos' },
  { label: 'Questionnaire', href: '/questionnaire' },
  { label: 'Contact', href: '/#contact' },
]

export const FOOTER_LINKS = [
  { label: 'Contact', href: '/#contact' },
  { label: 'Mentions légales', href: '/mentions-legales' },
  { label: 'Politique de confidentialité', href: '/confidentialite' },
  { label: 'Conditions générales de vente', href: '/cgv' },
]


export const PROFILES = [
  {
    n: '01',
    badge: 'Indépendant ou artisan',
    title: 'Vous voulez un site qui inspire confiance dès la première visite.',
    text: 'Un site vitrine clair, rapide, qui présente votre activité et donne envie de vous contacter — sans jargon technique de votre côté.',
  },
  {
    n: '02',
    badge: 'PME ou startup',
    title: 'Vous voulez un site qui accompagne votre croissance.',
    text: "Un site structuré pour convertir des visiteurs en clients : formulaires, prise de rendez-vous, mise en avant de vos offres, tout pensé pour l'action.",
  },
]

// Bloc « En bref » : réponses courtes et factuelles, faciles à citer par Google et les IA
export const KEY_FACTS = [
  { label: 'Prestation', value: 'Création de site web sur mesure : site vitrine une page ou site multi-pages' },
  { label: 'Pour qui', value: 'Indépendants, artisans, professions libérales, PME et startups' },
  { label: 'Prix', value: 'De 490 € à 990 €, tarif fixe annoncé dès le départ, sans acompte, TVA non applicable' },
  { label: 'Délai', value: '1 à 3 jours selon la formule' },
  { label: 'Inclus', value: 'Design adapté au mobile, optimisation pour Google, révisions, 15 jours de corrections après la mise en ligne' },
  { label: 'Démarrage', value: 'Premier échange offert de 30 minutes, sans engagement' },
  { label: 'Basée', value: 'Pays de Saint-Malo (Ille-et-Vilaine), clients partout en France' },
]

export const WHY = [
  { icon: 'zap', title: 'Rapide', text: 'Livraison en 1 à 3 jours selon la formule, sans attente interminable.' },
  { icon: 'palette', title: 'Sur mesure', text: 'Aucun template générique : un design pensé pour votre activité et votre image.' },
  { icon: 'wallet', title: 'Prix transparent', text: 'Un tarif fixe annoncé dès le départ, sans frais cachés ni surprise en cours de route.' },
  { icon: 'lifebuoy', title: 'Accompagnement', text: 'Disponible après la mise en ligne pour les ajustements et vos questions.' },
]

export const STEPS = [
  { n: '01', title: 'Découverte', text: 'On échange sur votre activité, vos objectifs et ce dont vous avez vraiment besoin.' },
  { n: '02', title: 'Design', text: 'Je vous propose une direction visuelle sur mesure, alignée avec votre image.' },
  { n: '03', title: 'Développement', text: 'Je code le site : rapide, adapté à tous les écrans, optimisé pour le référencement.' },
  { n: '04', title: 'Lancement', text: 'Mise en ligne, formation rapide, et je reste disponible après la livraison.' },
]

export const PLANS = [
  {
    name: 'Essentiel',
    price: '490 €',
    amount: 490,
    tagline: 'Pour démarrer avec un site propre et efficace',
    features: [
      'Site vitrine une page',
      'Design adapté à tous les écrans (mobile, tablette, ordinateur)',
      "Jusqu'à 4 sections sur mesure",
      'Téléphone et e-mail cliquables, pour vous joindre en un geste',
      '1 aller-retour de révisions',
    ],
    note: 'Formulaire de contact à partir de la formule Pro.',
    highlight: false,
  },
  {
    name: 'Pro',
    price: '790 €',
    amount: 790,
    tagline: 'Pour un site qui structure votre activité',
    features: [
      "Site multi-pages (jusqu'à 5 pages)",
      'Design adapté à tous les écrans, sur mesure',
      'Formulaire de contact intégré',
      'Optimisation de base pour être bien référencé sur Google',
      '2 allers-retours de révisions',
    ],
    highlight: true,
    badge: 'Le plus complet pour démarrer',
  },
  {
    name: 'Signature',
    price: '990 €',
    amount: 990,
    tagline: 'Pour un site entièrement sur mesure',
    features: [
      'Site multi-pages, nombre de pages fixé ensemble au devis',
      'Formulaire de contact intégré',
      'Direction artistique 100% personnalisée',
      'Animations et micro-interactions',
      'Optimisation avancée pour être bien référencé sur Google',
      'Révisions jusqu’à votre validation, dans le cadre du devis',
      'Accompagnement après lancement',
    ],
    highlight: false,
  },
]

// badge : « Exemple de site » pour une démonstration, « Site client » pour un vrai client livré.
export const PROJECTS = [
  {
    url: 'https://site-food-truck-exemple.vercel.app',
    category: 'Food truck',
    name: 'La Plaque',
    text: 'Site gourmand pour un food truck : burger animé au défilement, carte, tournée de la semaine et commande par téléphone.',
    alt: 'Aperçu du site du food truck La Plaque',
    image: 'laplaque',
    activity: 'Food truck',
    badge: 'Exemple de site',
  },
  {
    url: 'https://www.emiliecaignetimmobilier.fr',
    category: 'Mandataire immobilier',
    name: 'Emilie Caignet Immobilier',
    text: 'Site multi-pages complet : estimation, biens en vente, conseils et avis clients.',
    alt: 'Aperçu du site Emilie Caignet Immobilier',
    image: 'emilie',
    activity: 'Immobilier',
    badge: 'Exemple de site',
  },
  {
    url: 'https://velora-nine-pink.vercel.app',
    category: 'Restaurant gastronomique',
    name: 'Velora',
    text: 'Site élégant pour un restaurant : la maison, les menus dégustation, les accords mets et vins et la réservation.',
    alt: 'Aperçu du site du restaurant Velora',
    image: 'velora',
    activity: 'Restaurant',
    badge: 'Exemple de site',
  },
  {
    url: 'https://arbois.vercel.app',
    category: 'Menuisier à Saint-Malo',
    name: 'Arbois',
    text: 'Site pour un artisan menuisier : savoir-faire, réalisations, l\'atelier et demande de devis.',
    alt: 'Aperçu du site de la menuiserie Arbois',
    image: 'arbois',
    activity: 'Menuiserie',
    badge: 'Exemple de site',
  },
  {
    url: 'https://exemple-p-tisserie-chi.vercel.app',
    category: 'Pâtisserie à Saint-Malo',
    name: 'Maison Valmont',
    text: 'Site raffiné pour une pâtisserie : créations, commandes sur mesure, boutique et réservation de dégustation.',
    alt: 'Aperçu du site de la pâtisserie Maison Valmont',
    image: 'valmont',
    activity: 'Pâtisserie',
    badge: 'Exemple de site',
  },
  {
    url: 'https://exemple-site-paysagiste.vercel.app',
    category: 'Architecte paysagiste',
    name: 'Terralia',
    text: 'Site immersif pour un paysagiste : prestations, réalisations, méthode de travail et demande de devis.',
    alt: 'Aperçu du site du paysagiste Terralia',
    image: 'terralia',
    activity: 'Paysagiste',
    badge: 'Exemple de site',
  },
  {
    url: 'https://exemple-site-beaut.vercel.app',
    category: 'Institut de beauté à Saint-Malo',
    name: 'Osméa',
    text: 'Site apaisant pour un institut de beauté et spa : soins, univers du lieu et réservation en ligne.',
    alt: 'Aperçu du site de l\'institut de beauté Osméa',
    image: 'osmea',
    activity: 'Beauté',
    badge: 'Exemple de site',
  },
]

export const FAQ = [
  {
    q: 'Combien de temps pour livrer mon site ?',
    a: 'Comptez entre 1 et 3 jours selon la formule choisie. Le délai précis est confirmé après notre échange de découverte.',
  },
  {
    q: "Combien coûte la création d'un site internet avec Agence Novara ?",
    a: "Les tarifs sont fixes et annoncés dès le départ : 490 € pour un site vitrine une page (Essentiel), 790 € pour un site jusqu'à 5 pages (Pro) et 990 € pour un site entièrement sur mesure, avec un nombre de pages fixé ensemble au devis (Signature). Vous ne versez aucun acompte et la TVA n'est pas applicable : le prix affiché est le prix payé.",
  },
  {
    q: 'Mon site sera-t-il bien référencé sur Google et visible dans les IA ?',
    a: "Oui. Chaque site est rapide, adapté au mobile et structuré pour les moteurs de recherche : titres, descriptions, données structurées et contenus clairs. Cette structure aide aussi les assistants IA comme ChatGPT, Gemini ou Perplexity à comprendre votre activité et à la recommander.",
  },
  {
    q: 'Est-ce que je peux modifier le contenu moi-même après ?',
    a: 'Oui. Selon vos besoins, le site peut être livré avec une interface simple vous permettant de modifier textes et images, ou j’effectue les mises à jour à votre place, sur devis.',
  },
  {
    q: 'Proposez-vous la maintenance après la mise en ligne ?',
    a: "Oui. Les corrections sont offertes pendant 15 jours après la mise en ligne. Ensuite, chaque modification fait l'objet d'un devis, uniquement quand vous en avez besoin.",
  },
  {
    q: 'À qui appartient le site, et qui l’héberge ?',
    a: "À vous. Après paiement intégral, le site, ses contenus et votre nom de domaine vous appartiennent. L'hébergement et le nom de domaine sont ouverts à votre nom : vous gardez les accès et réglez directement les éventuels frais. Vous pouvez confier votre site à un autre prestataire à tout moment.",
  },
]

export const AUDIT_LAUNCH_END = '2027-03-31' // inclus, heure de Paris
export const AUDIT_PRICE_LAUNCH = 150
export const AUDIT_PRICE_STANDARD = 200

// Date du jour en France métropolitaine, au format AAAA-MM-JJ
export function parisDate(d = new Date()) {
  return new Intl.DateTimeFormat('fr-CA', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d)
}
export const auditPrice = (d) => (parisDate(d) <= AUDIT_LAUNCH_END ? AUDIT_PRICE_LAUNCH : AUDIT_PRICE_STANDARD)
