// Adresse, titre et description de chaque page : un titre et une description uniques par page.
// Utilisé par scripts/gen-html.js (balises HTML) et src/pages/registry.js (plan du site).
export const META = {
  home: {
    path: '/',
    title: 'Création de site web à Saint-Malo dès 490 € | Agence Novara',
    description: 'Site web sur mesure pour indépendants, artisans et petites entreprises de Saint-Malo et du Pays malouin. Dès 490 €, sans acompte, livré en 1 à 3 jours.',
    priority: '1.0',
  },
  automatisations: {
    path: '/automatisations',
    title: 'Automatisation IA pour indépendants à Saint-Malo | Agence Novara',
    description: 'Devis, relances, comptes rendus : des automatisations sur mesure pour indépendants et TPE, à Saint-Malo et en visio. Premier échange de 30 minutes offert.',
    priority: '0.9',
  },
  apropos: {
    path: '/a-propos',
    title: 'Émilie Caignet, créatrice de sites web près de Saint-Malo | Novara',
    description: 'Entrepreneure indépendante à Miniac-Morvan, près de Saint-Malo, Émilie Caignet crée des sites web et des automatisations pour les petites entreprises.',
    priority: '0.6',
  },
  questionnaire: {
    path: '/questionnaire',
    title: 'Quel site web créer à Saint-Malo ? Questionnaire | Agence Novara',
    description: 'Création de site web à Saint-Malo : répondez à 20 questions simples sur votre activité et découvrez la formule adaptée, de 490 à 990 €, sans acompte.',
    priority: '0.7',
  },
  mentions: { path: '/mentions-legales', title: 'Mentions légales | Agence Novara', description: 'Éditrice, hébergeur et propriété intellectuelle : les mentions légales du site Agence Novara.', priority: '0.1', noindex: true },
  confidentialite: { path: '/confidentialite', title: 'Politique de confidentialité | Agence Novara', description: 'Comment Agence Novara collecte, utilise et protège vos données personnelles.', priority: '0.1', noindex: true },
  cgv: { path: '/cgv', title: 'Conditions générales de vente | Agence Novara', description: 'Conditions générales de vente des prestations d’Agence Novara : sites web, audits, automatisations et suivi.', priority: '0.1', noindex: true },
  // Servie par Vercel pour toute adresse inconnue
  notfound: { path: '/404', file: '404.html', title: 'Page introuvable | Agence Novara', description: 'Cette page n’existe pas ou a été déplacée.', priority: '0', noindex: true },
}
export const htmlFile = (p) => p.file || (p.path === '/' ? 'index.html' : `${p.path.slice(1)}/index.html`)
