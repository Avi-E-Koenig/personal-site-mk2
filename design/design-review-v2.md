# Design review v2: from three concepts to one direction

Status: **proposal for review**. Nothing here is implemented. Production code is untouched.
Input: the owner's brief (GPT review, 2026-12-13), Round 1 frames A/B/C in Figma, the Figma Agent round, and the current repo at `289c789`.

---

## 0. What the new brief changes (read first)

The brief corrects facts that the current site and every concept so far are built on. These come before design.

| # | Current site / concepts say | Brief says | Consequence |
|---|---|---|---|
| F1 | "Digitized a 50-year-old factory, **single-handed**"; "There was no engineering team; I was the only developer." (`content/case-studies.ts`) | Owned substantial technical work, **and** managed and mentored a junior developer, coordinated Priority ERP developers, oversaw external tech and website providers, worked with an external IT provider and management | The current flagship headline is inaccurate. Concept **G** ("One developer built it") and E/F's framing are retired. |
| F2 | "roughly **50** people" | "approximately **45** employees" | **Owner confirmed: ~50.** |
| F3 | Case Studies are **anonymized**; CONTEXT.md: "Services may name organizations; Case Studies may not" | Names **Anak Group** | **Owner decided: stay anonymized.** |
| F4 | Cutting optimization and OCR were one clause each inside the MES case study | Each is its own story, with results: **12–17% less material waste** (measured, owner-confirmed), **₪20,000–30,000/month** (management estimate); OCR: **up to half a day → seconds**, then managerial review | Two strong, concrete proof points that were buried. They become the visual centrepiece. |
| F5 | AI appears only as "a supportive tool" in Mindset, and as a Service | A **Claude/MCP assistant** integrated with company systems | Owner confirmed: production-grade; connects to the SQL database through a guardrailed MCP server, read-only (queries only); used by management for dynamic reports. |
| F6 | Positioning: "Senior Backend-Oriented Full-Stack Developer" | Also Integration, Implementation, Backend, technical delivery roles, with stakeholder contact; **not** Solutions Architect | New descriptor (section 3). |
| F7 | "50-year-old factory" (site) vs "40-year" (résumé PDF) | Not mentioned | Still open (Q1). The new design does not need the age at all. |

Rule for everything below: **no number appears without a qualifier and a source.** "~50", "measured", "management estimate", "illustrative".

---

## A. Design critique

Scores 1–5 (5 = best), judged on the actual Round 1 frames, desktop and the HTML mobile builds.

| Criterion | A · Same bones | B · Ledger | C · Cut Sheet |
|---|---|---|---|
| Visual distinctiveness | 2 | 4 | 5 |
| Typography | 3 (Plex, competent, anonymous) | 5 (Frank Ruhl Libre serif, best Hebrew of the three) | 3 (Saira is striking but has no Hebrew; Hebrew falls back to Noto) |
| Information hierarchy | 5 | 3 (philosophy line outranks role) | 2 (résumé, services and case studies compete as equal "parts") |
| Accessibility | 4 | 4 | 3 (meaning sits in shape and position; focus order through the sheet is hard) |
| Mobile adaptability | 5 | 4 | 2 (the sheet needed a separate hand-placed mobile layout) |
| Portfolio effectiveness | 3 | 3 | 3 (memorable, but the shapes say "metalwork", not "systems") |
| Implementation complexity (5 = simplest) | 5 | 4 | 2 |

### Where I was wrong before

- **C's sheet was decoration.** The parts were shaped like cut metal, but their arrangement meant nothing. The brief is right that diagrams must carry meaning. The irony: the cut-sheet motif *does* have a true home, in the cutting-optimization case study, where nesting parts on a sheet is literally the work.
- **G's hook was built on an inaccurate fact** (F1). A memorable line that is not true is worse than a forgettable one.
- **"Single system of record" storytelling oversold solo heroics** and undersold the rarer skill: owning the technical work *while* coordinating ERP developers, providers and management. That combination is the differentiator.

### Keep / revise / discard

| From | Keep | Revise | Discard |
|---|---|---|---|
| A | Nav, role line visible at first glance, résumé one click away, plain case-study rows, content order | Hero (generic) | Stat tiles in a row of boxes |
| B | Serif headings, large qualified numbers, dark band for contrast, generous whitespace, best Hebrew typography | Text density: every block gets a scannable lead line; labels column only on wide screens | The philosophy line as hero |
| C | Green enamel palette, hairline technical lines, "parts and connections" language, cut-sheet motif (moved to Case Study B) | Diagrams must show real systems and real data flow | Decorative cut shapes as page layout; Saira |
| E/F/G (round 2) | F's system map idea (becomes the hero diagram) | | G's "one vs fifty" hook (F1), E's profile makeover |

---

## B. Recommended direction: **"Working Drawing"**

*Complex systems, made understandable.* The site reads like a well-made engineering drawing set: a title block, a schematic, detail sheets, annotations. Editorial typography makes it human; the schematics make it specific. Boldness is spent in **one** place per page (the diagram); everything else is quiet.

The suggested hybrid (C identity + B type + A usability) holds up. One adjustment: C contributes its **palette and line language**, not its layout. Layout comes from A.

### Colour

Pale cool neutral, not cream (serif on cream with an orange accent is a cliché the BRIEF bans). Orange is reserved for one meaning: **data in motion / the result**.

| Token | Light | Dark | Use |
|---|---|---|---|
| `paper` | `#eef0ec` | `#121917` | page |
| `surface` | `#f8f9f6` | `#1b2522` | cards, diagram nodes |
| `ink` | `#1a2122` | `#e5ebe8` | text |
| `soft` | `#475254` | `#a9b6b2` | secondary text |
| `rule` | `#b9c1bf` | `#34423e` | decorative hairlines only |
| `line` | `#6f7b78` | `#7f8d89` | diagram edges, node borders (meaningful) |
| `forest` | `#1f5a43` | `#2a6a51` | primary button, active nodes, featured surfaces |
| `forest-ink` | `#1f5a43` | `#8ecbaf` | green as text/link |
| `deep` | `#12261e` | `#0c1512` | contrast band (B) |
| `signal` | `#b23c0a` | `#f0743a` | active data flow, result numbers. Never decoration |

Measured contrast: ink/paper 14.3, soft/paper 7.0, forest/paper 7.0, signal/paper 5.2, on-forest 7.2, deep band text 13.2, signal on deep 5.5; dark: ink 14.8, soft 8.5, forest-ink 9.6, signal 6.2. Diagram `line` 3.8 (light) / 5.2 (dark), above the 3:1 needed for meaningful graphics. All pass AA.

### Typography

Two superfamilies, both with Hebrew, so the two languages are designed together, not translated.

| Role | English | Hebrew | Size desktop / mobile | Notes |
|---|---|---|---|---|
| Hero heading | Frank Ruhl Libre 500 | Frank Ruhl Libre 500 | 64 / 38, lh 1.05 | Serif, the only editorial moment in the hero |
| Section title | Frank Ruhl Libre 500 | same | 40 / 30 | |
| Metric numeral | Frank Ruhl Libre 500, lining | same | 72 / 52 | Always followed by a qualifier line |
| Card / sub-heading | IBM Plex Sans 600 | IBM Plex Sans Hebrew 600 | 20 / 18 | |
| Body | IBM Plex Sans 400 | IBM Plex Sans Hebrew 400 | 17 / 16, lh 1.6, max 68ch | |
| Label / metadata | IBM Plex Sans 500 | IBM Plex Sans Hebrew 500 | 13 / 13 | Sentence case. No uppercase in either language |
| Technical annotation | IBM Plex Mono 400 | IBM Plex Sans Hebrew 400 + `<bdi>` around Latin terms | 12.5 | Diagram labels, stack, "illustrative" stamps |
| Button / nav | IBM Plex Sans 500 | IBM Plex Sans Hebrew 500 | 15 | |

That replaces today's Inter + an unused Heebo with three families total (Frank Ruhl, Plex Sans incl. Hebrew, Plex Mono).

### Grid and spacing

- 12 columns, 1200px max content, 24px gutters; mobile 4 columns, 20px margins.
- 8px base scale: 4, 8, 12, 16, 24, 32, 48, 72, 112. Section rhythm 112 desktop / 72 mobile.
- Rhythm alternates **rich → quiet**: diagram, then plain text; dark band, then paper.
- Logical properties only (`margin-inline-start`), so RTL is structural, not patched.

### Components

- **Title block**: name, descriptor, two actions. Modelled on a drawing's title block: a hairline-framed cell group, not a card.
- **Schematic**: nodes are real systems; edges are labelled data flows. Built from content data (section E).
- **Metric**: numeral + qualifier + source ("reported by management", "illustrative"). The qualifier is not optional in the component's API.
- **Detail sheet** (case-study card): sheet number, title, role, one-line outcome, mini-visual, link.
- **Annotation**: mono leader-line callouts that explain a part of a diagram.
- **Buttons**: primary forest fill, secondary hairline; 44px min; focus ring 2px `signal` offset 2px.

### Interaction patterns

| Pattern | Behaviour | Without hover / JS / motion |
|---|---|---|
| Node focus | Hover or keyboard-focus a node: its edges turn `signal`, a caption names the flow | Captions are a visible list under the diagram |
| Flow trace | Select a node → a dash travels along its edges once (600ms) | Static highlighted edges |
| Detail reveal | "How it works" disclosure on cards (`<details>`) | Native, keyboard-ready |
| Before/after (OCR) | Two-state toggle: manual entry timeline vs automated pipeline | Both states rendered, stacked |
| Metric count | Numbers settle once when first visible | Final value rendered in HTML |
| Page transitions | Keep the existing soft fade (PRs #26, #29) | Off under reduced motion |

No parallax, no scroll-jacking, no particles, no 3D, no loaders.

### Visual motifs

Hairline rules, registration ticks at section corners, sheet numbers ("Sheet 02 / Integrations"), leader-line annotations, and the cut-sheet nesting pattern used **only** in the cutting case study. Every "illustrative" visual carries a small stamp saying so.

---

## C. Revised page structure

**Home is an overview, not an archive.** Six sections, about 4 screens on desktop. Depth lives on case-study pages.

| # | Section | Purpose / what the visitor should take away | Notes |
|---|---|---|---|
| 1 | **Hero: title block + system schematic** | *Who:* Avi Koenig, Backend & Integration Engineer. *What:* connects ERP, factory floor and business apps, and keeps them running. *Why contact:* résumé + "Discuss a role or project" | The schematic previews the featured case study and doubles as navigation into it |
| 2 | **Selected impact** (3 metrics) | Credible, qualified outcomes in 5 seconds | ~50 people use it daily · 12–17% less material waste (measured) · up to half a day → seconds per supplier document |
| 3 | **Featured case study: Manufacturing systems & Priority ERP** | Systems thinking, ownership, *and* leadership (junior dev, ERP devs, providers) | Expanded schematic with annotations; links to deep page |
| 4 | **More work: detail sheets** | Range: cutting optimization (cut-sheet visual), OCR automation (before/after), applied AI assistant (controlled-access flow), plus earlier roles (real-time orders, telecom legacy migration) as compact rows | Three visual cards + two text rows, not six identical cards |
| 5 | **Roles & capabilities** | Answers "would he fit *my* role?" for Integration / Backend / Implementation & delivery | Three columns: what I do in that role + evidence link. Stack as plain text |
| 6 | **How I work** | "I understand the system before I change it." as the section headline, with three principles from Mindset | Quiet section; links to Mindset |
| 7 | **About** (short) | The person: background, perspective | **Content needed from owner** (Q6). Can be 3 sentences |
| 8 | **Contact** | Clear next step | Email, LinkedIn, WhatsApp, phone in `<bdi>`; response-time line |

Services stays a separate page for clients. Nav: Work · Services · Mindset · Résumé · Contact · EN/HE · theme.

### Hero copy candidates (NEW COPY: owner to approve)

"I understand the system before I change it." is a strong **principle** but a weak **hero**: it says how you work, not what problem you solve. Keep it as section 6's headline.

1. **"I connect the systems a business already runs on."** Sub: "ERP integrations, production software and automation, built, shipped and kept running. Most recently for a manufacturer where ~50 people use them every day." *(Recommended: plain, true, covers integration + implementation.)*
2. "ERP, factory floor, and the software in between." Sub as above.
3. "Business-critical software, connected and kept running."

Descriptor line under the name: **Backend & Integration Engineer**, with "ERP integrations · production systems · applied AI" as metadata.

### Case-study copy fix (required whatever the design)

Replace "single-handed" / "I was the only developer" with ownership + leadership language, e.g. *"I owned the technical work end to end: architecture, backend, integrations and delivery. I led a junior developer, coordinated the Priority ERP developers, and worked with external IT and web providers and with management."* (NEW COPY, owner to approve.)

---

## D. Figma revision plan

File: `avi-koenig.dev: new design ideas` (spZIGM1onKgWERytOJXacN).

| Page | Action |
|---|---|
| Design ideas (E/F/G) | Rename to **"Archive: round 2"**. Keep; do not edit. G is retired (F1). |
| Round 1: A, B, C | Rename to **"Archive: round 1"**. Keep. |
| Agent round | Rename to **"Archive: Figma Agent"**. Its variables are G's palette; not reused. |
| **New: "H · Working Drawing (proposal)"** | Desktop Home EN 1440, Desktop Home HE, Mobile Home EN 390, Mobile Home HE, Case study (cutting) desktop + mobile, and a foundations sheet (colour, type, components) |
| **Later: "Approved"** | Only frames you sign off on move here. Built with variables (Light/Dark) and components |

Method: build the proposal as an HTML prototype in `mockups/direction-h/` (verified in a real browser at 1440 and 390, both languages, both themes), then import into Figma as editable layers, repair the Hebrew mixed-direction lines as before, and check against the HTML. Once approved, rebuild the foundations sheet as Figma variables and components.

---

## E. Technical implementation plan

### Current stack (verified in repo)

Next.js 16.5.1 App Router, Tailwind 3 with RGB-triplet CSS variables, next-intl (en/he), next-themes, content in `content/case-studies.ts` and `content/services.ts`, copy in `messages/*.json`. Pages: home, case-studies, services, mindset, resume, contact. Components: Navigation, LanguageSwitcher, ThemeSwitcher, ContactLinks, Footer, PageTransition, FadeInImage, SectionHeadingMarker, PopNavFlag.

No framework change is justified.

### Reuse

- Routing, i18n, theme switching, PageTransition, LanguageSwitcher, ThemeSwitcher, Footer structure.
- Token mechanism (CSS variables → Tailwind): swap values, keep the plumbing.
- `content/case-studies.ts` data model, extended (below).
- Resume page and PDF flow.

### Replace

- Home page composition (`app/[locale]/page.tsx`) and its sections.
- Case-study page layout (`app/[locale]/case-studies/page.tsx`) → index + `[slug]` detail pages.
- Fonts in `app/[locale]/layout.tsx`: Inter + unused Heebo → Frank Ruhl Libre, IBM Plex Sans, IBM Plex Sans Hebrew, IBM Plex Mono via `next/font` (subset, `display: swap`, preload only the hero weights).
- `SectionHeadingMarker` → sheet-number section header.
- Navigation styling (keep behaviour).

### New components

`TitleBlock`, `Schematic` (+ `SchematicNode`, `SchematicEdge`), `Metric`, `DetailSheet`, `CutSheetVisual`, `BeforeAfter`, `Annotation`, `SectionHeader`, `Button`.

### Visualizations

- **Inline SVG rendered by a server component** from data: `{ nodes: [{id, label, kind, x, y}], edges: [{from, to, label}] }` in `content/`, with labels from `messages/*.json`. No chart or diagram library.
- Nodes are `<button>`s with `aria-describedby` → the flow caption; a visible caption list under the diagram makes everything readable without hover.
- RTL: diagrams are **re-laid out**, not mirrored with `scaleX(-1)` (that would flip text). Each diagram has an `rtl` coordinate set, or flows are written so that start sits at `inline-start`.
- Mobile: the schematic becomes a **vertical flow** (same data, different layout), not a shrunk SVG.
- Interactivity in one small client component per diagram (focus/hover state only). CSS transitions; `prefers-reduced-motion` disables them. No animation library.

### Data model changes

- `metrics: [{ value, unit, qualifier, source }]`, where `qualifier` is required.
- `role` + `team` fields, so leadership is structured, not buried in prose.
- `visual: 'schematic' | 'cut-sheet' | 'before-after' | 'ai-flow'`, `illustrative: boolean`.
- Split `factory-mes` into the flagship + cutting optimization + OCR automation; add applied AI.

### Risks

| Risk | Mitigation |
|---|---|
| Inaccurate or unconfirmed claims ship | Phase 0 content sign-off before any UI work; qualifier required by type |
| Client naming vs anonymization rule | Decide Q2 first; it changes copy, metadata and the Services page |
| Diagram accessibility | Real buttons, captions list, keyboard test, axe check |
| Hebrew mixed-direction text (ERP, API, MCP inside Hebrew) | `<bdi>` around Latin terms, tested with real strings |
| Font weight (4 families × 2 scripts) | Subset, limit weights (400/500/600), preload two files |
| CLS from metrics and diagrams | Fixed aspect-ratio SVG containers, server-rendered final values |
| Scope creep | Home overview first; deep pages one at a time |

### Phases

0. **Content truth** (no UI): resolve Q1–Q6, fix the "single-handed" copy, ship the two known Hebrew bugs (unused Heebo, phone number without `bdi`) as a small separate PR.
1. **Foundations**: tokens, fonts, `Button`, `SectionHeader`, `Metric`. Visual change is small and safe.
2. **Home**: hero title block, impact, featured, detail sheets, roles, how I work, contact, with static diagram.
3. **Schematic interactivity** + mobile flow layout.
4. **Case-study detail pages** (flagship, cutting, OCR, AI), each with its visual.
5. **Hebrew pass**: typography, diagram re-layouts, real-device check.
6. **QA**: Lighthouse/Core Web Vitals, axe, keyboard, reduced motion, both themes, metadata/OG per case study.

Each phase is its own branch and PR, live-verified in a browser.

---

## F. Review checkpoint: questions for the owner

| Q | Question | Blocks |
|---|---|---|
| Q1 ✅ ~50 years | Factory age: 40 or 50 years, or drop the age? (proposal drops it) | copy |
| Q2 ✅ anonymized | Name **Anak Group** on the site, or keep Case Studies anonymized ("a metal-cladding and CNC manufacturer")? | copy, CONTEXT.md rule |
| Q3 ✅ ~50 | People using the system: **~45** (brief) or ~50 (site)? Daily users or all employees? | metric |
| Q4 ✅ waste measured; ₪ shown as management estimate | Cutting savings: may the site show ₪20–30k/month (as "management estimate"), or only the 12–17%? Is "12–17%" measured or estimated, and over what period? | metric |
| Q5 ✅ (see F5) | AI assistant: which systems it reads, read-only or write, who uses it, how access is controlled, is it in production? | case study D |
| Q6 ✅ drafted from résumé (below) | About section: 2–3 true sentences about you (background, why this work) | section 7 |
| Q7 open: résumé says Mar 2025–present (~21 months now); suggest "since 2025" | Is "~18 months" still accurate for the factory system? | copy |
| Q8 | Hero line: pick 1, 2, 3 or propose | hero |

### About (merged from Claude + GPT drafts; NEW COPY, owner reviewing)

> ## I like understanding how things work. Especially when they don't.
>
> I'm Avi, a software engineer with 9+ years building, integrating and maintaining systems that businesses depend on. I came to it through support: six years in helpdesk and IT keeping those systems running, before moving into development in 2017 at the same company.
>
> The work has always gone beyond code. I work with business owners, factory operators, managers, developers and external providers to understand how a process really runs, where it breaks, and what would actually help. Most recently that meant modernizing a ~50-year-old manufacturer's operations, connecting its ERP, and automating work that used to take hours.
>
> I like owning a problem from the first conversation to production, whether working independently, across teams, or guiding other developers. Before tech I was an IDF drill instructor, which taught me to explain things clearly. Hebrew and English native, French conversational.
>
> Right now I'm looking for backend, integration and implementation roles that combine hands-on development with problem-solving and working with people.

**Years of experience: 9+** (owner-confirmed; development since 2017). Replace "8+" in `messages/*.json` hero, stats and the résumé.

### The live résumé PDF contradicts the confirmed facts

`https://avi-koenig.dev/resume.pdf` still says: "sole engineer", "as the only developer", "40-year" manufacturer, and email the old personal email (site: owner@avi-koenig.dev). It also names Anak Group, which the site keeps anonymous; acceptable for a CV, but the summary line and the "only developer" bullet should be updated to match the leadership facts before the redesign ships.
