# Response to GPT's review + change plan (v3)

Input: `avi_portfolio_design_review_for_claude.md` (GPT, 2026-12-13), checked against the Figma page "H · Working Drawing · English only" (45:2) and the HTML prototype `mockups/direction-h/`.
Status: **approved 2026-12-13**: ~50 people; hero buttons "View work" + "Contact", Résumé as a text link. v3 is being built in `mockups/direction-h-en/`.

## Where I agree

| GPT point | Verdict | Note |
|---|---|---|
| Keep the direction, refine rather than restart | Agree | |
| Hero headline stays | Agree | |
| Diagram as signature interaction, works without JS | Agree | Already true in the HTML (CSS `:has()`), invisible in Figma |
| OCR "Seconds" needs its before state | Agree | Pair it visibly: "seconds, from up to half a day" |
| Give OCR and AI their own real-workflow visuals | Agree | They exist but are thin boxes; cutting is far stronger |
| Cutting: say the nesting engine is third-party, add "My role" | Agree | Current copy says "external" but never "third-party"; role is in prose only |
| Career breadth: compact experience section | Agree | Today only 2 "earlier roles" rows |
| About is text-heavy; separate hero / approach / about | Agree | 4 paragraphs repeat the hero |
| Working approach: three concrete principles, less repetition | Agree | GPT's three are better than the Mindset paraphrases |
| Orange only for outcomes | Agree | Mostly true already; the "Illustrative" stamp is orange and should not be |
| Test 360/390/430/768/1024/1440 | Agree | Only 390 and 1440 were checked |

## Where I disagree or have a better option

| GPT point | My view |
|---|---|
| **~45 employees** | **Conflicts with the owner's direct answer (~50).** GPT's own text says "unless he updates this". Owner must settle it once; it goes in content data, not copy. |
| "Mobile diagram looks dense, small labels" | The mobile version is already a vertical flow, not a shrunk SVG. GPT is right about density, though: 6 nodes plus 5 edge labels stacked. Fix: collapse edge labels into each node card ("sends: orders, stock → ERP"), 15px minimum. |
| Hero CTAs: View Work + Contact primary, CV secondary | Reasonable for a "see the evidence" audience. Since we have two button slots, I'd do **View work** (primary) + **Contact** (secondary), with **Résumé (PDF)** as a text link under them. Owner's call. |
| Descriptor: "Backend-leaning software engineer focused on business systems, integrations, and practical automation" | Too long for a descriptor line. Keep **Backend & Integration Engineer** as the title, and use GPT's phrase as the line under it. |
| "Meaningful personal photo" | Needs a photo from Avi. Without one, keep the portrait in the hero and use a pull quote in About. |
| Hebrew parity | Moot for the English-only copy the owner asked for. Keep it in the bilingual page's backlog. |

## New facts in GPT's review (need owner OK before use)

- **Anak Group ended September 2026**: the work is past tense. Affects "Most recently…", the About paragraph and "Right now I'm looking…" (that line stays true).
- Title at Anak: **Full-Stack Engineer & Technical Lead** (résumé says Full-Stack Developer).
- OCR: records go into Priority **automatically**, after application and Priority validation; a manager reviews afterwards and flags issues. **No approval step before submission.** Current copy ("then managerial review") is compatible; the OCR visual must show review *after* the ERP record.
- FLARE: direct NetSuite APIs, financial audit workflows for pre-IPO readiness, worked with Deloitte representatives.
- Tictuk: primarily **maintenance** of Node.js/TS services, sync/validation/data transfer, MongoDB, Elasticsearch, Kafka, RabbitMQ. Our "Kept a high-volume order platform fast under real-time load" headline may overstate it; soften.
- Partner: details pending; keep to title + one line.

## Change plan

| P | Change | Where |
|---|---|---|
| **P1 Accuracy** | One people number (owner decides 45/50); "third-party nesting engine"; Anak dates 2025–Sep 2026 and past tense; Anak title; OCR flow = auto-submit → manager review; soften Tictuk headline; savings "estimated by management" everywhere | content + all frames |
| **P2 Mobile** | Rebuild the mobile system flow as node cards with inline data labels; shorter paragraphs; metadata 15px+; cutting visual readable at 360; check 360/430/768/1024 | home + case study mobile |
| **P3 Project visuals** | One card anatomy for all three (tag, title, one-line outcome, visual, link). OCR: document → OCR → validation → Priority record → manager review. AI: manager question → Claude → guardrailed MCP (read-only) → SQL → report. Same line language as the cutting sheet | home cards + case study "process" strip |
| **P3b Cutting page** | Open with the operational problem; process strip Order data → Third-party optimization → Cutting layout → Operator tablet → ERP sync; "My role" box (architecture, integrations, ERP sync, operator UI, delivery, production support: owner to confirm) | case study |
| **P4 Personality** | About cut to 2 short paragraphs + pull quote ("I like understanding how things work…"); Working approach = GPT's three principles; remove repeated positioning | home |
| **P5 Breadth** | Experience strip: 5 roles, one line each, dates, no bullets | home, after projects |
| **P6 Polish** | Diagram focus/hover states drawn as a Figma variant; button states; motion spec written, not animated | home |

Method: refine the HTML prototype (`mockups/direction-h-en/`, English only), verify in a browser at all six widths, re-import into the English-only Figma page and replace its frames. Then present before any production code.
