# Atherminds Design System — Theme A ("Sage & Cobalt")

## 1. Color Palette & Contrast Ratios (WCAG 2.1)

Colors are sampled directly from the Atherminds logo (`#2F6BCB` cobalt, `#0065CE` deep cobalt, `#4EA775` sage, `#4AA3BA` teal sparkle bridge).

| Token | Hex / Value | Role | Tested Pairing | Ratio | Status |
|---|---|---|---|---|---|
| `ink` | `#0E1A33` | Primary dark section surface & light-mode headings | `ink` on `paper` (`#F7F9FB`) | **16.39:1** | AA / AAA |
| `night` | `#0A1326` | Deepest dark surface (footer & primary CTA band) | `paper` on `night` | **17.55:1** | AA / AAA |
| `paper` | `#F7F9FB` | Primary light section surface | `ink` on `paper` | **16.39:1** | AA / AAA |
| `mist` | `#EEF4F7` | Alternate light section surface | `ink` on `mist` | **15.58:1** | AA / AAA |
| `sage-mist` | `#EDF5F0` | Soft green-tinted callout background | `sage-deep` on `sage-mist` | **4.53:1** | AA |
| `cobalt` | `#2F6BCB` | Primary buttons, links, active highlights | `white` on `cobalt` / `cobalt` on `paper` | **5.14:1** / **4.87:1** | AA |
| `cobalt-deep` | `#0065CE` | Hover & pressed state for cobalt actions | `white` on `cobalt-deep` / on `paper` | **5.60:1** / **5.30:1** | AA |
| `cobalt-soft` | `#7DB0FF` | Highlight text & accents on `ink` / `night` | `cobalt-soft` on `ink` | **7.85:1** | AA / AAA |
| `sage` | `#4EA775` | Accent graphics & text ONLY on dark `ink`/`night` surfaces | `sage` on `ink` / `sage` on `white` | **5.85:1** / **2.95:1** | AA on dark only |
| `sage-deep` | `#2E7D55` | Accessible green text/links on light backgrounds | `sage-deep` on `paper` / `white` | **4.76:1** / **5.02:1** | AA |
| `sage-soft` | `#8CE0AE` | Mono eyebrow & status labels on `ink`/`night` | `sage-soft` on `night` / `ink` | **11.81:1** / **11.03:1** | AA / AAA |
| `teal` | `#4AA3BA` | Signature sparkle gradient bridge stop only | Decorative SVG / gradient middle stop | — | Bridge only |
| `slate-ink` | `#475569` | Secondary body copy on light surfaces | `slate-ink` on `paper` / `mist` | **7.18:1** / **6.83:1** | AA / AAA |
| `ink-muted` | `#CBD5E1` | Secondary body copy on `ink`/`night` | `ink-muted` on `ink` / `night` | **11.65:1** / **12.47:1** | AA / AAA |
| `line` | `rgba(14,26,51,0.1)` | Hairline borders on light surfaces | Structural 1px divider | — | Non-text UI |

**Rule:** Never use `sage` (`#4EA775`) for text on `white`, `paper`, or `mist` (`2.95:1` fails WCAG AA). Always use `sage-deep` (`#2E7D55`) on light surfaces and `sage` / `sage-soft` on `ink` / `night`.

---

## 2. Signature Gradient Rule

`linear-gradient(135deg, #2F6BCB 0%, #4AA3BA 52%, #4EA775 100%)`

Allowed **strictly** for:
1. Key highlighted phrase in a page headline (`.text-spark-gradient` / `.text-spark-gradient-dark`)
2. A 2px horizontal accent rule (`.rule-spark`)
3. Primary CTA hover edge highlight
4. "The Spark" connector & mark SVG (`SparkMotif.jsx`)

Never used as a full section background.

---

## 3. Section Rhythm

Alternate light (`paper` `#F7F9FB`, `mist` `#EEF4F7`) and dark (`ink` `#0E1A33`, `night` `#0A1326`) sections. Dark surfaces carry the opening hero, narrative breaks, methodology timeline, and closing CTA; light surfaces carry structured service grids, comparison tables, case studies, estimators, and FAQs.

---

## 4. Fluid Typography Scale (`next/font/google`)

- **Display / Headings:** `Bricolage Grotesque` (`--font-display`)
- **UI & Body:** `Plus Jakarta Sans` (`--font-jakarta`)
- **Technical Labels / Numbers:** `JetBrains Mono` (`--font-mono`)

| Utility | Size (`clamp()`) | Line Height | Tracking | Weight |
|---|---|---|---|---|
| `.type-display` | `clamp(2.25rem, 4.6vw, 3.75rem)` | `1.06` | `-0.03em` | `700` |
| `.type-h1` | `clamp(1.875rem, 3.4vw, 2.875rem)` | `1.12` | `-0.025em` | `700` |
| `.type-h2` | `clamp(1.5rem, 2.5vw, 2.25rem)` | `1.18` | `-0.02em` | `700` |
| `.type-h3` | `clamp(1.125rem, 1.5vw, 1.375rem)` | `1.28` | `-0.012em` | `600` |
| `.type-body` | `clamp(1rem, 1.05vw, 1.125rem)` | `1.65` | `normal` | `400` (`max-width: 68ch`) |
| `.type-small` | `0.875rem` | `1.55` | `normal` | `400–500` |
| `.type-mono-label` | `0.75rem` | `1.35` | `0.14em` | `600` (`uppercase`) |

---

## 5. Layout, Grid, Radii & Elevation

- **Max container width:** `1280px` (`--spacing-container`) with 12-column responsive grid and 8px spacing rhythm.
- **Section vertical/horizontal padding:** `.section-pad` (`clamp(3.5rem, 6vw, 5.5rem)` top/bottom, `clamp(1.25rem, 4vw, 3rem)` left/right).
- **Radii:** `6px` small controls, `10px` inputs/buttons, `16px` cards, `9999px` pill badges/tags.
- **Depth:** `1px solid` hairline borders (`border-line`), subtle blue-tinted shadows (`--shadow-soft`, `--shadow-elevated`), and subtle background dot grain (`.bg-grain`) on dark surfaces. Zero heavy backdrop-blur cards or ambient orb blobs.

---

## 6. Signature Motif ("The Spark")

Implemented in `src/components/SparkMotif.jsx`:
- `SparkMark`: four-point logo sparkle icon.
- `SparkDivider`: hairline rule centered on a single `SparkMark`.
- `SparkSystemFlow`: connected node diagram linking `Sheets → Tally → ERPNext → Web App → Mobile` with four-point sparkle nodes and `cobalt → teal → sage` dashed paths.

---

## 7. Motion Rules

- Animate `transform` and `opacity` only (plus `clip-path` where needed; never `width` or layout-triggering CSS properties).
- Duration `200ms–600ms`, easing `cubic-bezier(0.2, 0.7, 0.2, 1)`.
- Scroll reveals play **once** on viewport entry; children stagger `60–80ms`.
- All animations and smooth scrolling disable cleanly under `@media (prefers-reduced-motion: reduce)`.
