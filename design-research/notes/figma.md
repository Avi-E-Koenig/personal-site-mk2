# Figma reference: interactive-comments-section

Source: file `6ms98bDmlvwSrUH4O0aOHv`. Read-only session, nothing written to Figma. Values come from variables, design context and frame metadata unless marked *derived* (calculated) or *judgement*.

## Analysis

| Desktop | Active states | Tablet | Mobile |
|---|---|---|---|
| [![desktop](../screenshots/figma/desktop-default.png)](../screenshots/figma/desktop-default.png) | [![active](../screenshots/figma/desktop-active.png)](../screenshots/figma/desktop-active.png) | [![tablet](../screenshots/figma/tablet-default.png)](../screenshots/figma/tablet-default.png) | [![mobile](../screenshots/figma/mobile-default.png)](../screenshots/figma/mobile-default.png) |

Design system sheets: [colors](../screenshots/figma/ds-colors.png), [typography](../screenshots/figma/ds-typography.png), [spacing](../screenshots/figma/ds-spacing.png), [components](../screenshots/figma/ds-components.png). Modal: [desktop](../screenshots/figma/desktop-delete-modal.png).

**Palette** (contrast is *derived*)

| Token | Hex | Role | Contrast |
|---|---|---|---|
| grey/50 | `#F5F6FA` | Canvas, and counter fill inside cards | 1.08 against white |
| white | `#FFFFFF` | Cards, inputs, modal | - |
| grey/100 | `#E9EBF0` | Thread line, input border | 1.10 against canvas |
| grey/500 | `#67727E` | Body text, dates, cancel button | 4.90 on white |
| grey/800 | `#334253` | Names, modal title, typed text | 10.27 on white |
| purple/600 | `#5357B6` | Every action, mention, badge, count | 6.16 on white |
| purple/200 | `#C5C6EF` | Idle +/-, hover/active for text and buttons | 1.65 on white |
| pink/400 | `#ED6368` | Delete | 3.19 on white |
| pink/200 | `#FFB8BB` | Delete hover/active | 1.64 on white |
| black | `#000000` | Modal overlay | - |

**Type:** Rubik only. 24/500/1.2 (modal title), 16/500/1.5 (names, actions, counts), 16/400/1.5 (body, dates), 13/500/1.2 ("you" badge). Letter spacing 0. Hierarchy inside a card comes from weight and color, not size.

**Spacing tokens:** 8, 16, 24, 40. Desktop card gap 24; mobile 16.

**Radii:** cards, inputs, buttons, modal 8; counter 10; badge 2; avatars circular.

**Cards:** 730 wide, centered in 1440 (*derived* 51%). White fill, no border, no shadow. Inner padding is 24 (*derived*). Content is 40 counter + 24 gap + 618 text.

**Nesting:** 2px line, starting 46px from the column edge. 40px gap, then 642px cards. The nested card starts at 88px, exactly where the parent's text starts (24 + 40 + 24, *derived*). The line nearly centers under the parent's counter (46 against 44). Mobile: line at the edge, 16px gap, 325px cards. The file shows one nesting level only.

**Counter:** 40 x 100 vertical, desktop and tablet; 100 x 40 horizontal, mobile. The count is always purple/600; +/- goes from purple/200 to purple/600 when active.

**Buttons:** solid, 104 x 48, uppercase 16/500. Text actions are a 14px icon + 8 gap + label.

**States:** default and one "Active" variant per component; the active frame shows hand cursors, so it doubles as hover. Inputs change border from grey/100 to purple/600. Focus-visible, disabled, loading, error: none.

**Modal:** 400 x 252 desktop and tablet, 343 x 224 mobile. Black overlay at about 50% (*derived* from pixels). Title, body, two 161 x 48 buttons with a 16 gap. The only prototype link on the Desktop frame is Delete click -> modal.

**Responsive:** 1440, 768 and 375 frames. Tablet keeps the desktop layout with 42px side margins. Mobile moves the counter and the actions into one footer row below the text, and reduces nesting from 88px to 18px.

**Not in the file:** hero none; navigation none; footer none; section headings none; dark mode none; RTL none; motion beyond the modal link none; imagery beyond avatars none. The Overview and Prototype pages are template cover and instructions, not design.

### What transfers

- **Transfers:** rail + body card anatomy, thread line, body-aligned indent, tinted canvas, single accent for interaction, mobile footer row.
- **Does not transfer:** voting, replying, editing, avatars on each item, relative dates ("2 weeks ago"), delete confirmation. On a portfolio these are fake social proof or have no function.
- **Main risk:** a literal copy looks like a comments widget. Use the structure, not the chat signals.

## Elements

### 1. Threaded case study

- **Screenshot:** [desktop-default](../screenshots/figma/desktop-default.png)
- **Description:** A parent card followed by indented child cards joined by a 2px line.
- **Why it works:** Shows cause and effect by position, so the eye follows one line down.
- **How to adapt:** The case study data is already Situation -> Approach -> Outcome. Make the headline and Situation the parent, and Approach and Outcome the thread. Use `<ol>`, `border-s-2`, `ms-*` and `ps-*`, so the line moves to the right in Hebrew. Use one level only. Reserve accent color for the Outcome node.
- **Complexity:** M
- **Compatible with:** tinted canvas, metric rail, existing `content/case-studies.ts`. **Clashes with:** the current one-large-card layout, a second timeline on the same page.

### 2. Metric rail (counter without voting)

- **Screenshot:** [ds-components](../screenshots/figma/ds-components.png)
- **Description:** A narrow tinted pill at the start of the card with one strong number.
- **Why it works:** Gives each card a scannable anchor before any reading.
- **How to adapt:** Drop the + and -. Put a real fact in it: `~50` users or `18` months for factory-mes, both present in the content. Others need a verified number from Avi; otherwise show an index (`01`). Widen to about 64-72px for a unit label. Flex or grid order mirrors automatically; wrap `~50` and `8+` in `<bdi dir="ltr">`.
- **Complexity:** S
- **Compatible with:** threaded case study, the home stats. **Clashes with:** keeping the four stat cards as well (duplicate numbers).

### 3. Quiet tinted canvas with borderless cards

- **Screenshot:** [desktop-default](../screenshots/figma/desktop-default.png)
- **Description:** Cool grey canvas, white cards, no borders or shadows.
- **Why it works:** Separation comes from surface alone, so text carries the page.
- **How to adapt:** Tint `--bg-primary` slightly cooler in light mode. The reference's 1.08 contrast is too weak for some screens, so use a slightly deeper tint or keep a hairline `border-subtle`. The site's dark tokens already separate `--bg-primary` from `--bg-paper`; check it visually. No RTL effect.
- **Complexity:** S
- **Compatible with:** everything here. **Clashes with:** heavy shadows, gradients, or card-on-card nesting.

### 4. Body-aligned indent

- **Screenshot:** [desktop-default](../screenshots/figma/desktop-default.png)
- **Description:** Child cards start exactly on the parent's text edge (88px).
- **Why it works:** Nesting reads as intentional because it shares an existing axis.
- **How to adapt:** Define one `--rail` value (rail + gaps) and use it for both the card grid and the thread's `margin-inline-start`. Apply to Case Studies and Services. Logical properties make it RTL-safe.
- **Complexity:** S
- **Compatible with:** 1 and 2. **Clashes with:** centered hero or centered headings on the same page.

### 5. Rail to footer-row rearrangement

- **Screenshot:** [mobile-default](../screenshots/figma/mobile-default.png)
- **Description:** On mobile the vertical rail becomes a horizontal pill beside the actions, under the text.
- **Why it works:** Text gets the full width, and the number and action share one row.
- **How to adapt:** Grid areas at the `sm` breakpoint: `"rail body"` becomes `"body" "meta"`. Put the metric at the start and "Read case study" at the end. Keep DOM order equal to reading order. Mirror directional arrows with `rtl:-scale-x-100`.
- **Complexity:** M
- **Compatible with:** 2. **Clashes with:** a metric that must be read first on mobile; in that case keep it on top.

### 6. Identity row with inline badge

- **Screenshot:** [desktop-default](../screenshots/figma/desktop-default.png)
- **Description:** Strong name, small solid badge, muted metadata, action at the far end.
- **Why it works:** Four kinds of information on one line at one size, split by weight and color.
- **How to adapt:** Role in strong text, "Flagship" as the solid badge, duration muted, link at the end. Use `justify-between` and `gap`; allow wrapping because Hebrew and English role strings differ in length. Use fixed durations, not relative dates.
- **Complexity:** S
- **Compatible with:** existing `featured` and `role` fields. **Clashes with:** many chips in the same row; keep stack chips at the bottom.

### 7. Accent means interactive

- **Screenshot:** [desktop-active](../screenshots/figma/desktop-active.png)
- **Description:** One accent for every action, with tertiary actions as icon + label.
- **Why it works:** Clickable items are obvious without adding buttons.
- **How to adapt:** Keep one solid hero button (Resume) and turn at least LinkedIn and "Work with me" into icon + text links. Stop using accent blue for decorative bullets. Do not copy the fading hover: darken or underline instead, and add a visible focus ring.
- **Complexity:** S
- **Compatible with:** the existing blue accent ramp. **Clashes with:** decorative accent use.

### 8. Conversation-style contact prompt

- **Screenshot:** [desktop-default](../screenshots/figma/desktop-default.png)
- **Description:** The composer card closes the thread: avatar, input, button.
- **Why it works:** The page ends with an invitation to answer.
- **How to adapt:** End Case Studies with a card: Avi's portrait, one line ("Have a system like this?"), and links to email and WhatsApp. Do not draw a fake text field. A real form needs a backend and spam protection, which is a separate decision.
- **Complexity:** S as links, L as a real form
- **Compatible with:** threaded case study as its last node. **Clashes with:** a second contact block directly above the footer.

## Weaknesses

- **Hover lowers contrast:** active labels drop to 1.65 (purple) and 1.64 (pink) on white. Interaction should raise contrast.
- **Delete fails AA for normal text:** `#ED6368` and white are 3.19 in both directions (text action and modal button).
- **Structure is nearly invisible:** thread line 1.10, canvas against card 1.08, idle +/- 1.53 on the counter.
- **Small targets:** the + is 10 x 10 and the - is 10 x 2.5; text actions are 24 high. No larger hit area is documented.
- **Flat hierarchy:** 16px for nearly everything. It suits comments but gives no display scale for a portfolio.
- **Missing states:** no focus-visible, disabled, loading, error, or empty-thread design.
- **Component quality:** variants use the default name `Property1`, and the modal variant is called `Frame 48`. Card heights are fixed (167, 144, 280), so longer text would break them. The mobile "you" card uses a 40 gap where the others use 16.
- **No dark mode, RTL or Hebrew sample.** Rubik includes Hebrew glyphs, but that is general font knowledge, not shown in the file. The site already pairs Inter and Heebo, so there is no need to switch.

## Figma capabilities

"Tested" means run on this file in this session. "Read only" means taken from the tool schema or skill text; no write was run.

| Capability | Supported by | Evidence | Limits and cautions |
|---|---|---|---|
| Extract design info | Yes: `get_metadata`, `get_design_context`, `get_variable_defs`, `get_screenshot`, `get_interaction_context`, `get_libraries`, `search_design_system` | **Tested**, all worked | Sections return sparse metadata, so query child nodes. Large pages exceed the output limit. Screenshot URLs are short-lived. Generated code has fixed sizes and needs adapting. |
| Reusable design system | Yes: `use_figma` with `figma-use` + `figma-generate-library` | Read only | Sequential writes, checked in phases. Needs its own file, not this reference. |
| Color and type styles, variables | Yes: `use_figma` (Plugin API) | Read only | Professional plan: up to 4 modes per collection, enough for light/dark. Load fonts before editing text; set variable scopes explicitly. |
| Reusable components and variants | Yes: `use_figma` + `figma-generate-library` | Read only | Create tokens first, then bind them to components. |
| Alternative page compositions | Yes: `use_figma` + `figma-generate-design` | Read only | The skill expects an existing design system with components. Images need a capture or upload first. |
| Mockups before implementation | Yes: `create_new_file`, then `use_figma` or `html_to_figma` | Read only | File creation needs a `planKey`. For this site, HTML mockups test RTL and dark mode more faithfully (*judgement*). |
| HTML mockup to Figma | Yes: `html_to_figma` (static HTML), `generate_figma_design` (running page), `send_code_to_figma` (runnable code) | Read only | `html_to_figma` makes plain layers without components or variables. HTML must be self-contained: external URLs are not fetched, so inline CSS, images and fonts. 50 MB maximum; at most 20 selector matches per call. |

**Rate limits:** Figma's docs list 200 calls per day and 10 per minute for Pro with a Full seat, and say limits can change. Listed exemptions include `create_new_file`, `generate_figma_design`, `send_feedback` and `whoami`. The docs say write tools are exempt, but `use_figma` and `html_to_figma` were not named in the summary I read. Source: [rate limits and access](https://developers.figma.com/docs/figma-mcp-server/rate-limits-access/). This session was not throttled.

**RTL and Hebrew:** Figma's help center documents automatic direction detection, a per-paragraph override, and one alignment per text layer. Source: [right-to-left text](https://help.figma.com/hc/en-us/articles/4972283635863-Create-right-to-left-text). Neither that page nor the skills I searched describe mirroring auto layout, so plan on separate RTL frames. How `html_to_figma` handles `dir="rtl"` is undocumented and untested: try one Hebrew card first.
