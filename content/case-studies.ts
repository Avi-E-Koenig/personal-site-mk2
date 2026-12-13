/**
 * Case Studies: the site's proof of work, from the approved prototype
 * (design-research/mockups/direction-h-en). Anonymized: the client is never named.
 *
 * Facts come only from the prototype and the owner's answers (build brief, "Owner decisions").
 * Every metric carries a qualifier saying how the number is known; the type requires it.
 */

/** How a number is known, shown next to it: "measured", "approximate", … */
export type Qualifier = string

export interface Metric {
  value: string
  label: string
  detail: string
  qualifier: Qualifier
}

/** The diagram drawn for a case study (inline SVG, rendered from data). */
export type Visual = 'schematic' | 'cut-sheet' | 'ocr-flow' | 'ai-flow'

/** A one-line result; the emphasized part is drawn in the outcome colour. */
export interface Outcome {
  emphasis?: string
  text: string
}

/** One box in a flow diagram (OCR, AI), read top to bottom. */
export interface FlowStep {
  label: string
  note?: string
}

/** One step of the case-study process strip. */
export interface ProcessStep {
  title: string
  text: string
  by: 'me' | 'third-party'
}

export interface TitledText {
  title: string
  text: string
}

interface CaseStudyBase {
  slug: string
  /** Card tag, e.g. "Manufacturing". */
  sector: string
  title: string
  visual: Visual
  /** True when the visual is a drawing of the idea, not project data. */
  illustrative: boolean
}

/** The featured engagement; the other case studies are parts of it. */
export interface Flagship extends CaseStudyBase {
  kind: 'flagship'
  summary: string
  ownership: string
  client: string
  period: string
  role: string
  users: string
  team: string
  areas: TitledText[]
}

/** A piece of the flagship system, shown as a card; some have their own page. */
export interface Part extends CaseStudyBase {
  kind: 'part'
  partOf: string
  outcome: Outcome
  visualCaption: string
  flow?: FlowStep[]
  /** Present when the part has its own case-study page. */
  page?: CaseStudyPage
}

export interface CaseStudyPage {
  problem: string
  approach: string
  client: string
  partOf: string
  role: string
  team: string
  usedBy: string
  process: ProcessStep[]
  operatorView: { caption: string; note: string }
  myRole: string[]
  teamText: string
  results: Metric[]
}

export type CaseStudy = Flagship | Part

const client = 'A ~50-year-old metal-cladding and CNC manufacturer'
const role = 'Full-Stack Engineer & Technical Lead'
const period = '2025 – September 2026'
const ownership =
  'I owned the technical work end to end. I led a junior developer, oversaw the external Priority ERP developers and the website and IT providers, and worked with management and operations.'

export const flagship: Flagship = {
  kind: 'flagship',
  slug: 'manufacturing-systems',
  sector: 'Manufacturing',
  title: 'Manufacturing systems and Priority ERP',
  visual: 'schematic',
  illustrative: false,
  summary:
    'For a metal-cladding and CNC manufacturer, I built and connected the software production ran on: ERP integrations, factory-floor apps, cutting optimization and supplier-document automation.',
  ownership,
  client,
  period,
  role,
  users: '~50 people daily, across manufacturing, administration and management',
  team: 'Led a junior developer; coordinated Priority ERP developers, website and IT providers',
  areas: [
    {
      title: 'ERP integration',
      text: 'Orders, stock and production status kept in step with Priority ERP.',
    },
    {
      title: 'Factory-floor apps',
      text: 'Tablet screens for operators, a management app for the office.',
    },
    {
      title: 'Cutting optimization',
      text: 'Third-party nesting plans delivered to the floor by order number.',
    },
    {
      title: 'Supplier documents',
      text: 'OCR extraction, validated and submitted to the ERP automatically.',
    },
  ],
}

export const parts: Part[] = [
  {
    kind: 'part',
    slug: 'cutting-optimization',
    sector: 'Manufacturing',
    title: 'Cutting optimization on the factory floor',
    partOf: flagship.slug,
    visual: 'cut-sheet',
    illustrative: true,
    visualCaption: 'operator tablet, one order',
    outcome: {
      emphasis: '12–17% less material waste',
      text: 'measured. Operators scan an order and see a third-party optimized layout, synced with the ERP.',
    },
    page: {
      problem:
        'Most offcuts from a stock sheet get reused; the ones too small to use are waste the factory paid for. The problem was getting an optimized cutting layout for each order to the operator at the machine, and keeping it in step with the ERP.',
      approach:
        'The nesting engine is third-party. I built everything around it: the data integrations, two-way Priority ERP sync, the operator interface, layout rendering and the production workflow.',
      client,
      partOf: `Manufacturing systems and Priority ERP, ${period}`,
      role,
      team: 'Led a junior developer; coordinated Priority ERP developers',
      usedBy: 'Operators, on factory-floor tablets',
      process: [
        {
          title: 'Order data',
          text: "Production data for the order is pulled from the company's systems.",
          by: 'me',
        },
        {
          title: 'Third-party optimization',
          text: 'An external nesting engine calculates the layout.',
          by: 'third-party',
        },
        {
          title: 'Cutting layout',
          text: 'The result is turned into a layout the floor can use.',
          by: 'me',
        },
        {
          title: 'Operator tablet',
          text: 'The operator scans the order number and sees the layout on a visual canvas.',
          by: 'me',
        },
        {
          title: 'ERP sync',
          text: 'Results go back to Priority ERP, and ERP changes flow in.',
          by: 'me',
        },
      ],
      operatorView: {
        caption: 'operator tablet, one order',
        note: 'The real screen shows the layout for the scanned order. This drawing only explains the idea; shapes, sizes and the offcut are invented.',
      },
      myRole: [
        'Architecture',
        'Integrations',
        'ERP synchronization',
        'Operator UI',
        'Delivery',
        'Production support',
      ],
      teamText: ownership,
      results: [
        {
          value: '12–17%',
          label: 'less material waste',
          detail: 'Measured after optimized layouts reached the floor.',
          qualifier: 'measured',
        },
        {
          value: '₪20,000–30,000',
          label: 'saved per month',
          detail: 'Monthly saving in material, from the reduced waste.',
          qualifier: 'estimated by company management',
        },
      ],
    },
  },
  {
    kind: 'part',
    slug: 'supplier-documents',
    sector: 'Manufacturing',
    title: 'Supplier documents, read into the ERP',
    partOf: flagship.slug,
    visual: 'ocr-flow',
    illustrative: false,
    visualCaption: 'dozens to hundreds of line items',
    outcome: {
      emphasis: 'Seconds per document',
      text: 'previously up to half a day of manual entry and cross-checking.',
    },
    flow: [
      { label: 'Supplier document' },
      { label: 'OCR extraction' },
      { label: 'Validation', note: 'application + Priority' },
      { label: 'Priority ERP record', note: 'submitted automatically' },
      { label: 'Manager review', note: 'afterwards, flags issues' },
    ],
  },
  {
    kind: 'part',
    slug: 'management-reports',
    sector: 'Applied AI',
    title: 'Dynamic reports for management, from a Claude assistant',
    partOf: flagship.slug,
    visual: 'ai-flow',
    illustrative: false,
    visualCaption: 'question in, report back',
    outcome: {
      text: 'A production-grade Claude assistant. Managers ask a question and get a report built from live data, through a read-only MCP server.',
    },
    flow: [
      { label: 'Management question' },
      { label: 'Claude assistant' },
      { label: 'MCP server', note: 'guardrailed; read-only, queries only' },
      { label: 'SQL database' },
      { label: 'Dynamic report', note: 'back to management' },
    ],
  },
]

/** The home page's "Selected impact" sheet, in display order. */
export const selectedImpact: Metric[] = [
  {
    value: '~50',
    label: 'people used it daily',
    detail:
      'Across manufacturing, administration and management, at a metal-cladding and CNC manufacturer.',
    qualifier: 'approximate',
  },
  {
    value: '12–17%',
    label: 'less material waste from cutting optimization',
    detail: 'Measured after optimized cutting layouts reached the factory floor.',
    qualifier: 'measured',
  },
  {
    value: 'Seconds',
    label: 'per supplier document, previously up to half a day',
    detail:
      'OCR and validation replace manual entry and cross-checking. A manager reviews the ERP record afterwards.',
    qualifier: 'process time, before and after',
  },
]

export const caseStudies: CaseStudy[] = [flagship, ...parts]

/** Looks a case study up by slug; undefined when there is none. */
export function findCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((cs) => cs.slug === slug)
}

/** Parts that have their own case-study page. */
export function partsWithPage(): (Part & { page: CaseStudyPage })[] {
  return parts.filter((part): part is Part & { page: CaseStudyPage } => Boolean(part.page))
}
