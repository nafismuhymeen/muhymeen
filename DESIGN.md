# DESIGN.md — Nafis Dark Editorial Portfolio

Extracted from Google Stitch project `projects/5950473582285261502` (**Nafis | Personal Portfolio**), Design System (`Nafis Portfolio — Design System`), and Screen (`Nafis — Personal Developer Portfolio`, 1280×5573).

---

## 1. Overview & Aesthetic Direction

- **Theme:** Dark editorial minimalism paired with Swiss-inspired 12-column grid precision.
- **Personality:** Confident, understated, approachable, engineered.
- **Hierarchy:** Flat editorial hierarchy without drop shadows, blurs, or glassmorphism. Depth and structure come from negative space, typographic scale contrast, `1px` hairline borders (`#353839`), and subtle tonal stepping (`#111315` → `#1C1F20`).

---

## 2. Color Tokens

| Token | Hex | Role & Usage |
| --- | --- | --- |
| `surface` | `#111315` | Primary canvas background (deep charcoal) |
| `surface-container` | `#1C1F20` | Elevated slate for project frames and editorial aside cards |
| `on-surface` | `#F0EEE8` | Primary headings, body emphasis, and active text (warm off-white) |
| `on-surface-variant` | `#A5A6A1` | Secondary text, descriptions, metadata labels (muted stone) |
| `primary` | `#D58B59` | Restrained terracotta accent for primary CTAs, links, section indices (`01 / ...`), and availability dot |
| `on-primary` | `#111315` | Text/icons placed on `primary` filled buttons |
| `outline` | `#353839` | `1px` hairline structural rules, borders, and dividers |
| `muted` | `#777D79` | Disabled/subtle muted metadata (note: use `on-surface-variant` `#A5A6A1` for normal body copy to guarantee WCAG AA ≥ 4.5:1 contrast) |

---

## 3. Typography

Strictly two self-hosted font families loaded via `next/font/google`:

- **Display / Headline:** `Space Grotesk` (weights `500`, `600`, `700`) → `--font-space-grotesk`
- **Body / Label:** `Inter` (weights `400`, `500`, `600`) → `--font-inter`

### Type Scale

| Token | Family | Size | Line Height | Letter Spacing | Weight | Usage |
| --- | --- | --- | --- | --- | --- | --- |
| `display-lg` | Space Grotesk | `88px` | `92px` | `-2.5px` | `700` | Hero H1 (desktop `md+`) |
| `display-lg-mobile` | Space Grotesk | `32px` | `36px` | `-0.8px` | `700` | Hero H1 (mobile) |
| `headline-lg` | Space Grotesk | `56px` | `62px` | `-1.5px` | `600` | Section H2 (desktop `md+`) |
| `headline-lg-mobile` | Space Grotesk | `32px` | `38px` | `-0.6px` | `600` | Section H2 (mobile) |
| `headline-md` | Space Grotesk | `32px` | `38px` | `-0.5px` | `600` | Project card titles (H3) |
| `headline-sm` | Space Grotesk | `22px` | `28px` | `-0.3px` | `600` | Brand mark (`NAFIS.`), experience company names, aside heading |
| `body-lg` | Inter | `18px` | `28px` | `0px` | `400` | Hero intro, section subheads, about lead |
| `body-md` | Inter | `16px` | `26px` | `0px` | `400` | Descriptions, experience details, contact links |
| `label-lg` | Inter | `14px` | `20px` | `0.1px` | `500` | Nav links, buttons, role/stack values |
| `label-md` | Inter | `12px` | `16px` | `0.8px` | `500` | Uppercase section eyebrows (`01 / SELECTED WORK`), metadata keys, years (`tabular-nums`) |
| `label-sm` | Inter | `11px` | `14px` | `1px` | `500` | Micro labels |

---

## 4. Layout & Spacing Scale

- **Container:** `max-w-[1280px] mx-auto`
- **Horizontal Padding:** `24px` (`md`) on mobile, `32px` (`lg`) on `md`, `48px` (`xl`) on `lg+`
- **Grid:** `12`-column editorial grid on desktop (`lg:grid-cols-12`), collapsing to `1` column on mobile.
- **Sticky Header Height:** `64px` (`h-16`) — anchor sections require `scroll-margin-top` (`scroll-mt-16` / `64px`) so sticky header does not overlap section headings.

### Spacing Tokens (8px base)

| Token | Value |
| --- | --- |
| `xs` | `8px` |
| `sm` | `16px` |
| `md` | `24px` |
| `lg` | `32px` |
| `xl` | `48px` |
| `2xl` | `64px` |
| `3xl` | `96px` |
| `section` | `128px` |

---

## 5. Radii, Borders & Motion

### Border Radii

| Token | Value | Usage |
| --- | --- | --- |
| `none` | `0px` | Sharp architectural edges |
| `sm` / `DEFAULT` | `4px` | Buttons, project frames, aside cards |
| `md` | `8px` | Optional larger containers |
| `full` | `9999px` | Reserved strictly for the `6px`/`8px` status indicator dot |

### Borders

- `1px solid #353839` (`border-outline`) for section dividers, header/footer rules, card borders, and the 4-column expertise grid.

### Motion

| Token | Duration | Delay | Timing Function |
| --- | --- | --- | --- |
| `state-change` | `150ms` | `0ms` | `ease-out` |
| `surface-enter` | `250ms` | `0ms` | `cubic-bezier(0.2, 0, 0, 1)` |

---

## 6. Component & Section Patterns

1. **Sticky Header:** `h-16`, `bg-surface` (with solid/blurred background for legibility), `border-b border-outline`, `NAFIS.` brand mark with terracotta period, `Available for projects` status dot (`lg+`), desktop nav (`Work`, `About`, `Experience`, `Contact`), outlined `primary` `Download CV` button, and mobile menu toggle + drawer (`md:hidden`).
2. **Buttons:**
   - **Primary:** `bg-primary text-on-primary px-md py-sm min-h-[44px] rounded-sm hover:bg-on-surface`
   - **Secondary / Outline:** `bg-transparent text-on-surface border border-outline px-md py-sm min-h-[44px] rounded-sm hover:border-primary hover:text-primary`
   - **Icon:** `w-11 h-11 border border-outline rounded-sm hover:border-primary hover:text-primary`
   - **Text Link with Icon:** `border-b border-primary` or `hover:text-primary` with `north_east` arrow.
3. **Hero:** Role/location eyebrow (`FULL-STACK DEVELOPER / BANGLADESH`), display headline, `6`-column intro + dual CTAs, `5`-column right metadata block (`Status`, `Location`, `Scroll to explore`).
4. **01 / Selected Work:**
   - **Featured Project:** `12`-col split (`8` cols `aspect-video` image frame in `surface-container` + `4` cols metadata with `Featured Project` / year header, `dl` Role/Stack rows, and Live/GitHub links).
   - **Secondary Grid:** Asymmetric `7` cols / `5` cols (`aspect-[4/3]` frames), with the second card offset downward on desktop (`lg:mt-2xl`).
5. **02 / About:** `7` cols narrative prose + `CURRENT FOCUS` rule; `4` cols (`col-start-9`) `Practice` aside card (`bg-surface-container border border-outline p-md md:p-lg`).
6. **03 / Expertise (Tools I work with):** `4`-column grid (`01 / Frontend`, `02 / Backend`, `03 / Database`, `04 / Tools`) separated by `1px` `border-outline` hairlines.
7. **04 / Experience:** `4` cols section header + `8` cols stacked `article` rows separated by `border-b border-outline` (`4/8` internal split: period + company name | role + description).
8. **05 / Contact:** `8` cols headline + `mailto:` primary CTA + `4` cols hairline-divided contact rows (`Email`, `LinkedIn`, `GitHub`).
9. **Footer:** `border-t border-outline`, `NAFIS.` + copyright on left, `GitHub`, `LinkedIn`, `Email`, `Back to top` on right.

---

## 7. Do's and Don'ts

- **Do** use `#111315` as the dominant background and `#D58B59` sparingly for key interactive elements and indicators.
- **Do** rely on typography, grid alignment, and `1px` `#353839` rules for structure.
- **Don't** use gradients, neon colors, glowing buttons, or excessive corner radii (`rounded-2xl` / `rounded-3xl`).
- **Don't** add a wall of technology logos or floating icons.
