import { useState } from 'react'
import { ArrowUpRight, Check, Plus, KeyRound, Server, Wrench } from 'lucide-react'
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
    <div className="mx-auto max-w-[1180px] px-6 pb-12 pt-12 md:pb-20 md:pt-24">
      <p className="hero-in hero-fade eyebrow">Agence web · {IDENTITY.region}</p>
      <h1 className="hero-in hero-lead display mt-6 max-w-[13ch] text-[3.3rem] md:text-[6.4rem]">
        Plus de visibilité, <span className="hero-accent italic text-blue-soft">plus de clients.</span>
      </h1>
      <div className="mt-8 grid gap-10 md:mt-12 md:grid-cols-12 md:items-end">
        <div className="md:col-span-6">
          <p className="hero-in hero-sub max-w-[34rem] text-lg leading-relaxed text-slate-body md:text-xl">
            Des sites sur mesure, rapides et visibles sur Google, pour les indépendants et les petites entreprises.
          </p>
          <div className="hero-in hero-cta mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={FORM_WEB} {...EXTERNAL} className="btn-primary">Démarrer mon projet <ArrowUpRight size={17} /></a>
            <a href="#tarifs" className="btn-ghost">Voir les tarifs</a>
          </div>
          <p className="hero-in hero-note mt-4 text-[13px] text-slate-body">Formulaire de 3 minutes, s’ouvre dans un nouvel onglet.</p>
        </div>
        <dl className="hero-in hero-note hidden text-[14px] md:col-span-4 md:col-start-9 md:block">
          {[
            ['Tarif', 'Dès 490 €, prix fixe'],
            ['Délai', '1 à 3 jours'],
            ['Propriété', 'Le site est à vous'],
          ].map(([k, v]) => (
            <div key={k} className="rule flex items-baseline justify-between gap-4 border-t py-3.5 last:border-b">
              <dt className="text-slate-body">{k}</dt>
              <dd className="font-medium text-white">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
  return <Hero3D intro={intro} projects={HERO_PROJECTS} cta={HERO_CTA} />
}

// Réalisations : une grande image par site, en alternance gauche / droite
function Projects() {
  return (
    <section id="realisations" className="mx-auto max-w-[1180px] scroll-mt-24 px-6 py-20 md:py-32">
      <SectionHead
        eyebrow="Réalisations"
        title={<>Un site pensé pour <em>chaque métier</em></>}
        intro="Restaurant, artisan, pâtisserie, conseil : chaque site a son univers, ses couleurs et son ton. Tous sont rapides, lisibles sur mobile et prêts pour Google."
      />
      <ol className="mt-16 flex flex-col gap-20 md:mt-24 md:gap-32">
        {PROJECTS.map((p, i) => {
          const flip = i % 2 === 1
          return (
            <li key={p.url} className="grid items-center gap-7 md:grid-cols-12 md:gap-10">
              <a
                href={p.url}
                {...EXTERNAL}
                aria-label={`Voir le site ${p.name} (nouvel onglet)`}
                className={`fade-up group block overflow-hidden rounded-2xl ring-1 ring-white/10 md:row-start-1 md:col-span-7 ${flip ? 'md:col-start-6' : 'md:col-start-1'}`}
                style={{ boxShadow: '0 40px 80px -40px rgba(2,6,23,0.95)' }}
              >
                <img
                  src={PROJECT_IMAGES[p.image]}
                  alt={p.alt}
                  width="1200"
                  height="750"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </a>
              <div className={`md:row-start-1 md:col-span-4 ${flip ? 'md:col-start-1' : 'md:col-start-9'}`}>
                <p className="fade-up font-serif text-2xl italic text-blue-soft">{String(i + 1).padStart(2, '0')}</p>
                <p className="fade-up fade-up-1 mt-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-slate-body">{p.category}</p>
                <h3 className="fade-up fade-up-1 title-lg mt-2">{p.name}</h3>
                <p className="fade-up fade-up-2 mt-4 text-[15px] leading-relaxed text-slate-body">{p.text}</p>
                <a href={p.url} {...EXTERNAL} className="fade-up fade-up-3 link-line mt-6 text-[15px]">
                  Voir le site <ArrowUpRight size={16} />
                </a>
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

function Process() {
  return (
    <section id="process" className="rule scroll-mt-24 border-y bg-navy-900/40 py-20 md:py-32">
      <div className="mx-auto max-w-[1180px] px-6">
        <SectionHead
          eyebrow="Méthode"
          title={<>Un process simple, <em>en 4 étapes</em></>}
          intro="Un seul interlocuteur du premier échange à la mise en ligne. Vous validez chaque étape avant la suivante."
        />
        <ol className="rule mt-14 grid border-t md:mt-20 md:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.n} className={`fade-up fade-up-${i + 1} rule border-b py-8 md:border-b-0 md:py-10 ${i ? 'md:border-l md:pl-8' : ''} md:pr-6`}>
              <p className="font-serif text-5xl text-white/90 md:text-6xl">{s.n}</p>
              <h3 className="mt-5 text-[17px] font-semibold text-white">{s.title}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-slate-body">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="qui" className="mx-auto max-w-[1180px] scroll-mt-24 px-6 py-20 md:py-32" aria-labelledby="qui-titre">
      <div className="grid items-center gap-12 md:grid-cols-12 md:gap-10">
        {/* Remplacer le monogramme par une photo d'Émilie : src/assets/emilie.jpg */}
        <div className="fade-up relative mx-auto aspect-[4/5] w-full max-w-[360px] overflow-hidden rounded-[28px] ring-1 ring-white/10 md:col-span-5 md:max-w-none" style={{ background: 'radial-gradient(120% 80% at 30% 10%, #1B2A52 0%, #0B111F 60%, #060912 100%)' }} aria-hidden="true">
          <svg className="absolute -right-10 top-8 h-[85%] opacity-[0.16]" viewBox="0 0 24 24" fill="none" stroke="#6E8FE8" strokeWidth="0.3">
            <path d="M2.5 2V22M4.4 2V22M6.3 2V22M17.7 2V22M19.6 2V22M21.5 2V22" />
            <path d="M6.3 2.3L17.7 16.8M6.3 4.9L17.7 19.4M6.3 7.5L17.7 22" />
          </svg>
          <span className="absolute left-8 top-6 font-serif text-[9rem] italic leading-none text-blue-soft md:text-[11rem]">ÉC</span>
          <div className="absolute inset-x-8 bottom-8">
            <p className="text-[15px] font-semibold text-white">{IDENTITY.owner}</p>
            <p className="mt-1 text-[13px] text-slate-body">Fondatrice · {IDENTITY.region}</p>
          </div>
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <p className="fade-up eyebrow">Derrière {IDENTITY.brand}</p>
          <h2 id="qui-titre" className="fade-up fade-up-1 title-xl mt-5">{IDENTITY.owner}, <em>fondatrice</em></h2>
          <blockquote className="fade-up fade-up-2 mt-8 border-l-2 border-blue-glow pl-6 font-serif text-2xl leading-snug text-white/90 md:text-[1.9rem]">
            « Un site qui vous ressemble, et qui vous amène des clients. »
          </blockquote>
          <p className="fade-up fade-up-3 mt-8 text-[15.5px] leading-relaxed text-slate-body">
            Entrepreneure indépendante dans le Pays de Saint-Malo, je connais le quotidien de ceux qui font tout eux-mêmes : se faire connaître, répondre vite, ne rien oublier. J’ai créé {IDENTITY.brand} pour leur donner un site à leur image, simple à faire vivre.
          </p>
          <a href="/a-propos" className="fade-up fade-up-4 link-line mt-8 text-[15px]">
            Découvrir l’histoire de Novara <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}

function Pricing() {
  return (
    <section id="tarifs" className="mx-auto max-w-[1180px] scroll-mt-24 px-6 py-20 md:py-32">
      <SectionHead
        eyebrow="Tarifs"
        title={<>Un prix clair, <em>sans surprise</em></>}
        intro="Un tarif fixe, annoncé avant de commencer. Une fois réglé, le site, ses textes et ses images vous appartiennent."
      />
      <div className="rule mt-14 grid border-t md:mt-20 md:grid-cols-3">
        {PLANS.map((p, i) => (
          <div
            key={p.name}
            className={`fade-up fade-up-${i + 1} relative flex flex-col py-10 md:px-8 ${i ? 'rule border-t md:border-l md:border-t-0' : 'md:pl-0'} ${p.highlight ? 'md:bg-white/[0.03]' : ''}`}
          >
            {p.highlight && <span className="absolute inset-x-0 -top-px h-[2px] bg-blue-glow" aria-hidden="true" />}
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-[13px] font-semibold uppercase tracking-[0.16em] text-white">{p.name}</h3>
              {p.highlight && <span className="rounded-full bg-blue-glow/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-blue-soft">Le plus choisi</span>}
            </div>
            <p className="display mt-6 text-6xl md:text-7xl">{p.price}</p>
            <p className="mt-4 text-[14.5px] leading-relaxed text-slate-body">{p.tagline}</p>
            <ul className="mt-8 flex flex-1 flex-col gap-3">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-[14.5px] text-slate-body">
                  <Check size={16} className="mt-0.5 flex-none text-blue-soft" />
                  {f}
                </li>
              ))}
            </ul>
            <a href={FORM_WEB} {...EXTERNAL} className={`mt-10 ${p.highlight ? 'btn-primary' : 'btn-ghost'}`}>
              Choisir {p.name} <ArrowUpRight size={16} />
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}

// Conditions : propriété, hébergement, maintenance (voir aussi les CGV, articles 7 à 9)
const TERMS = [
  { icon: KeyRound, title: 'Le site vous appartient', text: 'Après paiement, tout est à vous : le site, ses textes, ses images et votre nom de domaine. Vous restez libre de changer de prestataire.' },
  { icon: Server, title: 'Hébergé à votre nom', text: 'L’hébergement et le nom de domaine sont ouverts à votre nom. Nous nous occupons de la mise en place, vous réglez directement les éventuels frais, sans intermédiaire.' },
  { icon: Wrench, title: 'Maintenance à la demande', text: 'Les corrections sont offertes pendant 15 jours après la mise en ligne. Ensuite, chaque modification fait l’objet d’un devis, seulement quand vous en avez besoin.' },
]

function Terms() {
  return (
    <section id="conditions" className="mx-auto max-w-[1180px] scroll-mt-24 px-6 pb-20 md:pb-32" aria-labelledby="conditions-titre">
      <div className="rule grid gap-10 border-t pt-12 md:grid-cols-12 md:pt-16">
        <div className="md:col-span-4">
          <p className="fade-up eyebrow">Vos garanties</p>
          <h2 id="conditions-titre" className="fade-up fade-up-1 title-lg mt-5">Propriété, hébergement <em>et maintenance</em></h2>
          <p className="fade-up fade-up-2 mt-5 text-[14px] text-slate-body">Détails dans nos <a href="/cgv" className="underline decoration-white/30 underline-offset-2 hover:text-white">conditions générales de vente</a>.</p>
        </div>
        <ul className="md:col-span-7 md:col-start-6">
          {TERMS.map((t, i) => (
            <li key={t.title} className={`fade-up fade-up-${i + 1} rule grid gap-3 border-b py-7 first:pt-0 sm:grid-cols-[230px_1fr] sm:gap-8`}>
              <h3 className="flex items-center gap-3 text-[16px] font-semibold text-white"><t.icon size={18} className="flex-none text-blue-soft" />{t.title}</h3>
              <p className="text-[14.5px] leading-relaxed text-slate-body">{t.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="rule border-b">
      <h3>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="group flex w-full items-center justify-between gap-6 py-6 text-left"
        >
          <span className="text-[16px] font-medium text-white transition-colors duration-200 group-hover:text-blue-soft md:text-[17px]">{q}</span>
          <span className={`flex h-9 w-9 flex-none items-center justify-center rounded-full border border-white/15 text-white transition-transform duration-300 ${open ? 'rotate-45' : ''}`}>
            <Plus size={16} />
          </span>
        </button>
      </h3>
      {/* La réponse reste dans la page (lisible par Google et les IA), seulement masquée à l'écran */}
      <p hidden={!open} className="max-w-[62ch] pb-7 text-[15px] leading-relaxed text-slate-body">{a}</p>
    </div>
  )
}

function Faq() {
  return (
    <section id="faq" className="rule scroll-mt-24 border-t py-20 md:py-32">
      <div className="mx-auto grid max-w-[1180px] gap-10 px-6 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-32">
            <p className="fade-up eyebrow">Questions fréquentes</p>
            <h2 className="fade-up fade-up-1 title-xl mt-5">Tout ce qu’il faut <em>savoir</em></h2>
          </div>
        </div>
        <div className="fade-up fade-up-2 rule border-t md:col-span-7 md:col-start-6">
          {FAQ.map((f) => <FaqItem key={f.q} q={f.q} a={f.a} />)}
        </div>
      </div>
    </section>
  )
}

function Video() {
  return (
    <section className="mx-auto max-w-[1180px] px-6 pb-8">
      <div className="grid gap-10 md:grid-cols-12 md:items-center">
        <div className="md:col-span-4">
          <p className="fade-up eyebrow">Présentation</p>
          <h2 className="fade-up fade-up-1 title-lg mt-5">{IDENTITY.brand} <em>en 45 secondes</em></h2>
          <p className="fade-up fade-up-2 mt-5 text-[15px] leading-relaxed text-slate-body">La méthode, les délais et ce que vous recevez, en une courte vidéo.</p>
        </div>
        <PresentationVideo className="fade-up fade-up-2 md:col-span-8 md:max-w-none" src="/presentation.mp4" poster="/presentation-poster.jpg" duration="0:45" label="Voir la présentation" />
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-[1180px] scroll-mt-24 px-6 py-24 md:py-40">
      <p className="fade-up eyebrow">Contact</p>
      <h2 className="fade-up fade-up-1 display mt-6 max-w-[15ch] text-[3rem] md:text-[5.6rem]">
        Prêt à avoir un site <em>qui vous ressemble</em> ?
      </h2>
      <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-12 md:items-center">
        <p className="fade-up fade-up-2 text-[16px] leading-relaxed text-slate-body md:col-span-6">
          Décrivez votre projet en quelques minutes. Nous vous recontactons pour un premier échange de 30 minutes, offert et sans engagement.
        </p>
        <div className="fade-up fade-up-3 flex flex-col gap-3 sm:flex-row md:col-span-5 md:col-start-8 md:justify-end">
          <a href={FORM_WEB} {...EXTERNAL} className="btn-primary">Démarrer mon projet <ArrowUpRight size={17} /></a>
          <a href={`mailto:${IDENTITY.email}`} className="btn-ghost">Écrire un e-mail</a>
        </div>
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
      <Video />
      <Faq />
      <Contact />
    </Shell>
  )
}
