# Content and interaction patterns

For each selected pattern specify anatomy, semantics, hierarchy signals, actions, states, responsiveness, and accessibility.

## Content structures

- **Feed/editorial stream:** use a shared alignment spine, rhythm, metadata placement, sparse dividers, readable text measure, and intentional full-bleed media.
- **Sectioned/entity page:** organize by topic and entity hierarchy, not a dashboard of cards.
- **List/settings:** align labels, values, metadata, and actions. Preserve row targets without boxing every row. Use headings, indentation, disclosure, or routes for nesting.
- **Master-detail/workspace:** keep related contexts in panes; transform detail to a route or sheet on constrained space while preserving selection and return position.
- **Dashboard:** create a narrative—summary, primary trend, exceptions, details. Align metrics; use typography, whitespace, and limited tone instead of tiles.
- **Table/data grid:** preserve headers, alignment, sorting, selection, focus, and overflow. Use sparse rules, optional zebra tone, and sticky context when beneficial.
- **Timeline/conversation:** use sequence, indentation, labels, authorship, and temporal rhythm. Bubbles are optional.
- **Gallery/media:** specify crop, metadata continuity, controls, and nonvisual alternatives.
- **Form:** keep persistent labels, obvious editable regions, visible focus, local help/errors, and semantic grouping. Underlines or tone may replace outlines only when affordance survives.
- **Map/canvas:** treat the canvas as content; group tools by task, avoid obstruction, and provide alternatives for critical spatial tasks.

## Navigation and actions

Choose hierarchy depth and destination count before placement. Support back, deep links, restoration, and selection persistence. Match action emphasis to consequence/frequency. Define inline, toolbar, menu, selection, bulk, destructive, confirmation, and undo behavior. Justify floating actions by persistent priority and obstruction risk.

For detailed information architecture, search, destination structure, route behavior, and wayfinding checks, read [navigation-search-wayfinding.md](navigation-search-wayfinding.md).

## Modalities

Specify relevant touch targets/gestures; pointer hover/cursor/drag; keyboard focus/shortcuts/escape; voice names/confirmation; gaze/switch dwell/traversal; rotary/remote spatial selection; and stylus hover/pressure/undo.

## State and feedback

Cover applicable default, hover, focus, pressed, selected, checked, expanded, disabled, read-only, busy, loading, empty, success, warning, error, offline, stale, conflict, and permission states. Preserve user input on error. Explain impact and recovery. Prefer undo for reversible actions and confirmation for severe irreversible ones.

Separate initial empty, user-cleared empty, filtered empty, permission-restricted empty, delayed loading, partial loading, recoverable error, terminal error, stale content, and offline content when they require different copy or recovery.

For destructive actions, classify risk by reversibility, delay, cascade, security/privacy impact, and user expectation. Prefer undo for frequent immediately reversible actions. Require explicit confirmation, consequence disclosure, cancellation, safe focus placement, and sometimes reauthentication for irreversible, delayed, cascading, or high-impact actions.

## Overlays

Use menus for compact choices, popovers for anchored context, sheets for focused secondary tasks, and dialogs for blocking decisions. Manage focus, dismissal, background inertness, keyboard avoidance, and restoration. Elevation is justified because these layers overlap.

