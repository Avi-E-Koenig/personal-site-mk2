# Current website audit: avi-koenig.dev

Audited 2026-12-12 on the live site, with code read from this worktree. Evidence images are in `screenshots/current/`.

## Verdict

1. Clean, fast-feeling, readable and honest, but visually anonymous: Inter, blue-600, white rounded cards. Cover the name and it could be anyone's template.
2. The best asset is buried. "Digitized a 50-year-old factory, single-handed" appears nowhere on Home; its teaser section is commented out.
3. One component (bordered white card) carries almost everything: 14 stacked on Mindset, 10 on Services. No hierarchy between proof, opinion and housekeeping.
4. Hebrew is structurally mirrored but typographically broken: Heebo is downloaded and never used, and the phone number renders scrambled.
5. Keep the copy, tokens, contrast and restraint. Redesign the composition, the type and how proof is shown.

## Page gallery

| Page | Desktop | Mobile | Dark |
|---|---|---|---|
| Home | [full](screenshots/current/current-desktop-full.png) | [full](screenshots/current/current-mobile-full.png) | [desktop](screenshots/current/home-dark-desktop-full.png), [mobile](screenshots/current/home-dark-mobile-full.png) |
| Services | [full](screenshots/current/services-desktop-full.png) | [full](screenshots/current/services-mobile-full.png) | [desktop](screenshots/current/services-dark-desktop-full.png) |
| Case Studies | [full](screenshots/current/case-studies-desktop-full.png) | [full](screenshots/current/case-studies-mobile-full.png) | [desktop](screenshots/current/case-studies-dark-desktop-full.png) |
| Mindset | [full](screenshots/current/mindset-desktop-full.png) | [full](screenshots/current/mindset-mobile-full.png) | not captured |
| Resume | [PDF rendered](screenshots/current/resume-realchrome-desktop.png) | [layout only](screenshots/current/resume-mobile-full.png) | [layout only](screenshots/current/resume-dark-desktop-full.png) |
| Contact | [full](screenshots/current/contact-desktop-full.png) | [full](screenshots/current/contact-mobile-full.png) | not captured |
| Home (he) | [full](screenshots/current/he-home-desktop-full.png) | [full](screenshots/current/he-home-mobile-full.png) | [mobile](screenshots/current/he-home-dark-mobile-full.png) |

The empty PDF frame in the "layout only" shots is a headless-browser limitation, not a site bug.

## Strengths to preserve

- **Specific copy.** "Priority can report success on a write that actually failed" (`content/services.ts`, helpWith) is expert knowledge no template has. The case study headlines are equally strong.
- **Situation / Approach / Outcome** structure, with small blue labels that scan well ([image](screenshots/current/case-studies-desktop-full.png)).
- **Services "Delivered" notes**: claim, proof, then a link to the Case Study. The best pattern on the site (`app/[locale]/services/page.tsx:124-142`).
- **Text contrast** passes WCAG AA everywhere measured, in both themes (table below).
- **The portrait.** Direct gaze and an orange shirt: the only warm color on the site, and unused as a design cue.
- **Semantic tokens** flip cleanly between themes (`app/globals.css:6-35`), so a reskin is cheap.
- **Restraint.** Short fades, reduced-motion handling (`globals.css:164-172`), nav that stays put during transitions.
- **Full Hebrew route parity** with a mirrored layout, which is a real differentiator in this market.

## Issues

### High

| # | Issue | Evidence | Fix idea |
|---|---|---|---|
| H1 | Home shows no work. A recruiter sees four stats and three bullet lists. | Teasers commented out at `app/[locale]/page.tsx:100-144` (import at line 5); [home](screenshots/current/current-desktop-full.png) | Make the factory Case Study the second thing on Home, at full width. |
| H2 | Generic identity. "Hi! I'm Avi Koenig" spends the largest type on a greeting, while the role is 12px. | `page.tsx:53-54`; [home](screenshots/current/current-desktop-full.png) | Lead with a claim only he can make; demote the greeting. |
| H3 | Card monotony. Cards hold everything, so nothing stands out. Mindset is 5,186px tall for about 560 words. | 14 cards on Mindset, 10 Services, 7 Home; [Mindset](screenshots/current/mindset-desktop-full.png) | Set prose on the page background; reserve a container for proof. |
| H4 | Heebo never renders. Hebrew glyphs fall back to a system font (DejaVu Sans on the test machine), so Hebrew looks different on every device. | `font-hebrew` defined at `tailwind.config.ts:51`, used 0 times; body is always `font-sans` (`app/[locale]/layout.tsx:48`); [he home](screenshots/current/he-home-desktop-full.png) | Add Heebo to the sans stack after Inter, or switch family on `[lang=he]`. |
| H5 | Hebrew phone number is scrambled: it reads "54-691-2072 972+". | `components/ContactLinks.tsx:36`; [he contact](screenshots/current/he-contact-desktop-fold.png) | Wrap phone and email in `<bdi dir="ltr">`. |

### Medium

| # | Issue | Evidence | Fix idea |
|---|---|---|---|
| M1 | Hero has four near-equal buttons. Résumé is primary; the client CTA "Work with me" is third. | `page.tsx:61-74` | One primary and one secondary action; the rest become text links. |
| M2 | Weak stats. "3 database ecosystems" and "100% Remote-ready" are not achievements. Stronger numbers sit deep in Services. | `page.tsx:40-45`; `content/services.ts`, production.delivered | Use 18 months, ~50 people, ~20 modules, 200+ test files. |
| M3 | OS dark preference is ignored for first-time visitors. | `defaultTheme="light"` overrides `enableSystem` (`app/providers.tsx:9-10`); tested with OS dark, page stayed `light`: [image](screenshots/current/home-osdark-desktop-fold.png) | `defaultTheme="system"`, or drop `enableSystem` if light-first is intended. |
| M4 | Footer and contact links are gray in light but bright blue in dark. | `.link` sets a `dark:` color that outranks the utility (`globals.css:52-54`, `ContactLinks.tsx:19-21`); compare [light](screenshots/current/current-desktop-full.png), [dark](screenshots/current/home-dark-desktop-full.png) | Split color out of `.link`. |
| M5 | Mindset's second half overlaps Case Studies and breaks the glossary: five "patterns" with Situation/Approach, though `CONTEXT.md` avoids "Experience Pattern" and defines Mindset as independent of engagements. | `app/[locale]/mindset/page.tsx:149-328` | Cut them, or fold each into a one-line principle. |
| M6 | Services is a 5,885px, ~1,290-word column (8,802px on mobile), and contact details come only at the end. | [Services](screenshots/current/services-desktop-full.png) | Add a CTA near the top and a short index; compress CI/CD and monitoring. |
| M7 | Case Studies are walls of prose with no visuals or pulled figures; "~50 people" hides mid-paragraph. | [Case Studies](screenshots/current/case-studies-desktop-full.png) | Pull out role, duration, scale; add a drawn system diagram. |
| M8 | Contact speaks only to recruiters ("open to remote developer roles"), though Services sends clients too. Links look like plain text, and the footer repeats them directly below. | `messages/en.json:196`; [mobile](screenshots/current/contact-mobile-full.png) | Split by audience; make email or WhatsApp the clear primary action. |
| M9 | Resume contradicts the site: "40-year" manufacturer vs "50-year", and the old personal email vs owner@avi-koenig.dev. | [Resume PDF](screenshots/current/resume-realchrome-desktop.png); `content/case-studies.ts:43-46`; `messages/en.json:200` | Owner to confirm the facts, then align. |
| M10 | Resume page is only an embedded PDF; its text is not in the page. The PDF spills five lines onto page 2. | `app/[locale]/resume/page.tsx` | Build an HTML resume with the PDF as a download. |
| M11 | Mobile menu ignores Escape and outside taps, and has no `aria-controls`. It pushes page content down by about 330px. | Tested; `components/Navigation.tsx:73-107`; [open menu](screenshots/current/state-mobile-menu-open.png) | Overlay panel, close on Escape and outside tap. |

### Low

| # | Issue | Evidence | Fix idea |
|---|---|---|---|
| L1 | Active nav item goes bold, so the whole nav shifts a few pixels between pages. | Last item's x: 885.5 Home, 882.0 Contact; `Navigation.tsx:51-53` | Keep one weight; let the underline mark the active item. |
| L2 | Two focus styles: blue ring on buttons, browser default outline on nav and footer links. Both are visible. | [nav](screenshots/current/state-focus-nav.png), [button](screenshots/current/state-focus-button.png) | One global `:focus-visible` style. |
| L3 | H1 weight varies on mobile: 700 on Home and Case Studies, 600 on Services, Mindset, Contact. | Extra `font-semibold` fights the token (`services/page.tsx:90`, `mindset/page.tsx:38`, `contact/page.tsx:38`) | Remove `font-semibold` from headings. |
| L4 | Bullets come in three styles; Home's dots sit visibly high. | `page.tsx:153` (`mt-1.5`), `services/page.tsx:49` (`mt-2`), `mindset/page.tsx:81` (`list-disc`) | One shared list component. |
| L5 | The `>` marker is on Services, Mindset and Contact, absent on Home and Case Studies. | `components/SectionHeadingMarker.tsx` | Commit to it as a motif or drop it. |
| L6 | In Hebrew contact links the marker's gap is on the wrong side (text touches it, extra space at the edge). | `mr-2` at `ContactLinks.tsx:50`; measured 0px gap | Use `me-2`. |
| L7 | Content width jumps from 1024px (Home, nav) to 768px (all other pages), so the left edge moves from x=232 to x=360. | `globals.css:102-107` | One grid with a shared left edge. |
| L8 | Naming drift: "Résumé" button vs "Resume" nav; "How I Work" headings though `CONTEXT.md` avoids the term; one page title uses an em dash, the rest a hyphen. | `en.json:7,11,39,222`; `case-studies/page.tsx:13` | Pick one of each. |
| L9 | "Sole developer" (Case Study) vs "led development" (Services) for the same work. | `case-studies.ts:44`; `services.ts`, production.delivered | Use the sole-developer wording in both. |

## Interaction

- **Page transition:** works on link clicks (View Transitions fired). Old page fades out over 220ms, then the new one fades in over 380ms ([mid-fade](screenshots/current/state-transition-3.png)). Polite, but 600ms of fade carries no meaning. A shared-element move from teaser to Case Study would.
- **Hover:** only color changes. Primary blue-600 to blue-700; secondary gets a light gray fill; footer links underline; cards do nothing, which is right since they are not links. `.card-hover` exists but only the commented-out block uses it.
- **Theme switch:** works, persists in localStorage, and survives switching to Hebrew. Instant, no animation.
- **Layout:** no horizontal overflow at 390, 800 or 1440px on the pages checked.

## Implementation facts

**Fonts**

| Font | Declared | Actually rendered |
|---|---|---|
| Inter | `layout.tsx:15` | Yes, variable 100-900, 48KB |
| Heebo | `layout.tsx:17-22` | No. Two files (42KB) are preloaded on every page, English included, and never used |
| JetBrains Mono | `tailwind.config.ts:52` | No. Never loaded, and `font-mono` is never used |

**Contrast** (computed from token values; AA needs 4.5 for text, 3.0 for UI)

| Pair | Light | Dark |
|---|---|---|
| Primary text / page | 16.97 | 17.44 |
| Secondary text / card | 10.44 | 9.63 |
| Muted text / page | 6.56 | 6.81 |
| Accent text / page | 4.95 | 7.48 |
| Accent text / chip (lowest text pair) | 4.70 | 6.99 |
| White / primary button | 5.17 | 5.17 |
| `>` marker / card (decorative) | 3.68 | 4.68 |
| Card border / page | 1.22 | 1.40 |
| Card fill / page | 1.04 | 1.11 |

Text is safe. Cards are barely distinguishable from the page, so they add boxes without adding structure.

**Type scale:** H1 44/30px (desktop/mobile), H2 32/24, H3 24/20, H4 20/18, body 16. Top-to-body ratio is only 2.75, so nothing feels large. Stats (30px) sit outside the named scale. Home's H2s use the H3 size.

**Spacing:** `section-tight` and `section-normal` are used. Header gaps differ: 80px on Services and Mindset, 40px on Case Studies and Contact. Card padding has five variants.

**Unused:** `section-loose`, `font-hebrew`, `font-mono`; accent shades 50-300, 800, 900; `featuredCaseStudies` (`case-studies.ts:113`). Used only by the commented-out block: `.card-hover`, `home.selectedWork`, `common.viewAll`.

**Duplication:** the same H2 class string appears 13 times in `mindset/page.tsx`, while Services already has a `SectionHeading` helper. The five pattern blocks are copy-paste. Home repeats one bullet list three times.

## Opportunities

**Composition**
- Open with the factory story as a full-width feature, with scale figures set large.
- Use asymmetry: a narrow label column (role, duration, stack) beside a wide text column for Case Studies.
- Turn the Services module table into a visual of the factory flow: order, CNC, packing, pallet, ERP.
- Set Mindset as a short list of large statements with small supporting text.

**Personality**
- The real subject is old systems kept alive and made better: factory floor, labels, barcodes, ERP records. That is a visual world no other developer portfolio has.
- "Behavior Over Elegance" is an opinion worth setting at display size.
- Take a warm accent from the portrait's orange.
- Treat Hebrew and English as a designed pair, not a translation toggle.
- Human facts buried in the resume and Services: former IDF drill instructor, taught at colleges and Unit 8200, four languages.

**Memorability today:** low. What a visitor might recall is the portrait and, if they click through, the factory headline. The first is small and the second is hidden.

**Components to redesign first:** hero, stat row, Case Study article, Mindset sections, contact block. **Light touch only:** nav, buttons, chips, "Delivered" note.

## Content inventory (for mockups)

Copy lives in `messages/en.json` and `messages/he.json` (by namespace), plus `content/case-studies.ts` and `content/services.ts` (both languages inline). Stat values are hardcoded in `app/[locale]/page.tsx:40-45`.

**Global.** Nav: Home, Services, Case Studies, Mindset, Resume, Contact. Footer: LinkedIn, GitHub, WhatsApp, Email owner@avi-koenig.dev, Phone +972 54-691-2072.

**Home** (`home`, `common`)
- Eyebrow: Senior Backend-Oriented Full-Stack Developer
- H1: Hi! I'm Avi Koenig
- Tagline: "I build and evolve production systems with a focus on correctness, maintainability, and predictable delivery under real-world constraints."
- Credibility: "8+ years across product teams and consulting, focused on internal systems and legacy modernization."
- CTAs: Résumé, Get in touch, Work with me, LinkedIn
- Stats: 8+ Years building production systems; ~50 People on the platform I built; 3 Database ecosystems (Oracle · MSSQL · Mongo); 100% Remote-ready
- Quick Snapshot (4 bullets), What I'm Looking For (3), How I Work (3)

**Case Studies** (`caseStudiesPage`, `content/case-studies.ts`)

| Slug | Headline | Role | Outcome in brief |
|---|---|---|---|
| `factory-mes` (flagship) | Digitized a 50-year-old factory, single-handed | Sole developer, end-to-end owner | ~18 months; adopted by roughly 50 people; single system of record |
| `realtime-orders` | Kept a high-volume order platform fast under real-time load | Backend / Integrations Developer | Lower response times; manual sync work automated (no figures given) |
| `legacy-dotnet-to-node` | Led a national telecom off legacy C#/.NET + PL/SQL onto Node.js | Full-Stack Tech Lead | Better performance, easier onboarding (no figures given) |

Factory stack: Next.js, React, Vue 3, Node/Express, TypeScript, MS SQL Server, Priority ERP, Python/FastAPI, React Native, Docker. Case Studies must stay anonymized, so mockups must not copy employer names from the resume.

**Services** (`services`, `content/services.ts`)
- H1: Custom software, integrations & practical AI for your business
- Lead: "I help businesses replace manual work, connect disconnected systems, and build software their teams can rely on every day."
- What I can help you with: Custom business applications; Integrations and automation; Priority ERP and manufacturing software; AI connected to business data; Existing systems and legacy modernization; Project continuity and handover
- Offerings: Production software connected to your ERP; AI assistant over your business data; Integrations & legacy modernization; Technical training & mentoring
- Modules: CNC planning & schematic; Packing; Pallets & label printing; Production metrics; Ops tooling
- Figures: ~18 months; 3,100+ commits across 13 repositories; about 20 production modules; 10,000+ GitHub contributions since 2019; 200+ automated test files; an 18-year-old system modernized
- How I work: "Understand the process. Define a useful first deliverable. Build it, put it into use, and improve it."
- Also: CI/CD and testing (4 points), Logging and real-time monitoring (5), Ways we can work together (4), Let's talk about what you need

**Mindset** (`mindset`)
- Subtitle: "Safe changes, clear reasoning, and systems that stay maintainable after delivery."
- Principles: Understanding Before Changing; Behavior Over Elegance; Refactoring Safely and Incrementally; Using AI as a Supportive Tool; Working Within Real Constraints; Ownership and Handover; Adapting to Teams and Technologies
- Experience Beyond the CV: Legacy Systems That Can't Be Rewritten; Database-Heavy Operational Systems; Low-Context Environments; Stabilization and Debugging; Mentorship and Raising Standards
- Closing: "My focus is consistent: reduce risk, improve clarity, respect constraints, and leave systems and teams stronger than I found them."
- Strong pull lines: "Most systems aren't greenfield." "Reliability is a feature, especially in operational systems."

**Resume** (`resume`): title, Open in new tab, Download PDF, embedded `/resume.pdf` (proxied from Google Drive). **Contact** (`contact`): H1 "Let's connect!", two short paragraphs, five links, "I usually respond within 24 hours."

## Not verified

- Embedded PDF on real phones. iOS Safari and Android Chrome often handle PDF iframes poorly; test on devices.
- Which fallback font Hebrew visitors see on Windows, macOS, iOS and Android. Only Linux was tested.
- Back/Forward fade (`PopNavFlag`), reduced-motion behavior and Safari/Firefox: code read only.
- Screen reader behavior, and performance metrics such as LCP.
- The accuracy of any figure or claim in the copy.

Raw measurements: [audit-probe.json](screenshots/current/audit-probe.json), reproducible with `node design-research/scripts/audit-probe.mjs`.
