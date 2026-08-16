# Component Styles — Fixed code standards

Every component of the types below MUST follow the exact class
structure here. This is a translation of common minimalist design
PRINCIPLES seen in clean, professional products — not a copy of
specific values from any real product. `{accent}`, `{bg}`, `{text}`,
`{border}` are placeholders — substitute the real tokens read from that
project's `design-rules.md`.

## 1. Button — Primary

```tsx
<button
  className="
    inline-flex items-center justify-center
    rounded-lg px-4 py-2
    bg-{accent} text-{accent-contrast-text}
    text-sm font-medium
    transition-opacity duration-150
    hover:opacity-90 active:opacity-80
    disabled:opacity-40 disabled:cursor-not-allowed
    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-{accent} focus-visible:ring-offset-2
  "
>
  Label
</button>
```

`{accent-contrast-text}` = white or black, whichever passes the
contrast check with the accent by a wider margin (per
`contrast-rules.md`).

## 2. Button — Secondary (outlined, no fill)

```tsx
<button
  className="
    inline-flex items-center justify-center
    rounded-lg px-4 py-2
    border border-{border}
    text-{text} text-sm font-medium
    transition-opacity duration-150
    hover:opacity-70 active:opacity-50
    disabled:opacity-40 disabled:cursor-not-allowed
  "
>
  Label
</button>
```

## 3. Card

```tsx
<div
  className="
    rounded-xl border border-{border}
    bg-{bg} p-6
  "
>
  {children}
</div>
```

Don't add shadow to a default card — border-only separation (per
`design-tokens.md` section 4).

## 4. Input

```tsx
<input
  className="
    w-full rounded-md px-4 py-2
    border border-{border}
    bg-{bg} text-{text} text-base
    placeholder:text-{text-muted}
    transition-colors duration-150
    focus:outline-none focus:ring-2 focus:ring-{accent} focus:border-{accent}
  "
/>
```

## 5. Badge / Chip

```tsx
<span
  className="
    inline-flex items-center
    rounded-md px-2 py-1
    bg-{accent}/10 text-{accent}
    text-sm font-medium
  "
>
  Label
</span>
```

Use `/10` (10% opacity) for the badge background — keeps the accent as
a light touch, not overpowering the main content, in keeping with the
minimalist style.

## 6. Shared rules for ALL interactive components

- Transitions ONLY use `transition-opacity` or `transition-colors`, at
  a fixed `duration-150`. No transform/scale transitions (avoid a
  "bouncy" feel that doesn't fit the minimalist style).
- Hover always reduces opacity: `hover:opacity-90` (subtle) or
  `hover:opacity-70` (more pronounced, for secondary elements like
  secondary buttons or icon buttons).
- Active/click always reduces opacity FURTHER than hover, by roughly
  10-20% more.
- Any element that can be interacted with (button, input, link acting
  as a button) MUST have `disabled:opacity-40 disabled:cursor-not-allowed`
  if it can be disabled.
- Any component needing `onClick`, `useState`, or any other hook MUST
  add `"use client"` at the top of the file (see SKILL.md's Next.js
  section).

## 7. Before creating a new component

You MUST check `design-progress.md` and scan the component directory
(path recorded in `design-rules.md`, defaults to `components/ui/`) to
see whether a component of the same type already exists. If it does,
import and reuse it — do NOT create a new one, even if the current
page "seems" to need a slightly different variant. In that case, add
an optional `variant` prop to the existing component instead of
duplicating it.
