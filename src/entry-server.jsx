import { renderToString } from 'react-dom/server'
import { PAGES } from './pages/registry.js'

export { PAGES }
export { htmlFile } from './meta.js'
export { SITE_URL, FORM_WEB, FORM_AUTO, IDENTITY, PLANS, FAQ, KEY_FACTS, auditPrice } from './content.js'
export { AUTO_FAQ, DELIVERY_FAQ, SECTORS } from './content-auto.js'

export function render(key) {
  const { Component } = PAGES[key]
  return renderToString(<Component />)
}
