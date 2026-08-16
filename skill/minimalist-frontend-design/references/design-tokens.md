# Design Tokens — Minimalist Frontend Design

FIXED tokens for this skill. AI only reads this file, never edits the
values here. These apply to EVERY project using this skill — unlike
`design-rules.md` (generated per project, holding the specific theme +
accent the user chose).

## 1. Foundation colors (fixed — never change)

| Token | Value | Used when |
|---|---|---|
| `base-white` | `#FFFFFF` | light theme: background |
| `base-black` | `#0A0A0A` | dark theme: background (not pure #000000, to avoid harsh contrast) |
| `text-on-white` | `#171717` | light theme: primary text |
| `text-on-black` | `#F5F5F5` | dark theme: primary text |
| `text-muted-on-white` | `#737373` | light theme: secondary text/placeholder |
| `text-muted-on-black` | `#A3A3A3` | dark theme: secondary text/placeholder |
| `border-on-white` | `#E5E5E5` | light theme: default border |
| `border-on-black` | `#262626` | dark theme: default border |

The accent (one color supplied by the user per project) is not part of
this table — it's stored in that project's `design-rules.md` after
passing the contrast check (see `contrast-rules.md`).

## 2. Spacing scale (4px multiples — Tailwind's default scale)

Only use the following steps — don't invent others:

| Tailwind class | px | Use for |
|---|---|---|
| `1` | 4px | tight gap between an icon and adjacent text |
| `2` | 8px | inner padding of small elements (badge, chip) |
| `3` | 12px | gap between items within one group |
| `4` | 16px | standard padding for inputs, buttons |
| `6` | 24px | inner padding of a card |
| `8` | 32px | spacing between minor sections |
| `12` | 48px | spacing between major sections |
| `16` | 64px | outermost page padding (desktop) |

## 3. Border radius (only 3 levels — minimalist by design)

| Token | Tailwind class | Use for |
|---|---|---|
| `radius-sm` | `rounded-md` (6px) | input, badge, chip |
| `radius-base` | `rounded-lg` (8px) | button |
| `radius-lg` | `rounded-xl` (12px) | card, modal, large container |

Don't use `rounded-full` except for circular avatars/icons. Don't use
`rounded-none` unless a specific layout reason calls for it (e.g.
adjacent table cells).

## 4. Shadow (minimal — prefer borders over shadows)

In keeping with the minimalist style, LIMIT shadow usage, favoring thin
borders for separation. Only use shadow when an element genuinely
floats above other content (dropdown, modal, tooltip):

| Token | Tailwind class | Use for |
|---|---|---|
| (default) | `border border-{border-on-white/black}` | card, input, any static content block |
| `shadow-float` | `shadow-md` | dropdown, popover, modal — elements floating above another layer |

Don't use `shadow-lg`, `shadow-xl`, `shadow-2xl` — too heavy for this
minimalist style.

## 5. Typography

| Token | Tailwind class | Use for |
|---|---|---|
| `text-heading-lg` | `text-2xl font-semibold` | page title (h1) |
| `text-heading-md` | `text-lg font-semibold` | section title (h2/h3) |
| `text-body` | `text-base font-normal` | main content |
| `text-body-sm` | `text-sm font-normal` | captions, meta info |
| `text-label` | `text-sm font-medium` | form/input labels |

Only use `font-normal`, `font-medium`, `font-semibold` — no
`font-bold` or `font-light` (avoid overly extreme weight contrast,
keeping the flat, minimalist feel).

## 6. Border width

Always use `border` (Tailwind's default 1px). Don't use `border-2` or
heavier except for the focus state (see `component-styles.md`).
