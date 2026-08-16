#!/usr/bin/env node

/**
 * create-minimalist-app
 *
 * One-command setup: scaffolds a Next.js (App Router + TypeScript)
 * project with Tailwind CSS, then copies the minimalist-frontend-design
 * skill into the right place — so the skill is ready to use immediately.
 *
 * This script is run manually, ONCE, by the user. It is intentionally
 * separate from SKILL.md — the AI agent never runs this itself. This
 * keeps skill invocations (page-by-page design work) free of install
 * output, which would otherwise waste tokens on every run.
 *
 * Usage:
 *   npx create-minimalist-app my-project
 */

const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const projectName = process.argv[2];

if (!projectName) {
  console.error("Usage: npx create-minimalist-app <project-name>");
  process.exit(1);
}

const projectPath = path.resolve(process.cwd(), projectName);

if (fs.existsSync(projectPath)) {
  console.error(`Error: "${projectName}" already exists in this directory.`);
  process.exit(1);
}

function run(command, cwd) {
  console.log(`\n> ${command}`);
  execSync(command, { cwd, stdio: "inherit" });
}

// Step 1 — Scaffold Next.js with the exact flags this skill requires:
// App Router, TypeScript, Tailwind CSS. --yes skips the interactive
// prompts since we already know the answers we want.
console.log(`\nCreating Next.js project "${projectName}" (App Router + TypeScript + Tailwind)...`);
run(
  [
    "npx --yes create-next-app@latest",
    projectName,
    "--typescript",
    "--tailwind",
    "--app",
    "--eslint",
    "--no-src-dir",
    "--import-alias \"@/*\"",
    "--use-npm",
  ].join(" "),
  process.cwd()
);

// Step 2 — Copy the skill into the project's local skill folder so
// Claude Code picks it up automatically for this project.
const skillSourceDir = path.join(__dirname, "..", "skill", "minimalist-frontend-design");
const skillDestDir = path.join(projectPath, ".claude", "skills", "minimalist-frontend-design");

console.log(`\nInstalling the minimalist-frontend-design skill into the project...`);

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

if (fs.existsSync(skillSourceDir)) {
  copyDir(skillSourceDir, skillDestDir);
  console.log(`Skill installed at: .claude/skills/minimalist-frontend-design/`);
} else {
  console.warn(
    `Warning: skill source not found at ${skillSourceDir}. ` +
    `You'll need to copy the skill folder into .claude/skills/ manually.`
  );
}

// Step 3 — Done. Print next steps.
console.log(`
Done! Your project is ready.

  cd ${projectName}
  claude

The minimalist-frontend-design skill is already installed for this
project. Tailwind CSS is configured — nothing left to set up.

Next, tell Claude Code which page to design, along with your theme
(light/dark) and accent color, e.g.:

  "Design the login page. Theme: light, accent: #EA580C"
`);
