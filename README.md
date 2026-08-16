One-command scaffolding for a Next.js (App Router + TypeScript) project
with Tailwind CSS pre-configured and the **minimalist-frontend-design**
Claude Code skill pre-installed.

This repo has two separate parts:

- **`bin/create-minimalist-app.js`** — a CLI tool you run once, by hand,
  to set up a new project. It is NOT a skill and is never invoked by
  the AI.
- **`skill/minimalist-frontend-design/`** — the actual Agent Skill
  (`SKILL.md` + reference docs) that Claude reads and follows when
  designing pages. The CLI just copies this into place.

---

## Prerequisites

- Node.js 18 or later (`node --version`)
- Claude Code installed
- An npm account, only if you want to publish and use this via `npx`
  (see Option A below). Not required for local use (Option B).

---

## Part A — Install the CLI (one-time)

### Option A: Publish to npm (recommended for long-term use)

```bash
unzip create-minimalist-app-complete.zip
cd create-minimalist-app

npm login
npm publish
```

> If the package name `create-minimalist-app` is already taken on npm,
> rename it in `package.json` first (e.g. `create-my-minimalist-app`).

Once published, run from anywhere:

```bash
npx create-minimalist-app my-app
```

### Option B: Use it locally, no publishing needed

```bash
unzip create-minimalist-app-complete.zip
cd create-minimalist-app
npm link
```

This registers `create-minimalist-app` as a command on your machine:

```bash
create-minimalist-app my-app
```

---

## Part B — Scaffold a new project

```bash
npx create-minimalist-app my-app
# or, if you used npm link:
create-minimalist-app my-app
```

This single command will:

1. Run `create-next-app` with App Router + TypeScript + Tailwind CSS
2. Copy the skill into `my-app/.claude/skills/minimalist-frontend-design/`
3. Print next-step instructions

Takes about 30 seconds to a minute depending on your connection (it
downloads Next.js and Tailwind from npm).

---

## Part C — Start designing with Claude Code

```bash
cd my-app
claude
```

Give your first request with **theme and accent color included**, so
Claude doesn't need to ask:

```
Design the login page for this project.
Theme: light
Accent color: #EA580C
```

### What happens next (per the skill's workflow)

1. Claude reads `design-rules.md` — doesn't exist yet (first run) → uses
   the theme/accent you gave, runs a WCAG contrast check, auto-adjusts
   if needed, and creates this file at the project root.
2. Reads `design-progress.md` — doesn't exist yet → creates it empty.
3. Designs the login page: creates `app/login/page.tsx` and any needed
   components (Button, Input, Card) under `components/ui/`.
4. Self-checks contrast, responsiveness, hover/focus states, etc.
5. Updates `design-progress.md` with the new page and components.
6. Stops and asks whether you want to design another page.

### Designing the next page

```
Design the dashboard page.
```

No need to repeat theme/accent — the skill reads it from
`design-rules.md`. If the dashboard needs a Button or Card already
created earlier, Claude reuses it instead of creating a new one.

---

## Part D — Check what was generated

```bash
cat design-rules.md          # theme + accent locked in for this project
cat design-progress.md       # pages designed + components available
ls components/ui/            # the actual component code
```

---

## Notes and troubleshooting

- **Forgot to give theme/accent on the first request?** Claude will
  stop and ask before doing anything else — this is expected behavior,
  not a bug.
- **Want to change the accent color later?** Say so explicitly (e.g.
  "change the accent to #xxxxxx"). The skill won't ask again or change
  it silently on its own — this keeps token usage low across many
  pages.
- **Claude says "Tailwind not found"?** You're running the skill in a
  project that wasn't created with `create-minimalist-app` (e.g. an
  existing project). Either install Tailwind in that project yourself
  first, or make sure it's already configured before installing the
  skill (see below).
- **Adding the skill to an existing project that already has
  Tailwind** (no CLI needed):
  ```bash
  cp -r create-minimalist-app/skill/minimalist-frontend-design \
        my-existing-project/.claude/skills/
  ```

---

## Package contents

```
create-minimalist-app/
├── package.json
├── bin/
│   └── create-minimalist-app.js       CLI: scaffold + install skill
└── skill/
    └── minimalist-frontend-design/
        ├── SKILL.md                   main skill workflow
        └── references/
            ├── design-tokens.md       fixed colors, spacing, radius, type
            ├── contrast-rules.md      WCAG contrast formula + auto-fix
            └── component-styles.md    Tailwind class standards per component
```
