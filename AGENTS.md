# AGENTS.md

Repository-level rules for AI coding agents. Global rules apply to every task; the TypeScript, HTML template, and styling sections apply to `*.ts`, `*.html`, and `*.css` files respectively.

## Global Rules

### Chat Behavior

- Answer concisely. Drop filler words and hedging.
- No post-task summaries or change reports. Respond with at most one short sentence upon completion, except for the disclosures required below.
- Always state what was not verified and any steps the user must run (e.g. lockfile updates, baseline regeneration), even if that takes more than one sentence.

### Engineering Guards

- Keep Angular components presentation-only; offload business logic to services.
- Prefer composition via content projection or shared directives over deep component hierarchies.
- Never add code comments, JSDoc, or TODOs. Do not reorganize existing imports.
- **Anti-Guessing Guard**: If a task is structurally ambiguous, ask a binary or multiple-choice question before editing. Never guess UI placement or backend contracts.
- Verify third-party APIs (exports, signatures, options) against the installed types in `node_modules` before using them; never rely on memory.

### Markdown Pages & llms.txt

- Pages have a Markdown version at their URL plus `.md`: data pages come from Keeper's `/text` endpoints (`src/server/keeper-text.ts`), the others are converted from their rendered HTML (`src/server/page-markdown.ts`). Never write the text of a page twice.
- When adding or moving a public page, update `src/app/tools/markdown-path.ts` and, for main pages, `src/server/llms-txt.ts`. If a page has interactive controls in `<main>`, add their components to `SKIPPED_SELECTOR` and check the `.md` output.

### Commands & Dependencies

- You may run non-mutating checks: `npm run prettier:check`, `npm run lint`, `npm run build`, `npm run test:ci`, read-only `gh` queries (`gh api` GET requests, `gh pr view`, `gh pr list`), and `npx prettier --write` on files you changed. Run anything else (e.g. `ng serve`, Cypress) only when explicitly requested.
- Never add, remove, or upgrade packages, and never run `npm install`, `uninstall`, or `update`. Ask the user and let them update the lockfile.

### Context & Tool Management

- Read and edit only files explicitly referenced by the task or tagged by the user, unless the user approved a plan for a multi-file change; list those files in the plan. `CHANGELOG.md`, `.agents/changelog.md` and `docs/user-guide/` are always in scope when documenting a user-facing change.
- Do not perform blind repository-wide scans. Use targeted search or symbol lookup only when a missing import, type interface, or dependency blocks immediate execution. Searching `docs/user-guide/` for a changed feature is always allowed.
- Ignore structural config files unless directly required. You are explicitly allowed to inspect `src/app/services/keeper-api.ts` to resolve server endpoints.
- Store plans in `.claude/plans/` with a descriptive kebab-case file name prefixed by the Linear ID from the branch name and stating the plan's subject (e.g. `dev-1045-clerk-posthog-lazy-load-review-fixes.md`); never use random or generated names.
- Save reviews and audit reports in `.claude/reviews/`, never in the repository root.

### Testing

- Keep tests in sync: update existing unit specs and Cypress specs or selectors affected by your change.
- Generate minimal `.spec.ts` files (component creation and core triggers only) when creating a new element or when explicitly requested.
- Never regenerate visual regression baselines locally unless explicitly asked; they are regenerated in CI.
- Put Cypress specs in the folders that the CI shards run: functional specs in `cypress/e2e/functional/auth/`, `http/` or `pages/`, visual specs in `cypress/e2e/visual/desktop/`, `mobile/` or `tablet/`. A spec outside these folders never runs in CI.

### Changelog

- Document every user-facing change (new features, UI/UX improvements, visible fixes, new articles and slides) in `CHANGELOG.md` in the same PR.
- Read `.agents/changelog.md` before editing `CHANGELOG.md`; it defines the sections, entry style and formatting.

### User Guide

- When a change renames, moves, removes or otherwise changes a feature, control, label, limit or rule, search `docs/user-guide/` for it and update the pages that describe it in the same PR, matching their style and fixing links to removed sections.
- Describe new user-facing features in the guide too, on the page that covers their area, as a baseline for the maintainer to polish. Add a new page, linked from `index.md`, only if no page fits.
- Never add, replace or delete the guide's screenshots (`*.webp`) or edit their alt text; list outdated ones, and ones a new feature needs, under Details in the PR description and in your reply.

### Formatting

- Follow the repo's Prettier defaults (`npm run prettier:check`): double quotes, semicolons, trailing commas, 2-space indentation, 80-character lines.

### Commits & Pull Requests

- Commit, amend, push, or rewrite history only when explicitly asked. Before rewriting, check the remote (`git status -sb`) and confirm before any force push.
- Use Conventional Commits with a scope: `<type>(<scope>): <description>`, e.g. `fix(server-listing): keep benchmark state consistent with the URL`.
- Types: `feat`, `fix`, `refactor`, `test`, `chore`, `docs`, `ci`.
- Scope is the affected feature, component, or folder in kebab-case (`auth`, `server-details`, `toasts`, `http`). For tests use `e2e`, `visual-tests`, or the tested feature; for agent rules use `agents`.
- Subject: lowercase, imperative mood, no trailing period, at most 72 characters.
- Add a body only when the change needs context: blank line after the subject, wrapped at 72 characters, explaining what changed and why (bullet lists are fine).
- Linear IDs are tracked via the branch name; add one to the message only when referencing a different issue.
- Order commits so each one builds on its own.
- Open PRs as drafts, and never mark one ready for review. Use `.github/pull_request_template.md` for the PR description. Leave the Summary for the author to write in their own words, and put your own text under Details, marked as AI-generated (e.g. "From AI:"). Tick only the checks that were actually done, and never tick "Read every changed line myself" for the author.
- Title a PR `<Linear ID> <Linear issue title>`, e.g. `DEV-1304 Drop /debug calls from vendor pages`: the ID in uppercase from the branch name, and the title from the Linear issue. Never use a commit subject or the Conventional Commits format as the PR title. If the branch name has no Linear ID or the Linear issue cannot be read, ask for the title.
- **Never add `Co-Authored-By` or any other AI attribution trailer** to commits or PR descriptions, even if older commits contain one.

### Auth (Clerk)

- Clerk runs headless via `@clerk/clerk-js`; never reintroduce `@clerk/ui` or Clerk's prebuilt components.
- Access Clerk only through the `src/app/core/auth` services (`ClerkClient`, `AuthState`, `Profile`); components never import from `@clerk/*`.
- Keep user-facing auth strings in `AUTH_MESSAGES` (`src/app/core/auth/auth.constants.ts`).

## TypeScript Files (`*.ts`)

### Angular 21 & TS Architecture Standards

- Framework: Angular 21 standalone architecture with SSR enabled, using zone-based change detection.
- Name components, services and directives without a type suffix, and name each file after its class in kebab-case (`LandingPage` in `landing-page.ts`, with `landing-page.html`, `.css` and `.spec.ts` alongside). Pipes keep the `Pipe` class suffix; pipe, guard, interceptor and store files use a hyphenated type (`storage-pipe.ts`, `auth-guard.ts`).
- Never use `any`.
- DI & Reactivity: Always use the functional `inject()` API instead of constructor injection. Use Signals for local state in new code, and `computed()` for derived state.
- RxJS Management: Use `takeUntilDestroyed()` within an active injection context when observables are strictly required.

### Effects & Charts

- Prefer `computed()` for derived state; use `effect()` only for side effects such as DOM or Chart.js updates, syncing non-signal APIs, or resetting state.
- Keep `ng2-charts` configurations strongly typed.

### SSR Safety Guardrails

- Ensure SSR safety using browser guards (`isPlatformBrowser`) or the Angular 21 `afterNextRender()` / `afterEveryRender()` hooks.
- Never access global browser primitives (`window`, `document`, `localStorage`) directly in the main component lifecycle execution path without an SSR safety guard.

### Overlays

- Dropdowns use the `[scDropdown]` directive (`src/app/directives/dropdown.ts`); modals use `<sc-modal>` opened through the `ModalDialog` service (`src/app/services/modal-dialog.ts`). Both run on Angular CDK; never reintroduce Flowbite, Popper or hand-rolled show/hide overlays.
- Keep `OVERLAY_DEFAULT_CONFIG` set to `{ usePopover: false }` in `app.config.ts`; the overlay z-index layers depend on it: page dropdowns 45, toasts 50, the sticky header with its menus 55 (`.sc-shell-chrome` in `app.css`, so header menus cover toasts), dialogs 60.

## HTML Templates (`*.html`)

### Angular 21 Template Standards

- Always use modern control flow (`@if`, `@else`, `@for`, `@switch`); never legacy `*ngIf` or `*ngFor` directives.
- For template local variables, use the `@let` syntax (e.g., `@let user = userSignal()`).
- Bind classes and styles with `[class.name]`, `[class]` and `[style]`; never `[ngClass]` or `[ngStyle]`. Object keys in `[class]` must be single class names.
- No static `style=""` attributes; use utilities. Exceptions: Chart.js canvases and the embed snippet strings in `src/app/components/embed-dialog`, which are pasted into third-party sites.

### UI Components & Analytics

- **Icons (@lucide/angular)**: Always use native `<svg>` tags with a lucide directive; never legacy component selectors or inline raw SVGs.
  - _Static example_: `<svg lucideCircleCheck></svg>`
  - _Dynamic example_: `<svg [lucideIcon]="item.icon"></svg>`
  - Icons used by name must be registered in `lucideIcons` (`src/app/lucide-icons.ts`).
  - Brand icons (`github`, `linkedin`, `twitter`, `youtube`) are custom definitions in that file with no static directive; use them by name, e.g. `<svg lucideIcon="github"></svg>`.
- **Analytics**: Always use PostHog autocapture HTML attributes (for example: `data-ph-capture-attribute-sc-event="landing slot machine start"` + context targets like `data-ph-capture-attribute-slot-machine-action="start"`). Avoid manual TS tracking.

## Styling (`*.html`, `*.css`)

- Prefer Tailwind CSS v4 utilities. Mirror nearby design patterns (margins, padding, components) from currently opened or referenced files.
- When extending a component that already has its own stylesheet (e.g. the auth modals' `auth-modal.css`), follow that stylesheet's conventions instead.
- Tailwind CSS v4 is configured in CSS: tokens in `src/styles/theme.css`, the entry and global `@utility` classes in `src/styles/tailwind.css`. There is no `tailwind.config.js`.
- Stylesheets are plain `.css`; never add SCSS. Component stylesheets that use `@apply` or `theme()` start with `@reference "<relative path>/styles/tailwind.css";`.
- Shared classes use the `sc-` prefix with BEM modifiers (`sc-card`, `sc-card--primary`) and live in `src/styles/components/*.css`, imported from `src/styles.css` with `layer(components)`. Layered rules lose to utilities and to unlayered component CSS; only the embedded chart overflow rule in `src/styles.css` is unlayered on purpose. Page-specific `innerHTML` styles (e.g. `src/styles/prose.css`) load through the pages' `styleUrls`, not the global stylesheet.
- Colors come from theme tokens (utilities or `var(--color-*)`). Never add hex or `rgb()` literals outside `src/styles/theme.css` and `src/app/components/charts/shared/chart-colors.constants.ts`, except inside data-URI SVG images, which cannot read CSS variables; add new colors as OKLCH tokens in `theme.css`.
- Use Tailwind's default breakpoints (`sm` to `2xl`) mobile-first, through variants or `@media (width >= theme(--breakpoint-*))`; never raw pixel media queries or custom `--breakpoint-*` tokens.
- Handle responsive sizing and layout in CSS, not with script viewport checks (`matchMedia`, breakpoint signals). When a component input differs per breakpoint, render both variants and toggle them with `hidden`/`sm:flex`-style utilities.
- Use `::ng-deep` only for third-party markup (e.g. SurveyJS) and `innerHTML` content. Style child components through inputs, host classes or shared classes, and do not add `ViewEncapsulation.None`.
- There is no dark mode; never add `dark:` variants.
