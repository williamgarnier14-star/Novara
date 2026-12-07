import { ArrowRight, MapPin, HeartHandshake, Lightbulb } from 'lucide-react'
import { Shell } from '../components/ui.jsx'
import { IDENTITY, FORM_WEB, FORM_AUTO, EXTERNAL } from '../content.js'

const VALUES = [
  { icon: HeartHandshake, title: 'Partir de votre réalité', text: 'Chaque projet commence par votre façon de travailler, pas par un outil à vous vendre.' },
  { icon: Lightbulb, title: 'Simple et utile', text: 'Un site qui donne envie de vous contacter, une automatisation qui vous fait vraiment gagner du temps.' },
  { icon: MapPin, title: 'Proche de vous', text: 'Basée dans le Pays de Saint-Malo, en visio partout en France et en présentiel sur rendez-vous.' },
]

const STORY = [
  {
    kicker: 'Le terrain',
    title: 'Indépendante, sur le Pays de Saint-Malo',
    text: 'Avant Agence Novara, il y a le quotidien d’une entrepreneure indépendante : se faire connaître, répondre vite aux demandes, suivre chaque client sans rien oublier. Les mêmes défis que ceux de nos clients.',
  },
  {
    kicker: 'La création',
    title: 'Des sites qui amènent des clients',
    text: 'Agence Novara est née d’une conviction : un indépendant mérite un site aussi soigné que celui d’une grande marque, livré vite et à un prix clair. D’où des sites sur mesure, livrés en 1 à 3 jours, à partir de 490 €.',
  },
  {
    kicker: 'Aujourd’hui',
    title: 'Des sites et des automatisations',
    text: 'Aux sites web s’ajoute l’automatisation IA : supprimer les tâches répétitives à partir de vos habitudes de travail. Agence Novara est basée à Miniac-Morvan, travaille en visio partout en France et vous reçoit sur rendez-vous dans le Pays de Saint-Malo.',
  },
]

export default function APropos() {
  return (
    <Shell current="/a-propos">
      <section className="pb-16 pt-10 md:pb-28 md:pt-24">
        <div className="mx-auto grid max-w-[1180px] items-center gap-12 px-6 md:grid-cols-12 md:gap-10">
          {/* Remplacer le monogramme par une photo d'Émilie : src/assets/emilie.jpg */}
          <div className="fade-up relative mx-auto aspect-[4/5] w-full max-w-[340px] overflow-hidden rounded-[28px] ring-1 ring-white/10 md:col-span-5 md:max-w-none" style={{ background: 'radial-gradient(120% 80% at 30% 10%, #1B2A52 0%, #0B111F 60%, #060912 100%)' }} aria-hidden="true">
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
            <p className="fade-up eyebrow">À propos</p>
            <h1 className="fade-up fade-up-1 display mt-6 text-[2.9rem] md:text-[4.4rem]">{IDENTITY.owner}, <em>fondatrice d’{IDENTITY.brand}</em></h1>
            <div className="fade-up fade-up-2 mt-8 flex flex-col gap-4 text-[16px] leading-relaxed text-slate-body">
              <p>
                Entrepreneure indépendante sur le Pays de Saint-Malo, je connais de l’intérieur le quotidien des indépendants : les demandes qui arrivent de partout, les notes prises entre deux rendez-vous, les relances à ne pas oublier.
              </p>
              <p>
                J’ai créé {IDENTITY.brand} pour aider les indépendants et les petites entreprises à gagner en visibilité et en temps : des sites web sur mesure qui transforment les visiteurs en clients, et des automatisations conçues à partir de leurs habitudes de travail.
              </p>
            </div>
            <blockquote className="fade-up fade-up-3 mt-8 border-l-2 border-blue-glow pl-6 font-serif text-2xl leading-snug text-white/90 md:text-[1.9rem]">
              « Écouter, simplifier, puis vous rendre autonome. »
            </blockquote>
            <div className="fade-up fade-up-4 mt-10 flex flex-col gap-3 sm:flex-row">
              <a href={FORM_WEB} {...EXTERNAL} className="btn-primary">Démarrer un projet web <ArrowRight size={16} /></a>
              <a href={FORM_AUTO} {...EXTERNAL} className="btn-ghost">Réserver un rendez-vous automatisation</a>
            </div>
          </div>
        </div>
      </section>
      <section className="rule border-t py-20 md:py-32" aria-labelledby="histoire">
        <div className="mx-auto grid max-w-[1180px] gap-10 px-6 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="fade-up eyebrow">Parcours</p>
            <h2 id="histoire" className="fade-up fade-up-1 title-xl mt-5">L’<em>histoire</em></h2>
          </div>
          <ol className="rule border-t md:col-span-7 md:col-start-6">
            {STORY.map((c, i) => (
              <li key={c.title} className={`fade-up fade-up-${i + 1} rule grid gap-3 border-b py-8 sm:grid-cols-[150px_1fr] sm:gap-8`}>
                <p className="font-serif text-2xl italic text-blue-soft">{c.kicker}</p>
                <div>
                  <h3 className="text-[18px] font-semibold text-white">{c.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate-body">{c.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="mx-auto max-w-[1180px] px-6 pb-20 md:pb-32" aria-label="Nos valeurs">
        <div className="rule grid border-t md:grid-cols-3">
          {VALUES.map((v, i) => (
            <div key={v.title} className={`fade-up fade-up-${i + 1} rule border-b py-8 md:border-b-0 md:py-10 ${i ? 'md:border-l md:pl-8' : ''} md:pr-6`}>
              <v.icon size={20} className="text-blue-soft" />
              <h2 className="title-lg mt-5 !text-[1.75rem]">{v.title}</h2>
              <p className="mt-3 text-[14.5px] leading-relaxed text-slate-body">{v.text}</p>
            </div>
          ))}
        </div>
      </section>
    </Shell>
  )
}
