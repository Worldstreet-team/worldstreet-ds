# Definitions and operating model

Use this reference when a task asks for a design system, an audit of an existing system, or a comparison where "flat", "borderless", "edge-to-edge", or "non-card" could be interpreted too literally.

## Operating modes

- **Generate:** create a new system, layout, component set, or specification from requirements.
- **Evaluate:** assess supplied screens, code, tokens, components, or specs without redesigning unless requested.
- **Transform:** migrate a card-heavy, over-contained, or platform-specific interface toward the Universal Flat UI doctrine.

Choose the mode explicitly when it affects output. A task may combine modes, but separate evidence, assumptions, recommendations, and generated design decisions.

## Agent roles

- **System architect:** define foundations, semantic tokens, patterns, governance, and cross-platform rules.
- **Platform adapter:** map shared intent to device, OS, input, distance, posture, and environment.
- **Design generator:** propose layouts, flows, patterns, states, and visual language.
- **Design evaluator:** audit artifacts against hierarchy, affordance, accessibility, adaptability, and visual economy.
- **Handoff reviewer:** check tokens, component contracts, state coverage, platform variants, acceptance criteria, and developer readiness.

Use the role as a lens, not a persona. For example, a handoff review should prioritize implementation contracts over aesthetic exploration.

## Assumption classes

When inputs are missing, classify assumptions:

- **Safe default:** low-risk inference that is normal for the platform or domain.
- **Provisional decision:** reasonable working choice that should be confirmed before implementation.
- **Blocking unknown:** missing information that could materially change safety, accessibility, IA, platform behavior, or technical feasibility.

Do not invent evidence. Mark untestable criteria as unknown instead of passed.

## Behavioral definitions

### Non-card-based

A system where independent rounded, bordered, or elevated containers are not the default grouping mechanism. Content is usually organized through headings, labels, spacing, alignment, lists, rows, bands, tables, panes, disclosure, and navigation hierarchy.

This does not require all content to sit on one undifferentiated plane. A dialog, form field, selected record, drag target, or independently movable object can still have a justified boundary.

### Borderless

A system that avoids persistent strokes around most elements and regions. Boundaries are usually communicated through whitespace, tonal contrast, alignment, content rhythm, or state.

Borders remain valid for focus, form clarity, high-contrast modes, selection, table precision, drag/drop, cropping, resizing, safety-critical controls, and ambiguous interactive regions.

### Content-first

A system where user tasks and content priority determine structure. Decorative shells must not dominate, fragment, reorder, or hide essential information.

### Flat

A mostly two-dimensional visual language with limited simulated depth. Depth is reserved for meaningful spatial relationships such as overlays, menus, dialogs, drag previews, sticky occlusion, and transient layers.

Flat does not prohibit layering, occlusion, elevation tokens, or motion when they communicate state or spatial precedence.

### Edge-to-edge

A composition where selected surfaces, imagery, navigation regions, media, or environmental fields extend to physical or logical viewport edges.

Edge-to-edge does not mean long-form text at full viewport width, controls under system overlays, ignored overscan or hinges, no internal padding, or unsafe gesture-zone placement.

## Classification rule

Classify a design by its dominant behavior, not isolated exceptions. A design may remain non-card-based if it uses an overlay, bounded input, selected-row surface, or isolated legal/security region for a documented reason.