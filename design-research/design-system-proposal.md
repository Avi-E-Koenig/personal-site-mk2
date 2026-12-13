# Design system proposal

Written so any direction can plug in. Values below are for C, the first-round recommendation; A and B have their own in their `NOTES.md`.

## Tokens

The site already maps semantic CSS variables to Tailwind (`app/globals.css`, `tailwind.config.ts`), so most of a reskin is changing values, not components. Keep that structure and the RGB-triplet format.

| Existing token | Light | Dark | Role in C |
|---|---|---|---|
| `--bg-primary` | `#E1E5E5` | `#171C1D` | ground |
| `--bg-secondary` | `#B4BDBE` | `#2B3435` | sheet |
| `--bg-paper` | `#F2F5F4` | `#414D4E` | part |
| `--text-primary` | `#1A2122` | `#E4EAE8` | ink |
| `--text-secondary` | `#465052` | `#B2BDBC` | soft |
| `--border-default` | `#9BA6A7` | `#4B5859` | hairline |
| new `--brand` | `#1F5A43` | `#27634B` | enamel surface, white text |
| `accent`, made themeable | `#1F5A43` | `#8ECBAF` | links, active nav |
| new `--cut` | `#D9480F` | `#F0743A` | cut trace only, never text |

Measured contrast: ink on ground 12.88 / 14.12; soft on part 7.57 / 4.55 (light / dark). 4.55 is close to the AA limit, so do not darken that text further.

`accent` is currently one static ramp for both themes. It needs to become a variable.

## Type

- Display: Saira (variable width) for Latin, Noto Sans Hebrew condensed for Hebrew. Text: Noto Sans and Noto Sans Hebrew. Load through `next/font`.
- **Choose the family by language** (`:lang(he)`), in one place. Today Heebo is loaded and never applied; this rule prevents a repeat.
- Hebrew gets its own line height (about 1.08-1.2 for display), zero tracking and no uppercase.

## Components

| Component | Replaces | Notes |
|---|---|---|
| `CutSheet` | Home hero and stat cards | Part outlines as data, one set per layout. Plain link list underneath. |
| `ProcessStrip` | nothing | Real modules from `content/services.ts` only |
| `FactorySentence` | stat cards | Figures stay in the text flow, so they read correctly aloud |
| `LabelledRow` | bullet cards | Label at inline-start, content beside it |
| `CaseStudyLayout` | one large card per study | Situation / Approach / Outcome with facts alongside |
| `ContactLabel` | contact list | `<bdi dir="ltr">` around phone and email |
| `TextLink` | `.link` | Faint underline that firms up on hover, color separate from shape |

## Rules

- Logical properties only (`ms-*`, `ps-*`, `border-s`).
- One primary action per screen. Accent color means interactive.
- Every figure comes from content files, never from a component.
- Motion: 120-200ms for feedback, one set piece at most, everything honors reduced motion.
- One global `:focus-visible` style.

## Figma

You have a Full seat on a Pro plan, and the connection works. Reading was tested during research, and writing in the second round, in a separate file. The reference file was never changed.

| Goal | Available? | Evidence |
|---|---|---|
| Extract design information | Yes | Tested on the reference file |
| Color and type styles, light and dark variables | Yes; Pro allows 4 modes per collection | Tool docs, not run |
| Reusable components and variants | Yes | Tool docs, not run |
| Alternative compositions and mockups | Yes | Tested: three concepts |
| Import the HTML mockups | Yes, as plain layers without components or variables | Tool docs, not run |
| Automatic Hebrew mirroring | No evidence found; plan on separate RTL frames | Tested: Hebrew text renders correctly; positions were mirrored by script |

**Suggestion:** keep the HTML mockups as the reference, since they already test Hebrew, dark mode and real widths. Use Figma only if you want to push shapes and spacing around by hand, which is most useful for C's sheet. Details: [notes/figma.md](notes/figma.md#figma-capabilities).
