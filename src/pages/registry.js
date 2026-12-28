import { META } from '../meta.js'
import Home from './Home.jsx'
import Automatisations from './Automatisations.jsx'
import APropos from './APropos.jsx'
import Questionnaire from './Questionnaire.jsx'
import NotFound from './NotFound.jsx'
import { MentionsLegales, Confidentialite, CGV } from './Legal.jsx'

const COMPONENTS = {
  home: Home, automatisations: Automatisations, apropos: APropos, questionnaire: Questionnaire,
  mentions: MentionsLegales, confidentialite: Confidentialite, cgv: CGV, notfound: NotFound,
}

export const PAGES = Object.fromEntries(Object.entries(META).map(([key, m]) => [key, { ...m, Component: COMPONENTS[key] }]))
