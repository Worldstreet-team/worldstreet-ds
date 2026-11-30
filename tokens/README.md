# Design tokens

WorldStreet tokens are W3C DTCG 2025.10 JSON files in this folder. Everything else is generated from them by `npm run tokens`.

| Token | Source | Generated |
| --- | --- | --- |
| [Color](#color) | `tokens/color.tokens.json` | `app/tokens.css`, `tokens/figma/dark.tokens.json`, `tokens/figma/light.tokens.json` |
| [Typography](#typography) | `tokens/typography.tokens.json` | `app/typography.css`, `tokens/figma/typography.app.tokens.json`, `tokens/figma/typography.marketing.tokens.json` |

`npm run tokens:check` verifies every generated file and every check, and runs in CI.

## Color

WorldStreet colors live in one file: `tokens/color.tokens.json`. Everything else is generated from it.

Dark is the default theme. Light applies when `next-themes` sets the `.light` class.

### How it works

```
tokens/color.tokens.json        source of truth (W3C DTCG 2025.10)
        │
        ├─ npm run tokens ──▶ app/tokens.css                  imported by app/globals.css
        │                 ──▶ tokens/figma/dark.tokens.json   Figma variables, dark mode
        │                 ──▶ tokens/figma/light.tokens.json  Figma variables, light mode
        │                 ──▶ 98 WCAG 2.2 AA contrast checks
        │
        └─ npm run tokens:ramps ──▶ rebuilds the palette from its anchors, then runs tokens
```

The JSON has three tiers:

| Tier | Where | Example | Used by |
| --- | --- | --- | --- |
| Primitive | `ws.color.<hue>.<step>` | `gold.500`, `zinc.950` | Semantic tokens only |
| Semantic | `theme.dark`, `theme.light` | `text-muted`, `brand-solid`, `error-text` | Components |
| Ramp settings | `$extensions["ws.ramps"]` | anchors, hue drift, chroma | `npm run tokens:ramps` |

Primitives: `gold`, `zinc`, `emerald`, `red`, `amber`, `blue`, `violet`, `orange`. Each has steps 50 to 950. Tailwind's default palette is turned off, so only these exist.

### Commands

| Command | When |
| --- | --- |
| `npm run tokens` | After editing `color.tokens.json`. Runs on its own before `npm run dev` and `npm run build`. |
| `npm run tokens:check` | Verifies without writing. Fails if a generated file is stale or edited by hand, or if any pair fails contrast. Runs in CI. |
| `npm run tokens:ramps` | After changing an anchor, hue drift or chroma in `$extensions`. Rewrites every primitive. |

### Using colors in components

Reach for a semantic utility first. It switches with the theme.

| Need | Class |
| --- | --- |
| Page background | `bg-canvas`, `bg-canvas-subtle` |
| Cards, inputs, panels | `bg-surface-default`, `bg-surface-hover`, `bg-surface-elevated` |
| Text | `text-fg`, `text-fg-secondary`, `text-fg-muted`, `text-fg-disabled` |
| Dividers | `border-line`, `border-line-subtle` |
| Input and control borders | `border-line-control` |
| Focus | `ring-focus`, `outline-focus` |
| Primary action | `bg-brand-solid hover:bg-brand-solid-hover text-brand-on-solid` |
| Gold text | `text-brand-text` |
| Status | `text-success-text`, `bg-error-bg-subtle`, `border-warning-border`, `bg-info-solid text-info-on-solid` |
| Money up or down | `text-gain-text`, `text-loss-text`, `bg-gain-bg-subtle` |
| Charts | `fill-chart-1` to `fill-chart-6` |

Each status family (`success`, `error`, `warning`, `info`, `processing`, `dispute`) has the same seven roles: `default`, `text`, `bg-subtle`, `bg-hover`, `border`, `solid`, `on-solid`.

shadcn names (`bg-background`, `bg-primary`, `border-input`, `ring-ring`) still work. They point at the tokens above.

In CSS, use the variable: `color: var(--ws-text-muted);`.

### Do

- Edit `tokens/color.tokens.json`, then run `npm run tokens`.
- Use semantic utilities in components: `text-fg-muted`, not `text-zinc-400`.
- Use `gain` and `loss` for money changes, and always show a sign: `+2.4%`, `-₦1,200`.
- Use `border-line-control` on anything a user can type into or toggle. Decorative borders fail 3:1 contrast as a control edge.
- Put `text-brand-on-solid` on gold fills. White on gold fails contrast.
- Use `text-brand-text` for gold text. It is a darker gold in light mode so it stays readable on white.
- Add a new semantic token to both `theme.dark` and `theme.light`, then run `npm run tokens` and keep the contrast check green.
- Commit the JSON and the generated files together.

### Don't

- Don't edit `app/tokens.css` or `tokens/figma/*`. They are overwritten, and CI fails on hand edits.
- Don't write raw colors in components: no hex, `rgb()`, `hsl()`, or arbitrary values like `bg-[#EAB308]`. ESLint flags them.
- Don't use primitives in components (`bg-gold-500`, `text-zinc-400`) unless no semantic token fits. If none fits, add one.
- Don't use `neutral-*` or `gray-*`. They are temporary aliases to `zinc` and will be removed.
- Don't point a semantic token at a raw hex. It must reference a primitive, like `{ws.color.gold.500}`.
- Don't lighten `text-muted` in dark or `brand-text` in light. They pass at 4.58:1 and 4.54:1, just over the 4.5:1 line.
- Don't use `success` and `error` for money values. Use `gain` and `loss`, so they can change on their own later.
- Don't use Cryonix colors or `--cx-*` names. Cryonix is a different brand.
- Don't skip a failing contrast check. Pick a different step instead.

### Changing a color

1. Edit the reference in `tokens/color.tokens.json`, for example `"text-muted": { "$value": "{ws.color.zinc.300}" }`.
2. Run `npm run tokens`.
3. If a contrast pair fails, the script prints the pair and ratio and exits with an error. Pick another step and run it again.
4. Commit `tokens/color.tokens.json`, `app/tokens.css` and `tokens/figma/*`.

### Retuning the palette

1. Change a ramp in `$extensions["ws.ramps"].ramps`, for example its `anchor` hex or `drift`.
2. Run `npm run tokens:ramps`. Every step of every ramp is rebuilt in OKLCH and gamut-mapped to sRGB.
3. Check the contrast output, then review the site in both themes.

The anchor sits at step 500 and keeps its exact value. Brand gold is `#EAB308`.

### Figma

Import `tokens/figma/dark.tokens.json` and `tokens/figma/light.tokens.json` as two modes of one variable collection. Re-import after every token change.

### Migration status

- ESLint reports raw colors as warnings while existing components move to tokens. Once they are clean, the rule switches to `error`.
- `neutral-*` and `gray-*` aliases are removed after the same migration.
- `dispute` is an open question: general status, or product-specific.

## Typography

WorldStreet type lives in one file: `tokens/typography.tokens.json`. Everything else is generated from it.

There are two surfaces. **App** is the default and uses Geist: dashboards, portals, product UI. **Marketing** uses Manrope and applies inside `data-surface="marketing"`. Geist Mono is the code font on both. Components use the same `type-*` names everywhere; the surface picks the font and sizes.

```tsx
<main data-surface="marketing">
  <h1 className="type-display">Money that moves</h1>
</main>
```

### How it works

```
tokens/typography.tokens.json   source of truth (W3C DTCG 2025.10)
        │
        └─ npm run tokens ──▶ app/typography.css                             imported by app/globals.css
                          ──▶ tokens/figma/typography.app.tokens.json        Figma, app surface
                          ──▶ tokens/figma/typography.marketing.tokens.json  Figma, marketing surface
                          ──▶ 275 typography checks
```

### The scale and the grid

WorldStreet uses an 8px layout and spacing grid, so every line height is a multiple of 4px, and so is every font size except one.

Sizes follow one rule: start at 16px, multiply by 1.25 (a major third) per step, round to the nearest 4px. **14px is the one exception**, for labels, inputs and table cells where 16px is too big. Its 20px line height keeps it on the grid.

| Step | -1 | exception | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 16 × 1.25ⁿ | 12.8 | | 16 | 20 | 25 | 31.25 | 39.06 | 48.83 | 61.04 | 76.29 |
| Size (px) | 12 | **14** | 16 | 20 | 24 | 32 | 40 | 48 | 60 | 76 |
| Line height (px) | 16 | 20 | 24 | 28 | 32 | 40 | 48 | 56 | 64 | 80 |
| Utility | `text-12` | `text-14` | `text-16` | `text-20` | `text-24` | `text-32` | `text-40` | `text-48` | `text-60` | `text-76` |

Exceptions are listed in `$extensions["ws.type"].scale.exceptions` with a reason. The build rejects any other size.

Utilities are named by px so they match Figma and the grid. Tailwind's default type utilities (`text-sm`, `text-2xl`, `font-bold`, `leading-relaxed` ...) are turned off and flagged by ESLint.

The JSON has two tiers:

| Tier | Where | Example | Used by |
| --- | --- | --- | --- |
| Primitive | `ws.font.family / size / weight / tracking` | `size.16`, `weight.medium` | Styles, and one-off tweaks |
| Style | `surface.app`, `surface.marketing` | `heading-1`, `body`, `label` | Components |

| Primitive | Values | Utilities |
| --- | --- | --- |
| Size | 12, 14, 16, 20, 24, 32, 40, 48, 60, 76 (px at default zoom, stored in rem) | `text-16` |
| Weight | `light` 300, `normal` 400, `medium` 500, `semibold` 600. Nothing above semibold. | `font-medium` |
| Line height | Each size has its own grid line height (table above). `leading-none` for single-line figures; spacing steps (`leading-6` = 24px) when you need another multiple of 4. | `leading-6` |
| Tracking | `tighter` -0.04em, `tight` -0.02em, `snug` -0.01em, `normal` 0, `wide` 0.02em, `wider` 0.08em | `tracking-wide` |
| Family | `font-sans` (surface body font), `font-display` (surface heading font), `font-mono` | `font-mono` |

### Styles

Each style sets family, size, weight, line height and tracking together. Values are size/line height in px; mobile applies below 768px.

| Class | App (Geist) | Marketing (Manrope) | Use for |
| --- | --- | --- | --- |
| `type-display` | 40/48, 32/40 mobile | 76/80, 48/56 mobile | Hero headline, one per page |
| `type-display-number` | 40/48, 32/40 mobile, tabular | 48/56, 40/48 mobile, light, tabular | Account balance, hero figure |
| `type-heading-1` | 32/40, 24/32 mobile | 48/56, 40/48 mobile | Page title |
| `type-heading-2` | 24/32, 20/28 mobile | 32/40, 24/32 mobile | Section title |
| `type-heading-3` | 20/28 | 24/32, 20/28 mobile | Card or panel title |
| `type-heading-4` | 16/24 | 20/28 | Sub-section, dialog title |
| `type-lead` | 20/32 | 20/32 | Intro paragraph |
| `type-body` | 16/24 | 16/28 | Reading text |
| `type-body-sm` | 14/20 | 14/20 | Table cells, dense UI text, descriptions |
| `type-label` | 14/20 medium | 14/20 medium | Buttons, inputs, nav, tabs |
| `type-label-sm` | 12/16 medium | 12/16 medium | Badges, compact controls |
| `type-caption` | 12/16 | 12/16 | Meta, timestamps, helper text |
| `type-overline` | 12/16 uppercase | 12/16 uppercase | Eyebrows, column headers |
| `type-code` | 12/20 mono | 12/20 mono | Code, hashes, addresses |

Interface text is 14px (`type-label`, `type-body-sm`) or 12px (`type-label-sm`, `type-caption`). Reading text is 16px (`type-body`).

iOS Safari zooms the page when you focus a field under 16px. On touch screens (`pointer: coarse`), `input`, `select` and `textarea` render at 16px; desktop keeps 14px. This rule is generated with the tokens.

In CSS, use the variables: `font-size: var(--ws-type-body-size);`.

### Checks

`npm run tokens` fails if any of these break:

- The sizes are exactly `round(16 × 1.25ⁿ ÷ 4) × 4`, plus the listed exceptions, each with a reason.
- Every line height, desktop and mobile, is a multiple of 4px. So is every size, except the listed exceptions.
- No weight is above 600.
- Every size is in `rem`, every tracking value in `em`.
- Every style exists on both surfaces, and every property points at a primitive.
- Reading styles (`lead`, `body`) are at least 16px with line height at least 1.5, on both surfaces and on mobile.
- No style is under 12px.

### Do

- Use a `type-*` class for text in components: `type-label`, not `text-16 font-medium`.
- Use a primitive only to adjust one property of a style: `type-body-sm font-medium`.
- Keep text on the 4px grid. If a style doesn't fit, add one to the JSON instead of overriding line height.
- Use `type-display-number` or `tabular-nums` for prices, balances and table numbers, so digits line up.
- Set `data-surface="marketing"` on the root of a marketing page. Leave app pages alone.
- Add a new style to both `surface.app` and `surface.marketing`, then run `npm run tokens`.

### Don't

- Don't edit `app/typography.css` or `tokens/figma/typography.*`. They are overwritten, and CI fails on hand edits.
- Don't use arbitrary values: `text-[13px]`, `leading-[18px]`, `tracking-[0.2em]`, `font-[550]`. ESLint flags them.
- Don't use a line height that isn't a multiple of 4px (no 1.65), or a size off the scale (no 13, 15 or 18px).
- Don't add another exception without a reason in the JSON. 14px is there because dense UI needs it, not as a precedent.
- Don't use bold (700) or heavier. Semibold (600) is the maximum.
- Don't use Tailwind's default type classes (`text-sm`, `text-2xl`, `font-bold`, `leading-relaxed`). They don't exist here, and ESLint flags them.
- Don't name a font in a component (`font-family: Geist`). Use `font-sans`, `font-display` or `font-mono`, so the surface can switch it.
- Don't mix Manrope and Geist on one screen. One surface per page.
- Don't use Cryonix type tokens or `--cx-*` names.

### Figma

Import `tokens/figma/typography.app.tokens.json` and `tokens/figma/typography.marketing.tokens.json` as two modes of one collection. Re-import after every token change.

### Migration status

- Existing Tailwind type classes were moved to the nearest step in one pass: `text-sm` to `text-14`, `text-base` to `text-16`, `text-xs` to `text-12`, `text-2xl` to `text-24`, `font-bold` to `font-semibold`; named line heights were removed so text uses its size's grid line height.
- 97 arbitrary type values (`text-[15px]`, `text-[13px]`, `text-[11px]` ...) are ESLint warnings until components move to `type-*` styles. Then the rule switches to `error`.
- Which routes count as marketing is decided when those pages are built.
