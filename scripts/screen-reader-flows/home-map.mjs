// Orca over Home's system map (spec #33 story 30). Run with the FM workspace's runner against
// a local production build, 1280px wide so the drawing (not the flow cards) shows:
//   node ~/workspace/frontend-mentor/scripts/screen-reader.mjs http://localhost:3402/ \
//     scripts/screen-reader-flows/home-map.mjs
// Each node must say its name, that it's an image (not a button: it has no action) and its
// caption; the hub says every caption.
const node = (name, caption) => ({
  name,
  keys: 'Tab',
  says: [name, 'image', caption],
  not: ['button'],
})

export default [
  { name: 'home', goto: './' },
  // skip link, logo, four nav links, theme toggle, View work, Contact, Résumé (PDF): ten stops
  { name: 'header and hero', keys: 'Tab Tab Tab Tab Tab Tab Tab Tab Tab Tab' },
  {
    ...node('Priority ERP', 'Orders and stock come in; production results are written back.'),
    says: [
      'Diagram: five systems around the integration layer',
      'Priority ERP',
      'image',
      'Orders and stock come in; production results are written back.',
    ],
  },
  node('Manufacturing database', 'Production status and stock levels.'),
  node('Nesting engine', 'Production data goes out; cutting plans come back.'),
  node('Factory-floor UI', 'Operators scan an order number and get its cutting plan.'),
  node('Management app', 'Production status and stock for the office.'),
  {
    name: 'hub: every flow',
    keys: 'Tab',
    says: [
      'Backend / API services',
      'image',
      'Orders and stock come in',
      'Production status and stock levels.',
      'cutting plans come back',
      'get its cutting plan',
      'stock for the office',
    ],
    not: ['button'],
  },
]
