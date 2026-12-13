// Orca over the main journeys (spec #33 stories 22, 26, 29, 30; phase 5). Run with the FM
// workspace's runner against a local production build:
//   node ~/workspace/frontend-mentor/scripts/screen-reader.mjs http://localhost:3402/ \
//     scripts/screen-reader-flows/journeys.mjs
// Checks: the skip link, the theme toggle naming its action, the case-study link, the new page's
// title and h1 after a client-side navigation, focus back on the link after browser Back, the
// breadcrumb's current page, and the way back.
export default [
  { name: 'home', goto: './' },
  { name: 'skip link', keys: 'Tab', says: ['Skip to content', 'link'] },
  // skip link, logo, four nav links: the toggle is the seventh stop
  {
    name: 'theme toggle',
    keys: 'Tab Tab Tab Tab Tab Tab',
    says: ['Switch to', 'theme', 'button'],
  },
  // hero (3), map nodes (6), the band's case-study link
  {
    name: 'case-study link',
    keys: 'Tab Tab Tab Tab Tab Tab Tab Tab Tab Tab',
    says: ['Read the case study', 'link'],
  },
  {
    name: 'open the case study',
    keys: 'Enter',
    says: ['Cutting optimization on the factory floor'],
  },
  { name: 'next stop after the heading', keys: 'Tab', says: ['Back to work', 'link'] },
  // Back returns focus to the link the visitor left by (#43), so Tab carries on from there
  { name: 'browser back', back: true, says: ['Read the case study', 'link', 'Avi Koenig'] },
  // from the featured card's link to the next one, the More work card's: not back to the top
  { name: 'next stop after back', keys: 'Tab', says: ['Read the case study', 'link'] },
  { name: 'case study again', goto: './case-studies/cutting-optimization' },
  // skip, logo, nav (4), toggle, then the breadcrumb
  {
    name: 'breadcrumb',
    keys: 'Tab Tab Tab Tab Tab Tab Tab Tab',
    says: ['Breadcrumb', 'Home', 'link'],
  },
  { name: 'breadcrumb: Work', keys: 'Tab', says: ['Work', 'link'] },
  { name: 'back to work', keys: 'Tab Enter' },
  // each link's name starts with its channel, so WhatsApp and Phone (same number) differ
  { name: 'contact links', goto: './#contact' },
  { name: 'contact: email', keys: 'Tab', says: ['Email', 'link'] },
  { name: 'contact: LinkedIn', keys: 'Tab', says: ['LinkedIn', 'link'] },
  { name: 'contact: GitHub', keys: 'Tab', says: ['GitHub', 'link'] },
  { name: 'contact: WhatsApp', keys: 'Tab', says: ['WhatsApp', 'link'] },
  { name: 'contact: phone', keys: 'Tab', says: ['Phone', 'link'] },
  { name: '404', goto: './no-such-page', says: [] },
  { name: '404: first stop', keys: 'Tab', says: ['Skip to content'] },
]
