import {
  ArrowRight, Briefcase, CalendarCheck, ClipboardList, FileText, GraduationCap, Hammer, Hourglass, House,
  KeyRound, Plus, ShieldCheck, Sparkles, Store, User, Users, Workflow,
} from 'lucide-react'
import { useState } from 'react'
import { Shell, SectionHead, card } from '../components/ui.jsx'
import PresentationVideo from '../components/PresentationVideo.jsx'
import AutomationDemo from '../components/AutomationDemo.jsx'
import { AuditSoloPrice, AuditDeduction } from '../components/AuditPrice.jsx'
import { IDENTITY, FORM_AUTO, EXTERNAL } from '../content.js'
import { SECTORS, CASE_STUDY, OPPORTUNITIES, AUTO_FAQ, DELIVERY_FAQ } from '../content-auto.js'

const ICONS = {
  workflow: Workflow, hourglass: Hourglass, sparkles: Sparkles, hammer: Hammer, briefcase: Briefcase,
  home: House, store: Store, graduation: GraduationCap, calendar: CalendarCheck,
}

const CTA = { label: 'Réserver mon rendez-vous', short: 'Réserver', href: FORM_AUTO }

function PrimaryCta({ className = '' }) {
  return (
    <a href={FORM_AUTO} {...EXTERNAL} className={`btn-primary ${className}`}>
      Réserver mon rendez-vous <ArrowRight size={17} />
    </a>
  )
}

function Hero() {
  return (
    <section className="pb-14 pt-10 md:pb-24 md:pt-24">
      <div className="mx-auto grid max-w-[1180px] gap-12 px-6 md:grid-cols-12 md:items-center md:gap-10">
        <div className="md:col-span-7">
          <p className="fade-up eyebrow">Automatisation IA · Premier échange offert</p>
          <h1 className="fade-up fade-up-1 display mt-6 text-[3rem] sm:text-[3.6rem] md:text-[5.2rem]">
            Supprimez vos tâches répétitives, <em>gagnez du temps.</em>
          </h1>
          <p className="fade-up fade-up-2 mt-6 max-w-[36rem] text-[17px] leading-relaxed text-slate-body md:text-lg">
            Des automatisations qui s’adaptent à votre façon de travailler : moins de doubles saisies, des relances programmées, des outils reliés entre eux.
          </p>
          <div className="fade-up fade-up-3 mt-8 flex flex-col items-start gap-3">
            <PrimaryCta />
            <p className="max-w-md text-[13.5px] leading-relaxed text-slate-body">
              Rendez-vous de 30 minutes en visio, offert et sans engagement. Questionnaire de 3 minutes.
            </p>
          </div>
        </div>
        <PresentationVideo className="fade-up fade-up-4 md:col-span-5 md:max-w-none" src="/presentation-automatisations.mp4" poster="/presentation-automatisations-poster.jpg" duration="0:24" label="Voir la présentation" />
      </div>
    </section>
  )
}

function DayChange() {
  return (
    <section className="rule border-y bg-navy-900/40 py-20 md:py-32" aria-labelledby="journee">
      <div className="mx-auto max-w-[1180px] px-6">
        <SectionHead
          eyebrow="Démonstration"
          title={<>Une demande traitée, <em>sans ressaisie</em></>}
          intro="Un e-mail arrive : les informations sont relevées, la demande rejoint votre tableau et une relance vous attend. Vous gardez la main à chaque étape."
          id="journee"
        />
        <AutomationDemo />
      </div>
    </section>
  )
}

function Sectors() {
  const [all, setAll] = useState(false)
  const list = all ? SECTORS : SECTORS.slice(0, 3)
  return (
    <section className="mx-auto max-w-[1180px] px-6 py-20 md:py-32" aria-labelledby="metiers">
      <SectionHead
        eyebrow="Par métier"
        title={<>À quoi cela ressemble <em>dans votre métier</em> ?</>}
        intro="Des exemples de possibilités, à adapter à chaque entreprise."
        id="metiers"
      />
      <div className="mt-14 grid gap-x-10 gap-y-12 md:mt-20 md:grid-cols-2 lg:grid-cols-3">
        {list.map((s, i) => {
          const Icon = ICONS[s.icon]
          return (
            <article key={s.name} className={`fade-up fade-up-${(i % 3) + 1} rule flex flex-col border-t pt-7`}>
              <div className="flex items-center gap-3">
                <Icon size={20} className="flex-none text-blue-soft" />
                <h3 className="title-lg !text-[1.75rem]">{s.name}</h3>
              </div>
              <p className="mt-6 text-[12px] font-semibold uppercase tracking-[0.14em] text-slate-body">Votre situation</p>
              <p className="mt-2 text-[14.5px] leading-relaxed text-slate-body">{s.situation}</p>
              <p className="mt-6 text-[12px] font-semibold uppercase tracking-[0.14em] text-blue-soft">Ce qu’on peut simplifier</p>
              <p className="mt-2 text-[14.5px] leading-relaxed text-white/90">{s.simplify}</p>
            </article>
          )
        })}
      </div>
      {!all && (
        <button type="button" onClick={() => setAll(true)} className="btn-ghost mt-12">
          Voir les autres métiers
        </button>
      )}
    </section>
  )
}

function CaseStudy() {
  return (
    <section className="mx-auto max-w-[1180px] px-6 pb-20 md:pb-32" aria-labelledby="cas">
      <div className="rule border-t pt-12 md:pt-16">
        <p className="fade-up eyebrow">Cas concret</p>
        <h2 id="cas" className="fade-up fade-up-1 title-lg mt-5 max-w-[24ch]">{CASE_STUDY.persona}</h2>
        <div className="mt-10 grid md:mt-14 md:grid-cols-3">
          {CASE_STUDY.blocks.map((b, i) => (
            <div key={b.title} className={`fade-up fade-up-${i + 1} rule border-t py-8 md:border-t-0 md:py-2 ${i ? 'md:border-l md:pl-8' : ''} md:pr-6`}>
              <p className="font-serif text-5xl text-white/90">0{i + 1}</p>
              <h3 className="mt-5 text-[17px] font-semibold text-white">{b.title}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-slate-body">{b.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Audit() {
  return (
    <section id="audit" className="rule scroll-mt-24 border-t py-20 md:py-32" aria-labelledby="audit-titre">
      <div className="mx-auto max-w-[1180px] px-6">
        <SectionHead
          eyebrow="L’audit"
          title={<>Un audit adapté <em>à votre organisation</em></>}
          intro="Besoin précis ? Nous vous proposons directement un devis. Vous cherchez par où commencer ? L’audit repère les actions les plus utiles."
          id="audit-titre"
        />
        <div className="rule mt-14 grid border-t md:mt-20 md:grid-cols-2">
          {[
            { icon: User, title: 'Vous travaillez seul', text: 'Nous convenons des tâches et des outils à examiner. L’audit comprend un entretien individuel d’environ 1 h 30. Nous reprenons ensemble les étapes de votre travail pour repérer les blocages, les doubles saisies et les tâches répétitives.' },
            { icon: Users, title: 'Vous travaillez en petite équipe ou en TPE', text: 'Nous définissons un forfait sur devis selon les services concernés et le nombre de personnes à rencontrer dans chacun d’eux. Le devis précise le périmètre, les entretiens, les livrables et le délai.' },
          ].map((b, i) => (
            <div key={b.title} className={`fade-up fade-up-${i + 1} rule py-10 ${i ? 'border-t md:border-l md:border-t-0 md:pl-10' : 'md:pr-10'}`}>
              <h3 className="flex items-center gap-3 text-[18px] font-semibold text-white"><b.icon size={19} className="flex-none text-blue-soft" />{b.title}</h3>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-body">{b.text}</p>
            </div>
          ))}
        </div>
        <p className="fade-up rule border-t pt-6 text-[14px] leading-relaxed text-slate-body">
          Avec votre accord préalable, l’entretien d’audit peut être enregistré pour préparer le rapport. Vous pouvez aussi choisir un entretien avec prise de notes.
        </p>

        <div className="mt-20 grid gap-10 md:mt-28 md:grid-cols-12">
          <div className="md:col-span-4">
            <h3 className="fade-up title-lg">Un rapport et un débriefing <em>pour décider</em></h3>
            <p className="fade-up fade-up-1 mt-5 text-[15px] leading-relaxed text-slate-body">
              Rapport et tableau d’opportunités par e-mail sous 15 jours, puis un débriefing en visio ou en présentiel dans le Pays de Saint-Malo pour décider par quoi commencer.
            </p>
          </div>
          <figure className={`fade-up fade-up-2 ${card} overflow-hidden md:col-span-8`}>
            <figcaption className="flex items-center gap-2.5 border-b border-white/10 px-6 py-4 text-[13px] font-semibold uppercase tracking-wide text-blue-soft">
              <FileText size={16} /> Exemple de tableau d’opportunités
            </figcaption>
            <ul className="divide-y divide-white/10 md:hidden">
              {OPPORTUNITIES.map((o) => (
                <li key={o.item} className="px-5 py-4">
                  <p className="text-[14.5px] font-semibold text-white">{o.item}</p>
                  <p className="mt-1 text-[13.5px] text-slate-body">{o.benefit} · Effort : {o.effort}</p>
                  <span className={`mt-2.5 inline-block rounded-full px-3 py-1 text-[12px] font-semibold ${o.level === 1 ? 'bg-blue-glow text-white' : o.level === 2 ? 'bg-blue-glow/20 text-blue-soft' : 'border border-white/15 text-slate-body'}`}>{o.priority}</span>
                </li>
              ))}
            </ul>
            <div className="hidden md:block">
              <table className="w-full text-left text-[14px]">
                <thead>
                  <tr className="text-[12px] uppercase tracking-wide text-slate-body">
                    <th scope="col" className="px-6 py-3 font-semibold">Opportunité</th>
                    <th scope="col" className="px-6 py-3 font-semibold">Bénéfice attendu</th>
                    <th scope="col" className="px-6 py-3 font-semibold">Effort</th>
                    <th scope="col" className="px-6 py-3 font-semibold">Priorité</th>
                  </tr>
                </thead>
                <tbody>
                  {OPPORTUNITIES.map((o) => (
                    <tr key={o.item} className="border-t border-white/10">
                      <th scope="row" className="px-6 py-4 font-semibold text-white">{o.item}</th>
                      <td className="px-6 py-4 text-slate-body">{o.benefit}</td>
                      <td className="px-6 py-4 text-slate-body">{o.effort}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-block whitespace-nowrap rounded-full px-3 py-1 text-[12px] font-semibold ${o.level === 1 ? 'bg-blue-glow text-white' : o.level === 2 ? 'bg-blue-glow/20 text-blue-soft' : 'border border-white/15 text-slate-body'}`}>
                          {o.priority}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </figure>
        </div>
      </div>
    </section>
  )
}

function Pricing() {
  const rows = [
    { name: 'Audit solo', content: <AuditSoloPrice /> },
    { name: 'Audit petite équipe ou TPE', content: 'Forfait sur devis selon le nombre de personnes par service et le périmètre retenu. Règlement à la commande, avant réalisation.' },
    { name: 'Assistant IA ciblé, automatisation simple ou projet complet', content: 'Sur devis. Paiement en une fois, sans acompte, après validation écrite de la démonstration finale et avant installation définitive.' },
    { name: 'Suivi facultatif', content: <><strong className="text-white">50 € par mois</strong>, jusqu’à 30 minutes de petits ajustements ou de mises à jour des solutions installées. Arrêt possible à la fin du mois. Les nouvelles fonctionnalités font l’objet d’un devis.</> },
  ]
  return (
    <section id="tarifs" className="rule mx-auto max-w-[1180px] scroll-mt-24 px-6 py-20 md:py-32" aria-labelledby="tarifs-auto">
      <SectionHead
        eyebrow="Tarifs"
        title={<>Des tarifs clairs, <em>sans acompte</em></>}
        intro="Les montants affichés sont les montants à payer. Vous ne réglez une mise en place qu’après avoir validé la démonstration finale."
        id="tarifs-auto"
      />
      <dl className="fade-up fade-up-2 rule mt-14 border-t md:mt-20">
        {rows.map((r) => (
          <div key={r.name} className="rule grid gap-2 border-b py-7 md:grid-cols-12 md:gap-10">
            <dt className="title-lg !text-[1.6rem] md:col-span-5">{r.name}</dt>
            <dd className="text-[15px] leading-relaxed text-slate-body md:col-span-7">{r.content}</dd>
          </div>
        ))}
      </dl>
      <p className="fade-up mt-6 max-w-[68ch] text-[14px] leading-relaxed text-slate-body"><AuditDeduction /></p>
      <p className="fade-up mt-3 text-[13px] text-slate-body">{IDENTITY.vat}</p>

      <div className="fade-up mt-16 grid gap-6 border-l-2 border-blue-glow pl-6 md:grid-cols-12 md:gap-10 md:pl-10">
        <h3 className="flex items-start gap-3 text-[18px] font-semibold text-white md:col-span-4"><ShieldCheck size={20} className="mt-0.5 flex-none text-blue-soft" />Vos comptes restent sous votre contrôle</h3>
        <div className="md:col-span-8">
          <p className="text-[15px] leading-relaxed text-slate-body">
            Les comptes d’hébergement, d’automatisation et d’intelligence artificielle nécessaires à la prestation sont ouverts à votre nom ou à celui de votre entreprise. Vous gardez les accès administrateur et payez directement vos éventuels abonnements aux outils. Si vous souhaitez une intervention d’Agence Novara, vous pouvez nous accorder un accès délégué et le retirer ensuite.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 text-[13px] font-medium text-blue-soft"><KeyRound size={15} /> Accès administrateur toujours à votre nom</p>
        </div>
      </div>
    </section>
  )
}

function Questionnaire() {
  return (
    <section id="questionnaire" className="rule scroll-mt-24 border-t py-24 md:py-36" aria-labelledby="questionnaire-titre">
      <div className="mx-auto max-w-[1180px] px-6">
        <p className="fade-up eyebrow">Premier rendez-vous</p>
        <h2 id="questionnaire-titre" className="fade-up fade-up-1 display mt-6 max-w-[16ch] text-[2.8rem] md:text-[5rem]">
          Qu’aimeriez-vous <em>simplifier</em> dans votre quotidien ?
        </h2>
        <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="fade-up fade-up-2 text-[16px] leading-relaxed text-slate-body">
              Prenez quelques minutes pour nous décrire votre activité et ce qui vous prend du temps. Vos réponses nous aideront à préparer notre premier échange.
            </p>
            <ul className="fade-up fade-up-3 rule mt-8 border-t text-[15px] text-white/90">
              {['Votre activité et votre organisation', 'Une tâche qui revient souvent et ce qui vous prend du temps', 'Les outils que vous utilisez aujourd’hui'].map((t, i) => (
                <li key={t} className="rule flex items-baseline gap-4 border-b py-4"><span className="font-serif text-xl italic text-blue-soft">0{i + 1}</span>{t}</li>
              ))}
            </ul>
          </div>
          <div className="fade-up fade-up-3 flex flex-col items-start gap-4 md:col-span-5 md:col-start-8 md:self-end">
            <PrimaryCta />
            <p className="text-[12.5px] leading-relaxed text-slate-body">
              Le questionnaire s’ouvre dans un nouvel onglet. Vos réponses servent à préparer notre premier échange ; la commande se fait uniquement par acceptation d’un devis.{' '}
              <a href="/confidentialite" className="text-blue-soft underline underline-offset-2 hover:text-white">Politique de confidentialité</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="rule border-b">
      <h3>
        <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="group flex w-full items-center justify-between gap-6 py-6 text-left">
          <span className="text-[16px] font-medium text-white transition-colors duration-200 group-hover:text-blue-soft md:text-[17px]">{q}</span>
          <span className={`flex h-9 w-9 flex-none items-center justify-center rounded-full border border-white/15 text-white transition-transform duration-300 ${open ? 'rotate-45' : ''}`}>
            <Plus size={16} />
          </span>
        </button>
      </h3>
      <p hidden={!open} className="max-w-[62ch] pb-7 text-[15px] leading-relaxed text-slate-body">{a}</p>
    </div>
  )
}

function Faq() {
  return (
    <section id="faq" className="rule scroll-mt-24 border-t py-20 md:py-32" aria-labelledby="faq-auto">
      <div className="mx-auto grid max-w-[1180px] gap-10 px-6 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-32">
            <p className="fade-up eyebrow">Questions fréquentes</p>
            <h2 id="faq-auto" className="fade-up fade-up-1 title-xl mt-5">Vos questions sur <em>les automatisations</em></h2>
          </div>
        </div>
        <div className="fade-up fade-up-2 rule border-t md:col-span-7 md:col-start-6">
          {[...AUTO_FAQ, ...DELIVERY_FAQ].map((f) => <FaqItem key={f.q} q={f.q} a={f.a} />)}
        </div>
      </div>
    </section>
  )
}

export default function Automatisations() {
  return (
    <Shell current="/automatisations" cta={CTA}>
      <Hero />
      <DayChange />
      <Sectors />
      <CaseStudy />
      <Audit />
      <Pricing />
      <Questionnaire />
      <Faq />
    </Shell>
  )
}
