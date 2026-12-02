import { useState } from 'react'
import { ArrowUpRight, Check, ChevronDown, KeyRound, Server, Wrench } from 'lucide-react'
import { STEPS, PLANS, PROJECTS, FAQ, FORM_WEB, EXTERNAL, IDENTITY } from '../content.js'
import { Shell, SectionHead } from '../components/ui.jsx'
import projectThumb from '../assets/emilie-project-thumb.webp'
import veloraThumb from '../assets/velora-project-thumb.webp'
import arboisThumb from '../assets/arbois-project-thumb.webp'
import valmontThumb from '../assets/valmont-project-thumb.webp'
import PresentationVideo from '../components/PresentationVideo.jsx'
import Hero3D from '../components/hero3d/Hero3D.jsx'

const PROJECT_IMAGES = { emilie: projectThumb, velora: veloraThumb, arbois: arboisThumb, valmont: valmontThumb }
// Hero : les sites d'exemple qui se construisent au scroll (constantes stables pour Hero3D)
const HERO_PROJECTS = PROJECTS.map((p) => ({ url: p.url, category: p.category, activity: p.activity, name: p.name, image: PROJECT_IMAGES[p.image] }))
const HERO_CTA = { href: FORM_WEB, label: 'Démarrer un projet' }

function Hero() {
  const intro = (
    <div className="px-6 pb-12 pt-16 text-center md:pb-20 md:pt-32">
      <div className="mx-auto max-w-[880px]">
        <div className="hero-in hero-fade inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-[13px] font-medium text-slate-body">
          <span className="animate-dot-pulse inline-block h-1.5 w-1.5 rounded-full bg-blue-glow" />
          Sites web dès 490 € · livrés en 1 à 3 jours
        </div>
        <h1 className="hero-in hero-lead mt-6 text-5xl font-extrabold leading-[1.05] tracking-tight text-white md:text-7xl">
          Plus de visibilité, <span className="hero-accent font-serif italic text-blue-soft">plus de clients</span>.
        </h1>
        <p className="hero-in hero-sub mx-auto mt-6 max-w-[620px] text-lg leading-relaxed text-slate-body md:text-xl">
          Des sites sur mesure, rapides et visibles sur Google, pour les indépendants et les petites entreprises.
        </p>
        <div className="hero-in hero-cta mt-10 flex flex-col justify-center gap-3.5 sm:flex-row">
          <a
            href={FORM_WEB}
            {...EXTERNAL}
            className="rounded-xl bg-blue-glow px-7 py-3.5 font-semibold text-white transition-all duration-200 active:scale-[0.97] hover:-translate-y-px hover:bg-blue-deep"
            style={{ boxShadow: '0 14px 32px -14px rgba(2,6,23,0.85)' }}
          >
            <span className="inline-flex items-center gap-2">Démarrer mon projet <ArrowUpRight size={17} /></span>
          </a>
          <a
            href="#tarifs"
            className="rounded-xl border-2 border-white/15 px-7 py-3.5 font-semibold text-white transition-all duration-200 hover:border-white/30 hover:bg-white/[0.03]"
          >
            Voir les tarifs
          </a>
        </div>
        <p className="hero-in hero-note mt-4 text-[13px] text-slate-body">Formulaire de 3 minutes, s’ouvre dans un nouvel onglet.</p>
        <a
          href="#realisations"
          aria-label="Découvrir"
          className="hero-in hero-note mt-10 inline-flex flex-col items-center gap-2 text-[13px] font-medium text-slate-body transition-colors duration-200 hover:text-white"
        >
          Découvrir
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15">
            <ChevronDown size={16} />
          </span>
        </a>
      </div>
    </div>
  )
  return <Hero3D intro={intro} projects={HERO_PROJECTS} cta={HERO_CTA} />
}

function About() {
  return (
    <section id="qui" className="mx-auto max-w-[1080px] scroll-mt-24 px-6 py-16 md:py-24" aria-labelledby="qui-titre">
      <div className={`fade-up grid items-center gap-8 rounded-3xl border border-white/10 bg-white/[0.04] p-8 md:grid-cols-[180px_1fr] md:gap-12 md:p-12`}>
        <div className="mx-auto flex h-32 w-32 items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-navy-800 to-navy-900 md:h-[180px] md:w-[180px]" style={{ boxShadow: '0 14px 48px -14px rgba(2,6,23,0.85)' }}>
          {/* Remplacer par une photo d'Émilie : src/assets/emilie.jpg */}
          <span className="font-display text-4xl font-semibold text-blue-soft md:text-5xl" aria-hidden="true">ÉC</span>
        </div>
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
  { icon: Server, title: 'Hébergé à votre nom', text: 'L’hébergement et le nom de domaine sont ouverts à votre nom. Nous nous occupons de la mise en place, vous réglez directement les éventuels frais, sans intermédiaire.' },
  { icon: Wrench, title: 'Maintenance à la demande', text: 'Les corrections sont offertes pendant 15 jours après la mise en ligne. Ensuite, chaque modification fait l’objet d’un devis, seulement quand vous en avez besoin.' },
]

function Terms() {
  return (
    <section id="conditions" className="mx-auto max-w-[1080px] scroll-mt-24 px-6 pb-16 md:pb-24" aria-labelledby="conditions-titre">
      <h2 id="conditions-titre" className="fade-up text-center text-2xl font-bold tracking-tight text-white md:text-3xl">Propriété, hébergement et maintenance</h2>
      <ul className="mt-10 grid gap-4 md:grid-cols-3 md:gap-6">
        {TERMS.map((t, i) => (
          <li key={t.title} className={`fade-up fade-up-${i + 1} rounded-2xl border border-white/10 bg-white/[0.04] p-6`}>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-glow/15 text-blue-soft"><t.icon size={18} /></span>
            <h3 className="mt-4 text-base font-semibold text-white">{t.title}</h3>
            <p className="mt-2 text-[14.5px] leading-relaxed text-slate-body">{t.text}</p>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-center text-[13px] text-slate-body">Détails dans nos <a href="/cgv" className="underline decoration-white/30 underline-offset-2 hover:text-white">conditions générales de vente</a>.</p>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-[720px] scroll-mt-24 px-6 py-24 text-center md:py-32">
      <div className="fade-up rounded-3xl border border-white/10 bg-white/[0.04] p-12 md:p-16">
        <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">Prêt à avoir un site qui vous ressemble ?</h2>
        <p className="mx-auto mt-4 max-w-lg text-[15.5px] text-slate-body">
          Décrivez votre projet en quelques minutes. Nous vous recontactons pour un premier échange de 30 minutes, offert et sans engagement.
        </p>
        <a
          href={FORM_WEB}
          {...EXTERNAL}
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-glow px-7 py-3.5 font-semibold text-white transition-all duration-200 active:scale-[0.97] hover:-translate-y-px hover:bg-blue-deep"
          style={{ boxShadow: '0 14px 32px -14px rgba(2,6,23,0.85)' }}
        >
          Démarrer mon projet <ArrowUpRight size={17} />
        </a>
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
          <div className="absolute inset-x-0 top-3 hidden h-px bg-gradient-to-r from-transparent via-white/10 to-transparent md:block" aria-hidden="true" />
          {STEPS.map((s, i) => (
            <li key={s.n} className={`fade-up fade-up-${i + 1} relative`}>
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

function Pricing() {
  return (
    <section id="tarifs" className="mx-auto max-w-[1080px] scroll-mt-24 px-6 py-16 md:py-24">
      <SectionHead eyebrow="Tarifs" title="Un prix clair, sans surprise" />
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {PLANS.map((p, i) => (
          <div
            key={p.name}
            className={`fade-up fade-up-${i + 1} relative flex flex-col rounded-2xl border p-8 ${p.highlight ? 'border-blue-glow bg-white/[0.06]' : 'border-white/10 bg-white/[0.04]'}`}
          >
            {p.highlight && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-blue-glow px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">
                Le plus choisi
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
            <a
              href={FORM_WEB}
              {...EXTERNAL}
              className={`mt-8 rounded-xl px-6 py-3 text-center text-sm font-semibold transition-all duration-200 ${p.highlight ? 'bg-blue-glow text-white hover:bg-blue-deep' : 'border-2 border-white/15 text-white hover:border-white/30 hover:bg-white/[0.03]'}`}
            >
              <span className="inline-flex items-center justify-center gap-1.5">Choisir {p.name} <ArrowUpRight size={15} /></span>
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}

function FaqItem({ q, a, index }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`fade-up fade-up-${Math.min(index + 1, 4)} overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]`}>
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


function Projects() {
  const [filter, setFilter] = useState('Tous')
  const activities = ['Tous', ...PROJECTS.map((p) => p.activity)]
  const shown = filter === 'Tous' ? PROJECTS : PROJECTS.filter((p) => p.activity === filter)
  return (
    <section id="realisations" className="mx-auto max-w-[1180px] scroll-mt-24 px-6 py-16 md:py-24">
      <SectionHead eyebrow="Réalisations" title="Exemples de réalisations" />
      <div className="fade-up fade-up-2 mt-10 flex flex-wrap justify-center gap-2.5" role="group" aria-label="Filtrer par activité">
        {activities.map((a) => (
          <button
            key={a}
            type="button"
            onClick={() => setFilter(a)}
            aria-pressed={filter === a}
            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-200 ${filter === a ? 'bg-blue-glow text-white' : 'border border-white/15 bg-white/[0.04] text-slate-body hover:border-white/30 hover:text-white'}`}
            style={filter === a ? { boxShadow: '0 14px 26px -14px rgba(2,6,23,0.85)' } : undefined}
          >
            {a}
          </button>
        ))}
      </div>
      <div className={`mt-10 grid gap-6 ${shown.length === 1 ? 'mx-auto max-w-[720px]' : shown.length === 3 ? 'md:grid-cols-2 lg:grid-cols-3' : 'md:grid-cols-2 xl:grid-cols-4'}`}>
        {shown.map((p, i) => (
          <a
            key={`${filter}-${p.url}`}
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`card-swap group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] transition-colors duration-200 hover:border-white/20`}
          >
            <div className="overflow-hidden">
              <img
                src={PROJECT_IMAGES[p.image]}
                alt={p.alt}
                width="1600"
                height="1000"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
            <div className="flex flex-1 flex-col items-start gap-4 p-6">
              <div className="flex-1">
                <p className="text-[12px] font-semibold uppercase tracking-wide text-blue-soft">{p.category}</p>
                <p className="mt-1.5 text-lg font-semibold text-white">{p.name}</p>
                <p className="mt-1 text-[14px] leading-relaxed text-slate-body">{p.text}</p>
              </div>
              <span className="inline-flex flex-none items-center gap-1.5 rounded-full border-2 border-white/15 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 group-hover:border-white/30">
                Voir le site <ArrowUpRight size={15} />
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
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
  return (
    <Shell current="/">
      <Hero />
      <Projects />
      <Process />
      <About />
      <Pricing />
      <Terms />
      <Faq />
      <Video />
      <Contact />
    </Shell>
  )
}
