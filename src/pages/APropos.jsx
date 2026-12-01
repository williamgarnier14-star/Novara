import { ArrowRight, MapPin, HeartHandshake, Lightbulb } from 'lucide-react'
import { Shell, card } from '../components/ui.jsx'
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
    text: 'Avant Agence Novara, il y a le quotidien d’une entrepreneure dans l’immobilier : se faire connaître, répondre vite aux demandes, suivre chaque client sans rien oublier. Les mêmes défis que ceux de nos clients.',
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
      <section className="px-6 pb-12 pt-12 md:pt-28">
        <div className="mx-auto grid max-w-[1080px] items-center gap-12 md:grid-cols-[320px_1fr]">
          <div className="fade-up mx-auto flex aspect-square w-60 items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-navy-800 to-navy-900 md:w-full" style={{ boxShadow: '0 14px 68px -14px rgba(2,6,23,0.85)' }}>
            {/* Remplacer par une photo d'Émilie : src/assets/emilie.jpg */}
            <span className="font-display text-6xl font-semibold text-blue-soft" aria-hidden="true">ÉC</span>
          </div>
          <div>
            <p className="fade-up text-[13px] font-semibold uppercase tracking-[0.14em] text-blue-soft">À propos</p>
            <h1 className="fade-up fade-up-1 mt-3 text-4xl font-extrabold tracking-tight text-white md:text-5xl">{IDENTITY.owner}, fondatrice d’{IDENTITY.brand}</h1>
            <div className="fade-up fade-up-2 mt-6 flex flex-col gap-4 text-[16px] leading-relaxed text-slate-body">
              <p>
                Entrepreneure indépendante dans l’immobilier sur le Pays de Saint-Malo, je connais de l’intérieur le quotidien des indépendants : les demandes qui arrivent de partout, les notes prises entre deux rendez-vous, les relances à ne pas oublier.
              </p>
              <p>
                J’ai créé {IDENTITY.brand} pour aider les indépendants et les petites entreprises à gagner en visibilité et en temps : des sites web sur mesure qui transforment les visiteurs en clients, et des automatisations conçues à partir de leurs habitudes de travail.
              </p>
              <p>Mon approche reste la même : écouter, simplifier, puis vous rendre autonome.</p>
            </div>
            <div className="fade-up fade-up-3 mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={FORM_WEB} {...EXTERNAL} className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-glow px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-deep">Démarrer un projet web <ArrowRight size={16} /></a>
              <a href={FORM_AUTO} {...EXTERNAL} className="inline-flex items-center justify-center rounded-xl border-2 border-white/15 px-6 py-3 font-semibold text-white transition-colors hover:border-white/30">Réserver un rendez-vous automatisation</a>
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-[1080px] px-6 pb-16 md:pb-24" aria-labelledby="histoire">
        <h2 id="histoire" className="fade-up text-center text-2xl font-bold tracking-tight text-white md:text-3xl">L’histoire</h2>
        <ol className="relative mx-auto mt-10 max-w-[760px] border-l border-white/10 pl-8">
          {STORY.map((c, i) => (
            <li key={c.title} className={`fade-up fade-up-${i + 1} relative pb-10 last:pb-0`}>
              <span className="absolute -left-[37px] top-1 h-[11px] w-[11px] rounded-full border-2 border-navy-950 bg-blue-glow" aria-hidden="true" />
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-blue-soft">{c.kicker}</p>
              <h3 className="mt-1 text-lg font-semibold text-white">{c.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-body">{c.text}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="mx-auto max-w-[1080px] px-6 pb-16 md:pb-24" aria-label="Nos valeurs">
        <div className="grid gap-6 md:grid-cols-3">
          {VALUES.map((v, i) => (
            <div key={v.title} className={`fade-up fade-up-${i + 1} ${card} p-7`}>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-glow/15 text-blue-soft"><v.icon size={18} /></span>
              <h2 className="mt-4 text-base font-semibold text-white">{v.title}</h2>
              <p className="mt-2 text-[14.5px] leading-relaxed text-slate-body">{v.text}</p>
            </div>
          ))}
        </div>
      </section>
    </Shell>
  )
}
