# Design-system handoff and governance

Use this reference when generating or reviewing a design system, token architecture, component specification, implementation contract, or developer handoff.

## Token architecture

Prefer a layered token model:

```text
Primitive values
-> semantic roles
-> pattern/component roles
-> platform mappings
-> state and mode overrides
```

Keep shared semantic names stable across platforms and themes. Avoid platform-specific values in the shared semantic layer.

Define tokens for color, typography, spacing, size and targets, radius, border and divider, elevation, opacity, motion, layout thresholds, safe areas, focus indicators, and z-order. A borderless system should still define border tokens; their limited use must be deliberate and consistent.

## Component contracts

Each reusable component or pattern should define:

- Purpose and non-purpose.
- Anatomy, semantic structure, properties, slots, variants, and content limits.
- Default, hover, focus, pressed, selected, expanded, disabled, read-only, loading, empty, success, warning, error, conflict, offline, and permission states as relevant.
- Keyboard, touch, pointer, remote, rotary, voice, gaze, switch, and stylus behavior where relevant.
- Responsive transformations and platform substitutions.
- Accessibility requirements, names, roles, values, states, announcements, and focus management.
- Token dependencies and boundary rationale.
- Usage examples, anti-examples, failure modes, and acceptance tests.

Component APIs should expose meaningful behavior, not internal styling details.

## Implementation guidance

Prefer native controls when they provide accessibility or expected platform behavior. Use semantic HTML or equivalent platform APIs. Keep source, reading, and focus order coherent even when visual layout changes.

Specify responsive and container-query strategy, state management contracts, theming, appearance modes, performance budgets, icon and asset pipelines, reduced-data behavior, media failure behavior, and deterministic accessibility checks. Use manual review for comprehension, interaction quality, and hierarchy clarity.

## Handoff package

A complete handoff should include:

- Token source of truth and inheritance.
- Component API documentation.
- State tables and transition behavior.
- Measurements, layout rules, and responsive thresholds.
- Interaction, focus, and animation specifications.
- Accessible-name and semantic requirements.
- Sample content covering long, short, empty, dense, localized, and failure cases.
- Platform substitutions and unsupported capability fallbacks.
- Exception register for borders, surfaces, dividers, containers, and elevation.
- Acceptance criteria, test matrix, unresolved decisions, and documented risks.

## Governance

Record ownership, versioning, migration rules, deprecation policy, exception review, and criteria for adding new tokens or components. Recurring exceptions should become explicit system rules or be removed.