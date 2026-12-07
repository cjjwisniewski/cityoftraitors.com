# City of Traitors — Style Guide

This guide defines the visual, typographic, and UI conventions for **cityoftraitors.com**. The aesthetic pairs **2026 editorial clarity** with the **1998 *Exodus* / old-frame Magic: The Gathering** atmosphere of *City of Traitors*.

---

## 1. Design Principles

1. **Old Magic, Not Dated Web** — Evoke weathered stone, obsidian slate, and burnished gold card frames through subtle lighting, hairline bevels, and serif/display contrast rather than heavy skeuomorphic textures or flat `#222` boxes.
2. **Art-Forward Restraint** — Let Kev Walker's *City of Traitors* artwork and tournament photography breathe with deep vignettes and clean framing.
3. **Editorial Readability** — Long-form tournament reports should read like a modern print/digital essay (`72ch` measure, generous line-height, calm contrast).
4. **No Literal Mana Symbols in UI Chrome** — Avoid placing numbered mana circles (such as `(2)`) in headers, badges, or cards. Use geometric diamond/citadel marks instead.

---

## 2. Color Palette & Tokens

Defined in `cityoftraitors.com/src/app.css` (sharing the Mineral Platinum light / Esper Vault dark neutral base with Seeker and Lattice, anchored by burnished Etherium Gold):

| Token | Light ("Mineral Platinum") | Dark ("Esper Vault") | Usage |
| :--- | :--- | :--- | :--- |
| `--color-bg` | `#f3f5f8` | `#0b0f17` | Primary page canvas |
| `--color-bg-secondary` | `#eaeef4` | `#121824` | Recessed plates, code blocks |
| `--color-bg-elevated` | `#ffffff` | `#171f2e` | Sticky header, footer, elevated containers |
| `--color-surface` | `#ffffff` | `#171f2e` | Card and article backgrounds |
| `--color-surface-hover` | `#e4eaf3` | `#1f2a3d` | Interactive hover state |
| `--color-primary` | `#111622` | `#e8edf5` | Headings and high-emphasis text |
| `--color-text` | `#111622` | `#e8edf5` | Body and article prose |
| `--color-text-muted` | `#647085` | `#8494ad` | Captions, descriptions, secondary links |
| `--color-secondary` | `#647085` | `#8494ad` | Dividers, disclaimers, muted metadata |
| `--color-accent` | `#84611f` | `#d4a84f` | Burnished *Exodus* gold (links, borders, CTAs) |
| `--color-accent-bright` | `#6b4e16` | `#e4c58e` | Hover states, active highlights, progress bar |
| `--color-accent-dim` | `rgba(132, 97, 31, 0.12)` | `rgba(212, 168, 79, 0.14)` | Selection tint, subtle badges |
| `--color-border` | `#d4dce7` | `#253044` | Standard framed borders |
| `--color-border-strong` | `rgba(154, 115, 40, 0.36)` | `rgba(212, 168, 79, 0.4)` | Card hover borders and active outlines |
| `--color-border-subtle` | `#e2e8f0` | `#1e2738` | Resting card borders and section rules |

### Background Pattern
The `body` background pairs the canvas with a `64px × 64px` diamond lattice in `body::before` (`z-index: 0`, with `.app-container` at `z-index: 1`) masked with a soft radial vignette so diagonal lines never cut behind body prose. This `64px` diamond lattice is the shared suite through-line across `cityoftraitors.com` (burnished gold), **Seeker** (Esper cobalt/azure), and **Lattice** (Mycosynth teal).

---

## 3. Typography

| Role | Variable | Font Stack | Usage |
| :--- | :--- | :--- | :--- |
| **Display** | `--font-display` | `'Goudy Medieval', 'Newsreader Variable', 'Newsreader', Georgia, serif` | Brand wordmark, `h1`, major section `h2` |
| **Editorial Prose** | `--font-serif` | `'Newsreader Variable', 'Newsreader', Georgia, 'Times New Roman', serif` | Article body (`1.15rem`, `1.78` line-height), `h3`–`h6` subheaders, hero subtitle, lead text, blockquotes |
| **UI & Chrome** | `--font-sans` | `'IBM Plex Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif` | Navigation links, buttons, breadcrumbs, modal titles, footer |
| **Metadata & Code** | `--font-mono` | `'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, monospace` | Dates, reading time, tags, tool URLs, `code`/`pre` blocks |

### Heading & Prose Rules
- Display headings use `font-weight: 400`, `letter-spacing: 0.015em`, and `line-height: 1.18`.
- Article prose is constrained to `--prose-width: 72ch`.
- Markdown posts that repeat the frontmatter title as a leading `# Title` have that first `<h1>` automatically hidden via `.content :global(> h1:first-child) { display: none; }`.

---

## 4. Layout, Radii & Elevation

- **Max Container Width**: `--max-width: 1120px` (header, main, footer).
- **Editorial Column Width**: `820px` (Chronicles feed, unboxed blog articles, About page, and Community Tools index).
- **Border Radii** (shared 3-token scale across the suite):
  - `--radius-xs`: `4px` (inline code, tags, theme toggle active tab)
  - `--radius-sm`: `6px` (buttons, modal controls, theme toggle container)
  - `--radius-md` / `--radius-lg`: `8px` (hero showcase, code blocks, modals, images)
- **Editorial Open Canvas**: Chronicles, `/about`, `/blog/[slug]`, and `CommunityTools` sit directly on the open `--color-bg` canvas separated by crisp `1px` hairline rules — avoid wrapping long-form essays in card boxes, nesting cards inside cards, or adding decorative `border-left` / `border-top` callout stripes.

---

## 5. Components & Motifs

- **Brand Crest & Favicon (Nested Diamond Motif)**: Both the header `.brand-crest` and `favicon.svg` use the signature nested burnished-gold diamond emblem (`#0b0f17` canvas, `#171f2e` inner diamond fill, `#d4a84f` strokes, `#e8edf5` ivory center point).
- **Sticky Header**: Solid elevated surface (`--color-bg-elevated`) with a `2px` top gold suite bar, `1px` hairline bottom border, and flat underlined active nav links — no `backdrop-filter` glassmorphism blur, matching Seeker and Lattice.
- **Footer Suite Colophon**: Compact centered monochrome row linking all three sibling marks (`City of Traitors` nested diamond / `Seeker` `{C}`-in-loupe / `Lattice` 2×2 matrix diamond) above the copyright/links row and verbatim Wizards Fan Content Policy notice.
- **Hero Showcase**: Uses `/assets/city_of_traitors.webp` behind a bottom-up editorial vignette, with bottom-left typography and a single primary CTA so Kev Walker's artwork breathes.
- **Buttons**:
  - `.btn-primary`: Solid `--color-accent` background with `--color-text-on-accent` ink (`#ffffff` light / `#0b0f17` dark, no drop-shadow glow).
- **Chronicle Reading View**:
  - Fixed `2px` flat burnished-gold reading progress hairline positioned dynamically flush below `.site-header`.
  - `← Back to Chronicles` UI link and inline `·`-separated monospace tags.
  - Clean italic editorial author colophon separated by a `1px` hairline (no circular initials avatar).

---

## 6. Content & Formatting Conventions

- **Dates**: Always store post dates in `YYYY-MM-DD` format in frontmatter and format them with `formatPostDate()` from `src/lib/utils/format.js` so dates render consistently (e.g., `Feb 23, 2026`) without UTC-to-local timezone day shifts.
- **Reading Time**: Computed automatically from raw markdown word count (`220` wpm) via `estimateReadingTime()`.
- **External Links**: Open external tools (such as `https://seeker.cityoftraitors.com/`) with `target="_blank" rel="noopener noreferrer"`.
