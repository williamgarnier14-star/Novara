import { SectionHead } from './ui.jsx'
import { REVIEWS } from '../content.js'

// Avis clients : la section reste invisible tant que REVIEWS (src/content.js) est vide.
export default function Reviews() {
  if (!REVIEWS.length) return null
  return (
    <section id="avis" className="mx-auto max-w-[1080px] scroll-mt-24 px-6 py-16 md:py-24">
      <SectionHead title="Avis clients" />
      <ul className="mt-12 flex flex-wrap justify-center gap-6">
        {REVIEWS.map((r) => (
          <li key={r.name} className="fade-up w-full rounded-2xl glow-card p-7 md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
            <figure className="flex h-full flex-col">
              <blockquote className="flex-1 text-[15.5px] leading-relaxed text-white/90">« {r.text} »</blockquote>
              <figcaption className="mt-5 text-[14px] text-slate-body">
                <span className="block font-semibold text-white">{r.name}</span>
                {[r.activity, r.city].filter(Boolean).join(', ')}
                {r.url && <a href={r.url} target="_blank" rel="noopener noreferrer" className="mt-1 block underline underline-offset-2 hover:text-white">Voir l’avis</a>}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}
