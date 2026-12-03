# Layout and responsive composition

## Primitives

Use canvas, flow, stack, inline group, section, list, grid, pane, rail, toolbar, scrim, overlay, full-bleed media, reading column, and data region. A grid describes alignment, not cards.

## Edge-to-edge rules

- Extend environmental surfaces and suitable media to physical edges.
- Keep readable text and essential controls inside safe/ergonomic insets.
- Account for bars, rounded screens, cutouts, hinges, keyboards, gesture zones, and overscan.
- Define sticky, scroll-edge, overscroll, and input-panel behavior.
- Avoid placing persistent actions where system gestures compete.

## Responsive method

1. Identify priorities and indivisible relationships.
2. Find where the composition fails by width, height, density, content, or input.
3. Transform at that failure point.
4. Preserve reading order, task continuity, focus, and state.
5. Test enlarged text, localization, sparse/dense data, and unusual aspect ratios.

## Transformations

Reflow parallel regions; add/remove panes; move navigation; disclose secondary controls contextually; cap reading measure; adjust density by input precision; convert persistent context to a sheet or route; and split meaningful regions around folds or hinges.

| Constraint | Preferred response |
| --- | --- |
| Narrow | Stack regions; simplify navigation; preserve priority |
| Wide | Add useful panes; cap reading measure |
| Short | Compress chrome; protect task content |
| Touch | Enlarge targets/separation; provide gesture alternatives |
| Pointer | Permit compact density; use hover only as enhancement |
| Keyboard | Expose focus, shortcuts, and skip paths |
| Remote/rotary | Use predictable spatial focus and shallow depth |
| Glanceable | Reduce content and interaction depth |
| Fold/hinge | Place semantic regions on stable segments |

