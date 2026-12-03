# Implementation and transformation recipes

## Engineering contract

- Structure views/markup by meaning rather than visible boxes.
- Keep source, reading, and focus order coherent.
- Prefer native controls when custom behavior would reduce accessibility/reliability.
- Ensure hit regions match visual expectations and do not overlap.
- Document token purpose, primitive mapping, theme values, platform transforms, inheritance, and deprecation.
- Define each pattern's anatomy, slots, state, keyboard/assistive behavior, responsive transforms, content limits, and exceptions.
- Render priority content first; prevent layout shifts; virtualize without breaking focus/semantics; define media failure and reduced-data behavior.

## Remove a card grid

Identify each card's purpose; regroup by semantics/shared action; replace decorative cards with sectioned lists, aligned grids, data bands, or streams; move shared actions to section/context toolbars; preserve independent hit targets; retain enclosure only for portable, reorderable, heterogeneous, or overlapping objects.

## Borderless settings/form

Use titled sections, aligned labels/values, row rhythm, persistent field labels, visible focus, and local help/errors. Use sparse dividers only when density requires. Underline or tone may replace a field outline only when editable area and states remain obvious.

## Flat dashboard

Use summary, primary trend, exceptions, then details. Align metrics and share axes/labels. Use whitespace and limited regional tone. Isolate a metric only when independently actionable or movable.

## Edge-to-edge media

Extend media safely while specifying crop, caption, controls, overlays, system gestures, contrast zones, supporting-text measure, and nonvisual alternatives.

## Desktop-to-mobile

Rank pane priority; collapse secondary context to route/sheet; transform navigation; preserve selection and scroll return; reposition actions; test keyboard behavior.

## Dense enterprise data

Use alignment, sticky context, typographic roles, compact rhythm, optional zebra tone, and user-controlled density. Preserve scanning, selection, keyboard depth, overflow, and column meaning.

For every recipe document user goal, content model, assumptions, hierarchy, layout, interaction, transformations, states, accessibility, implementation, and failure modes.

