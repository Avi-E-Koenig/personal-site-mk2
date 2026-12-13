# Shared mockup brief

Three isolated HTML prototypes of avi-koenig.dev, one per direction, so the owner can compare them side by side. They are sandbox files, never imported by the site.

## Deliver (in your own `mockups/<direction>/` folder only)

- `index.html`: Home, English
- `index.he.html`: Home, Hebrew, `lang="he" dir="rtl"`
- `case-study.html`: the `factory-mes` case study, English
- `style.css`, plus a small `script.js` only if needed
- `NOTES.md`: final tokens (hex, both themes), type scale, elements borrowed and from which reference, computed contrast of the main pairs, known weak points
- Captures in `../screenshots/mockups/<direction>/`: every page at desktop and mobile in light, plus Home in dark

## Rules

- **Real copy only.** Sources: `messages/en.json`, `messages/he.json`, `content/case-studies.ts`, `content/services.ts`. You may cut and reorder. A new headline or label is allowed when it is built from existing copy; mark it in the HTML with `<!-- NEW COPY: owner to approve -->`. Never invent facts, numbers, client names, dates, quotes or testimonials.
- **Case studies stay anonymized.** Use the vocabulary in `CONTEXT.md` (Case Study, Service, Mindset).
- Home must serve both recruiters and clients, and must show the factory Case Study prominently. One primary and one secondary action, at most. Nav has the six real pages, a theme switch and an EN/HE switch (the language switch links the two Home files).
- Light and dark, via a class on `<html>`; first load follows the OS setting.
- RTL-safe by construction: logical properties, `<bdi dir="ltr">` around phone, email, `~50`, `8+` and similar. No uppercase or letter-spacing on Hebrew.
- WCAG AA text contrast in both themes, visible `:focus-visible`, 44px touch targets, `prefers-reduced-motion` respected, no horizontal overflow at 390px. Nothing essential may depend on animation, hover or JavaScript.
- Portrait: `public/assets/profile-pic.jpg` (copy it into your folder). It is only 400x400. Crop or frame it; do not alter or recolor the person.
- Fonts from Google Fonts are fine here. Both scripts must render in the intended family; verify with `document.fonts`, not by eye.

## Avoid

Terminal windows, typewriter text, fake status codes, glow blobs, gradient text, glassmorphism, marquees, scroll-triggered fade-ins on every section, pill badges above the headline, icon-in-a-tinted-square feature cards, bento grids, identical card rows, uppercase mono eyebrows on every section, cream background with a serif and terracotta accent, near-black with one acid accent. Do not copy a reference's layout.

## Method

1. Read `current-website-audit.md`, the notes named in your task, and load the `frontend-design:frontend-design` skill.
2. Build. Spend the boldness in one place; keep the rest quiet.
3. Capture with `node design-research/scripts/capture.mjs file://<abs path> <outDir> <prefix> [--dark]`, then LOOK at every image. Check overlaps, clipped text, weak hierarchy and awkward wraps, in Hebrew too. Fix and re-capture until you would show it to a client.
4. Do not commit, push, or edit outside your folder and your screenshot folder.
