import { ArrowRight } from 'lucide-react'
import { Shell } from '../components/ui.jsx'

export default function NotFound() {
  return (
    <Shell current="/404">
      <section className="mx-auto flex min-h-[60vh] max-w-[720px] flex-col items-center justify-center px-6 py-20 text-center">
        <p className="font-display text-7xl font-bold text-blue-soft md:text-8xl">404</p>
        <h1 className="mt-5 text-3xl font-bold tracking-tight text-white md:text-5xl">Cette page n’existe pas</h1>
        <p className="mt-5 max-w-md text-[16px] leading-relaxed text-slate-body">Le lien est peut-être ancien ou l’adresse contient une erreur. Tout le reste du site est bien là.</p>
        <div className="mt-9 flex w-full flex-col justify-center gap-3.5 sm:w-auto sm:flex-row">
          <a href="/" className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-glow px-7 py-3.5 font-semibold text-white transition-colors hover:bg-blue-deep">Retour à l’accueil <ArrowRight size={17} /></a>
          <a href="/#tarifs" className="inline-flex items-center justify-center rounded-xl border-2 border-white/15 px-7 py-3.5 font-semibold text-white transition-colors hover:border-white/30">Voir les tarifs</a>
        </div>
      </section>
    </Shell>
  )
}
