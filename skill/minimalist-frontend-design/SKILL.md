---
name: minimalist-frontend-design
description: Designs and generates frontend code in a minimalist style (clean, simple, professional) using Next.js App Router + TypeScript + Tailwind CSS. Use when the user asks to design/build/edit a single page or screen for a web app, create UI components (button, card, form, layout...), or mentions "design a page", "build UI", "create the interface", "design screen". Do NOT use for designing in Figma, writing plain CSS instead of Tailwind, or any framework other than Next.js/React.
---

# Minimalist Frontend Design

A skill for designing frontend UI in a minimalist style, generating
Next.js (App Router) + TypeScript + Tailwind CSS code, optimized to
stay consistent and token-efficient across many pages in the same
project.

## Scope (read before doing anything)

- ONLY generate code directly (no design step through Figma or any
  external tool).
- ONLY use Next.js App Router + TypeScript + Tailwind CSS. No plain
  CSS, no Tailwind via CDN, no other framework.
- DO NOT install or configure anything (no running `npm install`, no
  creating/editing `tailwind.config.js`, `next.config.js`, etc.).
  Assume Tailwind is already set up in the project. If there's no sign
  Tailwind is installed (no `tailwind.config.*` and no Tailwind import
  in the base CSS), STOP and tell the user — do not install it
  yourself.
- EACH RUN DESIGNS EXACTLY ONE PAGE/SCREEN. If the user asks for the
  whole app or multiple pages at once, ask which page to start with.
- DO NOT decide component placement/layout yourself if the user has
  already supplied a separate layout file (see "Layout input" below).
  If none is supplied, design a reasonable layout using ordinary UI
  judgment.

## Required workflow (follow in order)

### Step 1 — Resolve required input (theme + accent)

Before designing any page in a project, you need both:
- **Theme**: light or dark
- **Accent color**: one specific color (hex)

Check in this order:
1. Read `design-rules.md` at the project root (see Step 2) — if it
   already exists and records theme + accent, use it. Do NOT ask
   again.
2. If the file doesn't exist yet, check whether the user's current
   message already states theme + accent — if so, use that.
3. If neither is available, STOP and ask the user for both values
   before doing anything else. Do not guess or pick on your own.

Layout/component placement: do NOT ask about this here. If the user
has a separate layout file (from their own layout tool), they'll
provide it — if not, design a reasonable layout in Step 4.

### Step 2 — Read / initialize the project rules file (`design-rules.md`)

Lives at the project root. ONE FILE PER PROJECT — check whether it
exists before creating a new one.

- If it EXISTS: read it to get theme, accent (already contrast-
  checked), and the component library path. This is the single source
  of truth for the whole project — don't modify these values yourself
  unless the user asks to change them.
- If it DOES NOT EXIST: once you have theme + accent from Step 1,
  check the accent's contrast per `references/contrast-rules.md`,
  auto-adjust if needed, then create the file using the template under
  "State file format" below.

### Step 3 — Read / initialize the progress file (`design-progress.md`)

Also lives at the project root. ONE FILE PER PROJECT.

- If it EXISTS: read it to see which pages are already designed and
  which components already exist (name + path + short prop
  description) — reuse them, don't regenerate.
- If it DOES NOT EXIST: create it with empty "Pages designed" and
  "Components available" sections.

### Step 4 — Design the requested page

- Identify the specific page/screen to build (ask if the user hasn't
  been specific).
- For EACH component the page needs: check `design-progress.md` to see
  if it already exists (per rule 7 in `references/component-styles.md`).
  - Exists → import it from its recorded path, reuse as-is or add a
    `variant` prop if a small variation is needed.
  - Doesn't exist → create it following `references/component-styles.md`,
    save it to the component library path recorded in
    `design-rules.md` (defaults to `components/ui/` if the project has
    no other convention).
- Apply the tokens in `references/design-tokens.md` for spacing,
  radius, shadow, typography.
- Mobile-first responsive is mandatory: write the default classes for
  mobile first, then use `sm: md: lg: xl:` prefixes to scale up —
  Tailwind's default breakpoints only, never custom ones.
- Server Component by default; only add `"use client"` at the top of a
  file for components that actually need `onClick`, `useState`, or
  another hook (i.e. interactive components like buttons or inputs
  with hover/focus behavior).

### Step 5 — Self-check before finishing

Before reporting the page as done, verify:
- [ ] Every color comes from a defined token — no hand-written hex
      values other than the contrast-checked accent
- [ ] Every interactive element has hover/active/disabled/focus states
      per `references/component-styles.md` section 6
- [ ] Responsive behavior covers at least 3 breakpoints: mobile
      (default), md, lg
- [ ] Any reusable component was actually reused, not duplicated
- [ ] `"use client"` only appears where actually needed, not applied
      everywhere

### Step 6 — Update the progress file, then stop

- Update `design-progress.md`: add the page just built, add any new
  component to the list, log any color adjustment (from Step 2).
  Follow the compression format below.
- Give the user a short report: page done, which components were
  created vs. reused.
- STOP — ask the user whether to continue with another page. Do NOT
  automatically move on to the next page.

## State file format (applies to BOTH `design-rules.md` AND `design-progress.md`)

Both files must follow a COMPRESSED format — short, structured, and
fast to re-read — never a log or an essay:

1. **Filter**: record only the final value, never the reasoning behind
   it.
2. **Group**: group same-type entries into one table/list, not spread
   across paragraphs.
3. **Truncate**: for an existing component, record only name + path +
   a one-line prop description — never paste the code itself.
4. **Deduplicate**: before adding a new entry (color, font, component),
   check whether an equivalent value already exists; reuse it instead
   of adding a duplicate.

### `design-rules.md` template

```markdown
# Design Rules — [project name]

theme: light | dark
accent: #EA580C (source: #FDBA74, auto-darkened 15%, meets 4.5:1 on white)
component-path: components/ui/
```

### `design-progress.md` template

```markdown
# Design Progress — [project name]

## Pages designed
| Page | Path | Components used |
|---|---|---|
| Login | app/login/page.tsx | Button, Input, Card |
| Dashboard | app/dashboard/page.tsx | Button, Card, Badge |

## Components available
| Component | Path | Main props |
|---|---|---|
| Button | components/ui/Button.tsx | variant: primary/secondary, disabled |
| Card | components/ui/Card.tsx | children |
| Input | components/ui/Input.tsx | placeholder, error |
```

## Reference docs (read when needed)

- `references/design-tokens.md` — fixed foundation colors, spacing,
  radius, shadow, and typography for the whole skill.
- `references/contrast-rules.md` — WCAG contrast ratio formula and the
  accent auto-adjustment procedure.
- `references/component-styles.md` — concrete Tailwind class standards
  for each component type (button, card, input, badge) and the shared
  hover/active/disabled/focus rules.
