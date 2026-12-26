import { FOUNDER_PHOTO, IDENTITY } from '../content.js'

// Affiche la photo si FOUNDER_PHOTO est renseignée (src/content.js), sinon les initiales.
export default function FounderPhoto({ className = '', initialsClass = '', style }) {
  return (
    <div className={`flex items-center justify-center overflow-hidden rounded-full border border-white/10 bg-gradient-to-br from-navy-800 to-navy-900 ${className}`} style={style}>
      {FOUNDER_PHOTO
        ? <img src={FOUNDER_PHOTO} alt={`${IDENTITY.owner}, fondatrice d’${IDENTITY.brand}`} width="640" height="640" className="h-full w-full object-cover" />
        : <span className={`font-display font-semibold text-blue-soft ${initialsClass}`} aria-hidden="true">ÉC</span>}
    </div>
  )
}
