# Agence Novara — Sites web et automatisations sur mesure

Site d'Agence Novara (React, Vite, Tailwind), prérendu page par page pour le référencement et les moteurs IA.

## Pages
| URL | Fichier |
|---|---|
| `/` | `src/pages/Home.jsx` |
| `/automatisations` | `src/pages/Automatisations.jsx` |
| `/a-propos` | `src/pages/APropos.jsx` |
| `/questionnaire` | `src/pages/Questionnaire.jsx` |
| `/mentions-legales`, `/confidentialite`, `/cgv` | `src/pages/Legal.jsx` |

## Commandes
- `npm install` puis `npm run dev` pour travailler en local
- `npm run build` : génère les pages HTML (`scripts/gen-html.js`), construit le site, prérend chaque page,
  ajoute les données structurées, `sitemap.xml` et `llms.txt` (`prerender.js`)

## Textes et réglages
- Identité, offres web, FAQ, tarif de l'audit : `src/content.js`
- Textes de la page automatisations : `src/content-auto.js`
- Titres et descriptions SEO : `src/meta.js`

## Fonctions serveur (Vercel)
- Formulaires : `src/components/ContactForm.jsx` envoie à `api/contact.js`, qui transmet la demande par e-mail avec Resend
- Variables d'environnement (Vercel) : `RESEND_API_KEY` (obligatoire), `CONTACT_TO` et `CONTACT_FROM` (facultatives)
- En local, `npm run dev` n'exécute pas `api/` : tester l'envoi sur un aperçu Vercel

- Questionnaire `/questionnaire` : questions et règles de recommandation dans `src/questionnaire.js`, même envoi que les formulaires

## À compléter quand les vraies informations arrivent (`src/content.js`)
- `REVIEWS` : avis clients. La section s'affiche dès le premier avis.
- `FOUNDER_PHOTO` : photo de la fondatrice. Les initiales s'affichent en attendant.

## Redirections
`/tarifs`, `/contact` et `/realisations` mènent aux sections de l'accueil (`vercel.json`)

## Documentation
- `GEO.md` : stratégie de référencement et textes pour les réseaux
- `docs/procedure-audit.md` : procédure interne d'entretien (non publiée)
