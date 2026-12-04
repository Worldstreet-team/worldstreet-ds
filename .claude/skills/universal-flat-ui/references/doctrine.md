# Doctrine and structural language

## Principles

- Make content the dominant visual material.
- Communicate hierarchy before styling components.
- Favor continuous surfaces, meaningful regions, and direct manipulation.
- Keep chrome subordinate to the task.
- Use progressive disclosure without hiding essentials.
- Vary visual expression by platform while preserving meaning and state.

## Hierarchy signal ladder

Apply the least enclosing signal that communicates the relationship:

1. Semantic order and reading sequence.
2. Position, alignment, and shared baseline.
3. Typographic role, scale, and weight.
4. Proximity, whitespace, and rhythm.
5. Tonal or color field.
6. Size and proportion.
7. Iconography and indicators.
8. Motion and transition.
9. Divider at a real discontinuity.
10. Enclosure, border, or elevation.

Test with realistic content and states; later signals are not inherently clearer.

## Boundary vocabulary

- **Canvas:** continuous environmental surface.
- **Region:** semantic area established by position, flow, or tone.
- **Section:** headed group in the content sequence.
- **Pane:** persistent parallel context, often independently scrollable.
- **Layer:** temporary or overlapping context requiring z-order.
- **Object:** content with independent identity and actions.
- **Control:** operable target with visible state.

## Container policy

Classify every container as structural, semantic, interactive, or decorative. Remove decorative containers. Retain other containers only as strongly as their function requires.

Cards may suit independently movable/reorderable objects, heterogeneous collections, temporary elevation, portable entities, overlapping contexts, or strongly isolated actions. Prefer a list, section, pane, table, full-bleed region, or aligned data band otherwise.

## Failure modes

Nested cards; borders around every field or row; shadows without overlap; universal rounded rectangles; excessive dividers; invisible controls; weak state cues; whitespace that breaks relationships; platform-neutral behavior that feels native nowhere; and simplicity achieved by deleting necessary information.

