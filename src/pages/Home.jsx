import { useEffect, useState } from 'react'
import { ArrowUpRight, Check, ChevronDown, KeyRound, Server, Wrench } from 'lucide-react'
import { STEPS, PLANS, PROJECTS, FAQ, FORM_WEB, QUESTIONNAIRE, IDENTITY } from '../content.js'
import { Shell, SectionHead } from '../components/ui.jsx'
import laplaqueThumb from '../assets/laplaque-project-thumb.webp'
import projectThumb from '../assets/emilie-project-thumb.webp'
import veloraThumb from '../assets/velora-project-thumb.webp'
import arboisThumb from '../assets/arbois-project-thumb.webp'
import valmontThumb from '../assets/valmont-project-thumb.webp'
import terraliaThumb from '../assets/terralia-project-thumb.webp'
import osmeaThumb from '../assets/osmea-project-thumb.webp'
import PresentationVideo from '../components/PresentationVideo.jsx'
import Showcase from '../components/Showcase.jsx'
import ContactForm from '../components/ContactForm.jsx'
import Reviews from '../components/Reviews.jsx'
import FounderPhoto from '../components/FounderPhoto.jsx'
import { FORMULES, UNDECIDED } from '../contact.js'

const PROJECT_IMAGES = { laplaque: laplaqueThumb, emilie: projectThumb, velora: veloraThumb, arbois: arboisThumb, valmont: valmontThumb, terralia: terraliaThumb, osmea: osmeaThumb }
// Vitrine sous le hero : les sites d'exemple (constante stable pour Showcase)
const SHOWCASE = PROJECTS.map((p) => ({ url: p.url, category: p.category, name: p.name, activity: p.activity, badge: p.badge, image: PROJECT_IMAGES[p.image] }))

function Hero() {
  const intro = (
    <div className="px-6 pb-12 pt-8 text-center md:pb-20 md:pt-32">
      <div className="mx-auto max-w-[880px]">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-[13px] font-medium text-slate-body">
          <span className="animate-dot-pulse inline-block h-1.5 w-1.5 rounded-full bg-blue-glow" />
          Sites web dès 490 € · livrés en 1 à 3 jours
        </div>
        <h1 className="mt-5 text-5xl font-bold leading-[1.05] tracking-[-0.01em] text-white md:text-7xl">
          Plus de visibilité, <span className="text-blue-soft">plus de clients</span>.
        </h1>
        <p className="mx-auto mt-5 max-w-[620px] text-lg md:mt-6 leading-relaxed text-slate-body md:text-xl">
          Des sites sur mesure, rapides et visibles sur Google, pour les indépendants et petites entreprises de Saint-Malo et du Pays malouin.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:mt-10 sm:flex-row sm:gap-3.5">
          <a
            href={FORM_WEB}
            className="rounded-xl bg-blue-glow px-7 py-3.5 font-semibold text-white transition-all duration-200 active:scale-[0.97] hover:-translate-y-px hover:bg-blue-deep"
            style={{ boxShadow: '0 14px 32px -14px rgba(2,6,23,0.85)' }}
          >
            <span className="inline-flex items-center gap-2">Démarrer mon projet <ArrowUpRight size={17} /></span>
          </a>
          <a
            href={QUESTIONNAIRE}
            className="rounded-xl border-2 border-blue-soft/60 px-7 py-3.5 font-semibold text-white transition-all duration-200 hover:border-white/30 hover:bg-white/[0.03]"
          >
            Quelle formule choisir ?
          </a>
        </div>
        <a href="#tarifs" className="mt-4 inline-flex min-h-11 items-center gap-2 text-[15.5px] font-semibold text-white underline decoration-blue-soft/70 underline-offset-4 transition-colors duration-200 hover:text-blue-soft">
          Voir les tarifs
        </a>
        <ul className="mx-auto mt-5 flex w-fit max-w-[820px] flex-col items-start justify-center text-left gap-x-6 gap-y-2 text-[14.5px] font-medium text-white/90 md:flex-row">
          {['Sans acompte — vous payez à la livraison', '15 jours de corrections offertes', 'Site et hébergement à votre nom'].map((t) => (
            <li key={t} className="flex items-center gap-2"><Check size={16} className="flex-none text-blue-soft" /> {t}</li>
          ))}
        </ul>
        <a
          href="#realisations"
          aria-label="Découvrir"
          className="mt-10 inline-flex flex-col items-center gap-2 text-[13px] font-medium text-slate-body transition-colors duration-200 hover:text-white"
        >
          Découvrir
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15">
            <ChevronDown size={16} />
          </span>
        </a>
      </div>
    </div>
  )
  return (
    <>
      <section aria-label="Agence Novara, création de sites web">{intro}</section>
      <Showcase projects={SHOWCASE} />
    </>
  )
}

function About() {
  return (
    <section id="qui" className="mx-auto max-w-[1080px] scroll-mt-24 px-6 pb-4 pt-10 md:pt-12" aria-labelledby="qui-titre">
      <div className={`fade-up grid items-center gap-8 rounded-3xl glow-card p-8 md:grid-cols-[180px_1fr] md:gap-12 md:p-12`}>
        <FounderPhoto className="mx-auto h-32 w-32 md:h-[180px] md:w-[180px]" initialsClass="text-4xl md:text-5xl" style={{ boxShadow: '0 14px 48px -14px rgba(2,6,23,0.85)' }} />
        <div className="text-center md:text-left">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-blue-soft">Derrière Agence Novara</p>
          <h2 id="qui-titre" className="mt-2 text-2xl font-bold tracking-tight text-white md:text-3xl">{IDENTITY.owner}, fondatrice</h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-slate-body">
            Entrepreneure indépendante dans le Pays de Saint-Malo, je connais le quotidien de ceux qui font tout eux-mêmes : se faire connaître, répondre vite, ne rien oublier. J’ai créé {IDENTITY.brand} pour donner aux indépendants et aux petites entreprises un site qui leur ressemble et qui leur amène des clients.
          </p>
          <a href="/a-propos" className="mt-5 inline-flex items-center gap-2 text-[15px] font-semibold text-white transition-colors duration-200 hover:text-blue-soft">
            Découvrir l’histoire de Novara <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}

// Conditions : propriété, hébergement, maintenance (voir aussi les CGV, article 7 et 8)
const TERMS = [
  { icon: KeyRound, title: 'Le site vous appartient', text: 'Après paiement, tout est à vous : le site, ses textes, ses images et votre nom de domaine. Vous restez libre de changer de prestataire.' },
  { icon: Server, title: 'Hébergé à votre nom', text: 'L’hébergement et le nom de domaine sont ouverts à votre nom. Je m’occupe de la mise en place, vous réglez directement les éventuels frais, sans intermédiaire.' },
  { icon: Wrench, title: 'Maintenance à la demande', text: 'Les corrections sont offertes pendant 15 jours après la mise en ligne. Ensuite, chaque modification fait l’objet d’un devis, seulement quand vous en avez besoin.' },
]

function Terms() {
  return (
    <section id="conditions" className="mx-auto max-w-[1080px] scroll-mt-24 px-6 pb-16 md:pb-24" aria-labelledby="conditions-titre">
      <h2 id="conditions-titre" className="fade-up text-center text-2xl font-bold tracking-tight text-white md:text-3xl">Propriété, hébergement et maintenance</h2>
      <ul className="mt-10 grid gap-4 md:grid-cols-3 md:gap-6">
        {TERMS.map((t, i) => (
          <li key={t.title} className={`fade-up fade-up-${i + 1} rounded-2xl glow-card p-6`}>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-glow/15 text-blue-soft"><t.icon size={18} /></span>
            <h3 className="mt-4 text-base font-semibold text-white">{t.title}</h3>
            <p className="mt-2 text-[14.5px] leading-relaxed text-slate-body">{t.text}</p>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-center text-[13px] text-slate-body">Détails dans les <a href="/cgv" className="underline decoration-white/30 underline-offset-2 hover:text-white">conditions générales de vente</a>.</p>
    </section>
  )
}

function Contact({ formule, onFormule }) {
  return (
    <section id="contact" className="mx-auto max-w-[780px] scroll-mt-28 px-4 py-16 sm:px-6 md:scroll-mt-20 md:py-24">
      <div className="relative rounded-3xl glow-card px-5 py-9 sm:p-10 md:p-14">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">Prêt à avoir un site qui vous ressemble ?</h2>
          <p className="mx-auto mt-4 max-w-lg text-[15.5px] leading-relaxed text-slate-body">
            Quelques mots suffisent. Je vous recontacte pour un premier échange de 30 minutes, offert et sans engagement.
          </p>
        </div>
        <ContactForm formule={formule} onFormule={onFormule} />
      </div>
    </section>
  )
}

function Process() {
  return (
    <section id="process" className="scroll-mt-24 bg-navy-900/50 py-16 md:py-24">
      <div className="mx-auto max-w-[1080px] px-6">
        <SectionHead eyebrow="Comment ça marche" title="Un process simple, en 4 étapes" />
        <ol className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
                    {STEPS.map((s, i) => (
            <li key={s.n} className={`fade-up fade-up-${i + 1} glow-card relative rounded-2xl p-6`}>
              <p className="text-2xl font-extrabold text-blue-soft">{s.n}</p>
              <h3 className="mt-3 text-base font-semibold text-white">{s.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-slate-body">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Pricing({ onChoose }) {
  return (
    <section id="tarifs" className="mx-auto max-w-[1080px] scroll-mt-24 px-6 py-16 md:py-24">
      <SectionHead eyebrow="Tarifs" title="Un prix clair, sans surprise" />
      <p className="mx-auto mt-4 max-w-xl text-center text-[15.5px] leading-relaxed text-slate-body">
        <strong className="font-semibold text-white">Sans acompte</strong>, vous payez à la livraison. TVA non applicable (article 293 B du CGI) : le prix affiché est le prix payé.
      </p>
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {PLANS.map((p, i) => (
          <div
            key={p.name}
            className={`fade-up fade-up-${i + 1} relative flex flex-col rounded-2xl border p-8 glow-card ${p.highlight ? 'glow-card-strong' : ''}`}
          >
            {p.badge && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-blue-glow px-3.5 py-1 text-[12.5px] font-semibold text-white">
                {p.badge}
              </span>
            )}
            <h3 className="text-lg font-bold text-white">{p.name}</h3>
            <p className="mt-2 text-3xl font-extrabold text-white">{p.price}</p>
            <p className="mt-3 text-[14px] leading-relaxed text-slate-body">{p.tagline}</p>
            <ul className="mt-6 flex flex-1 flex-col gap-3">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-[14px] text-slate-body">
                  <Check size={16} className="mt-0.5 flex-none text-blue-soft" />
                  {f}
                </li>
              ))}
            </ul>
            {p.note && <p className="mt-5 text-[13px] leading-relaxed text-slate-body">{p.note}</p>}
            <a
              href={`/?formule=${encodeURIComponent(p.name)}#contact`}
              onClick={(e) => onChoose(e, p.name)}
              className={`mt-8 rounded-xl px-6 py-3 text-center text-sm font-semibold transition-all duration-200 ${p.highlight ? 'bg-blue-glow text-white hover:bg-blue-deep' : 'border-2 border-white/15 text-white hover:border-white/30 hover:bg-white/[0.03]'}`}
            >
              <span className="inline-flex items-center justify-center gap-1.5">Choisir {p.name} <ArrowUpRight size={15} /></span>
            </a>
          </div>
        ))}
      </div>
      <p className="mx-auto mt-10 max-w-2xl text-center text-[16px] leading-relaxed text-slate-body">
        Vous hésitez entre les formules ?{' '}
        <a href={QUESTIONNAIRE} className="font-semibold text-white underline decoration-blue-soft/70 underline-offset-4 hover:text-blue-soft">Répondez à notre questionnaire</a>
        , nous vous indiquerons celle qui vous convient.
      </p>
    </section>
  )
}

function FaqItem({ q, a, index }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`fade-up fade-up-${Math.min(index + 1, 4)} overflow-hidden rounded-2xl glow-card`}>
      <h3>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
        >
          <span className="text-[15px] font-semibold text-white">{q}</span>
          <ChevronDown size={18} className={`flex-none text-slate-body transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
        </button>
      </h3>
      {/* La réponse reste dans la page (lisible par Google et les IA), seulement masquée à l'écran */}
      <p hidden={!open} className="px-6 pb-5 text-[14.5px] leading-relaxed text-slate-body">{a}</p>
    </div>
  )
}


function Video() {
  return (
    <section className="mx-auto max-w-[880px] px-6 pb-8 pt-16 text-center">
      <SectionHead eyebrow="Présentation" title="Agence Novara en 45 secondes" />
      <PresentationVideo className="fade-up fade-up-2 mt-10" src="/presentation.mp4" poster="/presentation-poster.jpg" duration="0:45" label="Voir la présentation" />
    </section>
  )
}

function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-[760px] scroll-mt-24 px-6 py-16 md:py-24">
      <SectionHead eyebrow="Questions fréquentes" title="Tout ce qu'il faut savoir" />
      <div className="mt-14 flex flex-col gap-4">
        {FAQ.map((f, i) => <FaqItem key={f.q} q={f.q} a={f.a} index={i} />)}
      </div>
    </section>
  )
}

export default function Home() {
  const [formule, setFormule] = useState(UNDECIDED)

  // Lien direct, ex. /?formule=Pro#contact
  useEffect(() => {
    const asked = new URLSearchParams(window.location.search).get('formule')
    const found = asked && FORMULES.find((f) => f.value.toLowerCase() === asked.toLowerCase())
    if (found) setFormule(found.value)
  }, [])

  // « Choisir Pro » : formule présélectionnée, sans recharger la page
  function choose(e, name) {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return
    e.preventDefault()
    setFormule(name)
    document.getElementById('contact').scrollIntoView()
  }

  return (
    <Shell current="/">
      <Hero />
      <Process />
      <Pricing onChoose={choose} />
      <Terms />
      <Reviews />
      <Faq />
      <Video />
      <About />
      <Contact formule={formule} onFormule={setFormule} />
    </Shell>
  )
}
