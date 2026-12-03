# Foundations and semantic tokens

Define primitives, semantic aliases, pattern/component tokens, and platform variants. Keep semantic names stable across themes.

## Color

Define canvas, regional surface, primary/secondary/muted content, accent, focus, selection, and semantic status roles plus hover, pressed, selected, disabled, loading, dark, dim, and high-contrast variants. Use tonal fields for major regions, not card mosaics. Never use color alone for meaning.

## Typography

Define display, title, heading, body, label, caption, code, and numeric roles. Specify line height, measure, wrapping, truncation, dynamic type, localization expansion, and tabular numbers. Use typography as a primary hierarchy mechanism.

## Spacing and layout

Define a compact scale for inline, stack, inset, section, viewport, and target separation. Provide density modes only when context warrants them. Include readable measure, column gaps, pane thresholds, safe-area insets, system-bar offsets, hinge zones, and minimum targets. Let content failure determine responsive thresholds.

## Shape, elevation, and icons

Keep radius vocabulary small. Reserve shape for control identity, clipping, selection, brand, or ergonomics. Reserve elevation for true overlap or temporary layers, reinforced by occlusion and behavior. Define icon optical size, stroke/fill logic, state, mirroring, label requirements, and a target larger than the visible glyph.

## Motion

Define duration, easing, displacement, opacity, and reduced-motion alternatives by purpose: continuity, causality, state, attention, progress, or confirmation. Remove motion without a semantic job.

## Suggested groups

```text
color.canvas.*    color.content.*    color.action.*
color.status.*    color.focus.*      color.selection.*
type.display.*    type.heading.*     type.body.*
space.inline.*    space.stack.*      space.section.*
size.target.*     layout.measure.*   layout.safe-area.*
motion.enter.*    motion.exit.*      motion.state.*
layer.base        layer.sticky       layer.overlay
```

