---
name: ui-no-slop
description: Designs interfaces from scratch, or audits and improves existing ones, so they are easy to use and don't look AI-generated. Sets a product-specific direction, walks through the UX, applies interaction and accessibility rules, runs ordered passes and ends with a final check. Use when creating screens, mockups or design tokens, or when reviewing a UI or a frontend PR.
---

# UI without slop

This skill designs and builds web and mobile interfaces that look made for their product,
not like the generic template a model tends to produce. It has two modes that share the
same direction and the same final check:

- **CREATE mode**: a new screen or system, from scratch.
- **REVIEW mode**: an existing screen (code, screenshot, URL or Figma frame) to audit and
  improve.

It works on its own or inside the project workflow (see "Integration with the project
workflow" at the end). It doesn't depend on any paid tool. By default everything lives in
the repo (`docs/ui/` and the code), and Figma is optional.

Credits: the audit, direction and passes process is adapted from *unslop* by Damir
Sokolovsky (@heydamir), licensed CC BY 4.0 (https://github.com/heydamir/unslop). This
credit must stay in any copy or adaptation of this skill. The interaction rules in
`references/interaction.md` adapt Vercel's *Web Interface Guidelines* (MIT).

## Setup: optional integrations

At the start, check whether the project already declares its integrations, in the `ui`
block of its `CLAUDE.md` (created by `project-kickoff`). If it doesn't, ask once and write
the answer there:

```yaml
ui:
  figma: <true|false>      # default: false
  figma_url: <link or empty>
```

**Figma off**: the direction, tokens and mockups live in `docs/ui/` and in the code.
Mockups are static HTML that opens in a browser. This option works for anyone, with no
quotas.

**Figma on**: the repo stays the source of truth. Figma is used for three things only:
1. **Read** an existing design system or existing designs (from a client or the team) as
   input for step 1 and for REVIEW mode.
2. **Sync** the tokens in `docs/ui/tokens/` as Figma variables, so design and code share
   values.
3. **Show** approved mockups to people who don't read code.

Figma rules, because calls to its MCP server have quotas by plan and seat (very low on
Starter, View or Collab):
- At the start of the session, run `whoami` (it costs no quota) to confirm the plan and
  seat. If the file belongs to a Starter team, warn the developer that Starter limits apply.
- Don't iterate in Figma. Iterate in HTML and code, and take only approved versions to
  Figma.
- Read specific nodes or frames, never the whole file. Save what you read in `docs/ui/` so
  you don't have to request it again.
- If the quota runs out, continue as if Figma were off, don't block the work, and note what
  still needs syncing.

## Optional companion skills

If the developer has them installed, they go deeper than this skill on one topic. Nothing
here depends on them. Load one only when the work needs it, never by default. The project's
direction, tokens and `docs/ui/interaction.md` win over whatever they say.

- **Motion and gestures** (`emil` plugin, by Emil Kowalski): `emil:animate-expo` for React
  Native and Expo, `emil:emil-design-eng` for the web. Only when the screen has an animation
  or a gesture that passes the questions in pass 9.
- **Marketing sites** (`taste-skill` plugin): `taste-skill:design-taste-frontend` for landing
  pages and portfolios, only if the developer asks for it. Not for apps. Give it the direction
  from step 2 instead of letting it choose one, and drop its section quota if the content
  doesn't fill it. While active, it runs its own check at the end of each response.

## Core principle

Generic UI isn't fixed with a list of bans. It's fixed with a **direction drawn from the
real product**: who uses it, for what, with what content. Removing gradients and adding
glass, neon or bento grids just swaps one kind of slop for another. Before choosing any
color or font, ask: does this decision come from the product or from a trend?

**Template test** (always applied at the end): replace the product's name with any other
product's name. If the screen still "works", the direction is weak. Push it further.

## Step 1: context (both modes)

Gather, without making anything up:

- What the product does and for whom, in one plain sentence.
- The user's main task on this screen and what they must be able to do in under 10 seconds.
- Real content: data, texts, typical amounts and edge cases (long names, empty lists, large
  numbers).
- Constraints: stack, existing design system, brand, accessibility, languages (RTL, CJK),
  devices.

If the project already has documentation from `project-kickoff` (charter, requirements,
domain), read it first instead of asking.

## Step 2: direction (five lines, both modes)

Write the direction and show it to the developer **before** building or editing. Wait for
their OK unless they already said to go ahead.

1. **Product**: what it does and for whom, in one sentence with no marketing adjectives.
2. **Character**: two or three concrete words. Banned: clean, modern, elegant, minimal,
   premium, sleek. Look for words that only fit this product (for example "workshop",
   "ledger", "counter").
3. **World**: the place or material the product belongs to. It sets the tint of the
   neutrals, the accent and any visual.
4. **Moments**: one or two places where rich color or detail is allowed (a key chart, an
   object, a success state). Everything else stays quiet.
5. **Signature**: one small, recognizable detail, used consistently.

In CREATE mode, the direction is saved in `docs/ui/direction.md` so every frontend agent
uses it.

---

## CREATE mode

### 3C. Structure before aesthetics

1. List the screens and, for each one, the main task, the primary action (only one) and
   the secondary one. Save it in `docs/ui/screens.md`.
2. Define the flow: how the user enters, how they leave, how they recover from an error.
3. Design **every state** of each view: loading, empty, error, partial, success, disabled
   and no permission. A design that only shows the happy path isn't finished.
4. Define responsive behavior: what changes between widths and between mouse and touch,
   not only what stacks.
5. Build a mockup or wireframe in static HTML (`docs/ui/mockups/`).
6. Run the UX walkthrough on it (`references/interaction.md` §1), fix what it finds and
   show the developer the result with the problems found. Get their approval before moving
   on to components. With Figma on, take only the approved mockup to Figma.
7. Save in `docs/ui/interaction.md` the interaction rules that apply to the platform.

### 4C. Tokens from the start

Define the tokens before writing components, following the rules of the passes (common
section below): spacing scale, tinted neutral ramp, text roles, accent, radii, typography,
motion curve. Save them in `docs/ui/tokens/` in a format the stack consumes (CSS variables,
Tailwind config or JSON). Components use only tokens, never one-off values. With Figma on,
sync them as Figma variables.

### 5C. Build

Build with real or realistic content (never "Lorem ipsum", "John Doe" or "+99% growth").
Apply the passes and the interaction rules while building, not afterwards.

### 6C. Final check

Run the REVIEW mode audit on what you just built, as if someone else had made it. When
possible, do it in a separate context (the reviewer agent) so the work doesn't grade
itself.

---

## REVIEW mode

### 3R. Audit

Input: code, a screenshot, a URL or, with Figma on, a specific Figma frame. Before touching
anything, list every sign found, one per line, with its location (file and line, or area of
the screen). Check at least:

**Color and surface**
- Hue gradients (purple to blue, pink to orange), gradient text, glows, colored shadows,
  glossy blobs.
- More than one accent competing; text contrast below 4.5:1.
- Thick or colored borders where a thin line would do.

**Typography**
- Uppercase labels with wide tracking; italics for no reason; serif and sans mixed in
  headings for decoration.
- Too many weights (300 to 800); numbers without tabular figures in tables or metrics.

**Icons and decoration**
- Emoji used as icons or labels; icons from several sets, sizes or stroke widths.
- "New ✨", "Beta" or "Pro" badges with no real function; blinking colored status dots.

**Copy**
- Greetings, exclamation marks, hype words ("powerful", "revolutionary", "effortless"),
  claims that can't be verified.
- Generic headlines that would fit any product; long labels; Title Case where the
  language doesn't use it.

**Layout and detail**
- Everything wrapped in cards even when it isn't a collection; all cards the same size by
  default.
- Irregular spacing or one-off values; misaligned columns; a hero with dead space.
- Invented metrics, filler charts, several charts with no hierarchy.
- Inconsistent nested radii; loud active or focus states.

**Motion**
- Looping animations, bounces, pulsing elements, animated layouts, staggered
  "fade up" on everything.

**UX (what a visual audit tends to miss)**
- Missing states: empty, error, loading, no permission.
- An ambiguous or duplicated primary action; destructive actions without confirmation or
  undo.
- Invisible keyboard focus, touch targets under 44px, fields without a label, errors that
  don't say how to fix them.
- Real content that breaks the design: long texts, large numbers, empty or huge lists.
- The rules in `references/interaction.md` §2 and, on the web, §3. If the main task feels
  long or confusing, also the walkthrough in §1. From a screenshot, say which rules
  couldn't be checked.

### 4R. Diagnosis

- **Heavy slop**: many signs across color, type, icons and copy. Run the full direction
  (step 2) and the nine passes.
- **Light slop**: mostly designed, with a few signs. Use polish mode: fix only what the
  audit found and keep the existing brand, palette, type and layout.
- **No slop**: say so. Offer at most two or three refinements with exact values and change
  nothing without permission.

### 5R. Apply the passes

Follow the common passes in order. Rules for REVIEW mode:
- Don't rename the product or change its features, content or section order.
- Don't invent features, figures or testimonials.
- Logos with slop are redrawn flat, with no gradient or gloss.

---

## Common passes

Run them in order. Finish each one across the whole screen before starting the next.

1. **Spacing**: 4px grid; equal things get equal sizes; group with space, not boxes;
   aligned columns; navigation rows of 32 to 36px; no one-off values.
2. **Color**: one neutral ramp tinted by the "world"; three text roles (primary,
   secondary, muted); a single accent, used sparingly, with contrast of 4.5:1 or more; no
   hue gradients, glows, colored shadows or blobs; borders as quiet hairlines.
3. **Icons**: every emoji becomes a line icon from a single set, with one size and stroke
   width, colored by text role.
4. **Copy**: plain, specific headlines; no exclamation marks, greetings or hype; short
   labels; sentence case; no trailing period on short strings; badges removed unless they
   do something.
5. **Typography**: one family for the interface and at most one partner, with a reason;
   weights from 400 to 600; no decorative italics; tabular numbers in a single format.
6. **Layout**: in apps, real proportions of use; in landing pages, a hero with a scene or an
   asymmetric split, one primary action and one secondary; cards only for real collections,
   with sizes that vary with the content.
7. **Details**: nested radii (inner radius = outer radius − padding); quiet counters;
   shortcuts shown as keycaps; one main chart with a clear hierarchy; active and focus
   states that are visible but calm.
8. **Visuals**: remove filler; the hero gets a real visual or a product preview; apps
   rarely need generated images. If an image tool is used, show the prompt and ask before
   each paid generation.
9. **Motion**: before animating, answer two questions. How often is it seen? Something used
   many times a day (tabs, typing, frequent toggles) isn't animated. What is it for? Feedback,
   showing where something came from, or making a change of state clear; if there is no
   answer, don't animate it. Then: remove loops, decorative bounces and animated layouts; a
   single easing curve; at most one entrance on load; respect `prefers-reduced-motion`.

Rule for every pass: don't replace removed decoration with another trend (glassmorphism,
neon, bento, beige with serif and italics). That is slop too.

---

## Final checklist (both modes)

Render the screen or take a screenshot and compare it with the audit and the direction:

- [ ] Follows the five-line direction.
- [ ] 4px scale, no one-off values.
- [ ] One neutral ramp and one accent; AA contrast.
- [ ] No gradient text, glows or blobs.
- [ ] No emoji; a single icon set.
- [ ] No tracked uppercase labels or exclamation marks.
- [ ] Tabular numbers; nested radii.
- [ ] Every state designed (loading, empty, error, partial, success, disabled, no
      permission).
- [ ] UX walkthrough done: the main task has no step that can't be justified.
- [ ] No interaction rule broken that stops the task, loses data or leaves anyone out
      (`references/interaction.md` §4).
- [ ] Responsive behavior and keyboard navigation checked.
- [ ] Real content, no invented figures or names.
- [ ] No looping motion.
- [ ] **Template test** passed: with another product's name, the screen no longer fits.

## Report

Deliver: the direction (five lines), the initial audit (in REVIEW mode), a few lines per
pass with what changed, the checklist items that fail and why, and the image prompts used,
if any. In a PR, the report goes in the description and each pass can be its own small
commit.

---

## Integration with the project workflow

Structure in the repo (created by `project-kickoff`, or by this skill the first time):

```
docs/ui/
  direction.md      the five lines
  screens.md        screens, main task, primary action, states, UX walkthrough
  interaction.md    interaction rules that apply to the platform
  tokens/           tokens in the stack's format
  mockups/          approved static HTML
```

**`project-kickoff`** (planning, before any code)
- After requirements and domain, run CREATE mode up to 4C: direction, screens with their
  states, approved mockups and tokens. This is phase 5 of that skill.
- Approved mockups are a prerequisite for the frontend packages in the WBS.
- The frontend repo's `CLAUDE.md` gets the `ui` block, the path to `docs/ui/` and the rule
  that every component uses tokens.

**`project-development`** (execution)
- The tester adds criteria and tests for the states in 3C (empty, error, loading, no
  permission), not only the happy path.
- The implementer builds following 5C and applies the passes while building.
- In gate B, the reviewer runs the 3R audit and the final checklist on every diff that
  touches UI. A failing checklist item is a `blocks` finding.
- Where possible, the CI covers what can be automated: lint for values outside the tokens,
  AA contrast and basic accessibility (for example axe).

**`project-audit`** (closing)
- Run REVIEW mode on the main screens, in a session that didn't take part in development,
  and add the findings to the report, template test included.
