# Conventions

How components and their docs are written in this repo. Follow these exactly.

## Copy style

- No em dashes anywhere: descriptions, prop tables, interaction text, code comments. Use a comma, colon, or semicolon instead.
- Short sentences. User-focused. No filler.
- Every number in the docs must match the code. Check the constants before writing one.

## Component entries in lib/components.ts

Each section has one job. Never repeat a fact across sections.

- `description`: one sentence saying what the component is. Never how it works.
- `interaction`: what the user can do and see, in a few short sentences. No implementation details, no prop explanations.
- `props`: one or two short sentences each. What it controls, plus the default behavior if it matters. Prop details live here and nowhere else.
- `usage`: a minimal runnable example. Comments only where something is non-obvious.

## Component code

- Comments are short lowercase one-liners, only where the code is non-obvious. No JSDoc narration.
- Shipped components in `components/ui/*` follow shadcn hygiene: `cn()` merged with a `className` prop, remaining props spread onto the root, `data-slot` on the root element.
- Interactive components honor `prefers-reduced-motion`.

## Visual baseline

Every new or redesigned component meets these rules. They come from the WorldStreet token audit; values and reasons are in `tokens/README.md`. ESLint and `npm run tokens:check` enforce most of them.

**Style: airy and cardless.** Generous, intentional whitespace. Space and type group content; boxes and fills don't.

Tokens, not values:

- Use the token classes for color, type, spacing, size, radius and borders. No raw colors, arbitrary values (`p-[13px]`, `text-[15px]`), or Tailwind defaults outside the scale.
- Everything sits on the 8px grid with 4px half-steps. Spacing and size steps follow the scale rules in `tokens/README.md`.

Spacing:

- Name the job with a role: `px-control-x*` on controls, `gap-icon-gap` between icon and label, `gap-stack-*` between items and groups, `p-card` / `p-card-sm` in cards, `py-section` and `px-gutter` on pages.
- Proximity: each level of grouping is at least 1.5× the level inside it (`stack-xs` 4 → `stack-sm` 12 → `stack-grid` 16 → `stack-md` 24 → `section` 64). Repeated items (product grids, carousels, tiles) are `stack-grid` apart, and their heading is `stack-md` away. Use the `Stack` component (`<Stack gap="grid">`), nesting from the inside out with growing gaps.
- A pill's horizontal padding is at least half its height: 16px on a 32px control, 20px on 40px, 24px on 48px.
- Rows with a fixed height (nav links, menu items, list rows) take it from `h-control-*` and pad only the sides; don't size them with vertical padding.

Size:

- Buttons, inputs, selects and icon buttons use `h-control-*` / `size-control-*`; a button and an input of the same size share one height.
- Icons use `size-icon-*`, picked by the text beside them (its line height), and are never under 20px. Marks inside a control (carets, ×, checks, badge marks) use `size-glyph-*` (12 or 16px). Avatars use `size-avatar-*`, dots `size-indicator-*`.

Icons:

- One library: Phosphor, imported from `@phosphor-icons/react/ssr`. No other icon set, no one-off SVGs for something Phosphor has.
- Every icon sets `weight`. Objects are `duotone` (the default look); glyphs with no inner area (carets, ×, check, plus, arrows, dots) are `regular`; the selected or on state is `fill`.
- Glyph sizes are never `duotone`; 12px glyphs are `bold` (Regular would draw a 0.75px stroke). `light` only on the marketing surface at 32px and up (`size-icon-lg` and larger). Never `thin`, never `strokeWidth`.
- Icons use `currentColor` from text tokens; don't recolor the Duotone layer. `npm run tokens:check` enforces the library, weight and size rules.
- Every target is at least 24 × 24px; small controls grow to 44px on touch automatically. Only links inside a sentence are exempt.
- Tooltips have 12px sides and 8px top and bottom (32px for one line), `rounded-panel`, the inverted fill (`bg-fg`, `text-canvas`) and sit 8px from their trigger.
- Checkboxes and radios are 20px, the line height of the label beside them, with no fill until checked; `Label` puts 12px (`gap-stack-sm`) between them. Nested options indent 32px (`pl-8`) so their text lines up under the parent's.

Shape:

- Buttons with a label, default tabs and segmented controls are pills (`rounded-pill`). Icon buttons, inputs, selects and textareas are `rounded-control`. Line tabs have no radius.
- Menus and popovers are `rounded-panel`, cards `rounded-card`, dialogs and sheets `rounded-dialog`.
- A child in its parent's corner gets the outer radius minus the inset, never under 4px.

Borders and surfaces:

- Widths are 1px (`border`) or 2px (`border-2`, for selection) only.
- Pick the lightest border the job allows: `border-line-subtle` (or plain `border`) for cards and dividers; `border-line` for outline buttons and chips; `border-line-control` (3:1) only for inputs, textareas, selects, checkboxes and radios.
- Cards and panels in the page flow have no fill: outline only. Fields and chips have no fill either.
- Media cards in a collection (product grids) go further and drop the outline: the rounded image tile gives the card its shape and space groups it (`ProductCard appearance="plain"`, the default). Their grid uses more space between rows than columns: `gap-x-stack-grid gap-y-stack-lg`. Rows (horizontal cards) and lone cards keep the outline.
- Floating layers (popover, menu, dropdown, dialog, sheet, drawer, toast, tooltip) keep `bg-popover` / `bg-surface-elevated`.
- Gold (`default`) is the one primary action per view. An action or control that must not be gold uses the neutral accent: the `inverse` Button and Split Button variant, or `bg-inverse-solid` / `text-inverse-on-solid`.
- A fill marks state or emphasis only: a selected card, a callout, code. The brand tint (`bg-brand-bg-subtle`) is for state (selected, current, checked), never hover.
- Hover is gray and steps up from its surface: `hover:bg-surface-hover` on the page and cards; `hover:bg-surface-strong` / `data-[highlighted]:bg-surface-strong` inside menus, selects, sheets and popovers (`surface-hover` equals the elevated surface in dark). Hover text goes to `text-fg`, not gold. `npm run tokens` checks this.
- Don't put a bordered card inside another; inside a card, group with spacing and subtle dividers.

Shadows:

- Only floating layers cast one: `shadow-raised` (thumbs, selected segment or tab), `shadow-overlay` (menus, popovers, toasts, floating bars), `shadow-modal` (dialogs, sheets, drawers). Squircles use `drop-shadow-overlay` / `drop-shadow-modal`.
- A floating layer keeps its surface and a `line-subtle` edge. Tooltips have no shadow. No glows, hover lift or borders drawn as shadows.

Opacity:

- `opacity-disabled` and `opacity-dim` (media and icons only), besides 0 and 100. Overlays use `bg-scrim`.
- Never fade text: use `text-fg`, `text-fg-secondary` or `text-fg-muted`.

Motion:

- `duration-fast / standard / slow / considered` and `ease-standard / exit / in-out`; plain transitions already use `fast` and `standard`. Leave faster than you arrive. Springs come from `lib/motion-tokens.ts`.
- Animate transform, opacity and color. Handle reduced motion in JavaScript animation.

Layers:

- Page layers use `z-header / floating / overlay / popover / toast / tooltip / skip`; inside a component only `-z-1` to `z-3`.

Breakpoints:

- `sm / md / lg / xl / 2xl`, mobile-first, for page layout; components use container queries. No arbitrary widths.

Focus and type:

- Don't add or remove focus styles. Base CSS draws a 2px gold ring on every `:focus-visible` element; use `focus-ring-inset` only inside an `overflow-hidden` parent. No `outline-none`.
- Typography uses the `type-*` styles; nothing above semibold.

Docs and foundation pages:

- Build with the library, not hand-made look-alikes: `Button`, `Card`, `Badge`, `Input`, `Label`, `Switch`, `Slider`, `Table`, `Avatar`, `Tabs`. A static specimen of a button (a picture, not a control) is a `<span>` with `buttonVariants(...)`, so it looks identical without adding a fake focusable button.
- Every `/foundations/*` page uses the shared composition in `components/foundations/FoundationLayout.tsx`: `FoundationPage` (header, stat cards, section links), `FoundationSection` (one section frame), `InlineCode`, `DoDont` (outlined cards with a Do / Don't badge, optional specimen), `CheckList` and `Workflow`. One exclusive choice that switches a preview is `SegmentedControl`; an on/off preview option is a `Switch` with a `Label`.
- Only the specimen that is unique to a token (an inspector, a calculator, a scale chart) is built per page.

Before calling a component done, check it against this list, then run the workflow below.

## Workflow

- After changing anything in `components/ui/*` or `registry.json`, run `npm run registry:build` so `public/r/*.json` stays in sync. The registry description must match the one in `lib/components.ts`.
- Verify with `npx tsc --noEmit` and `npx eslint` on the touched files before calling work done.
- Do not start dev servers or install packages unprompted; the user tests in their own browser.
