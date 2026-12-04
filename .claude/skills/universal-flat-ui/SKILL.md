---
name: universal-flat-ui
description: Design, redesign, specify, implement, or audit non-card-based, flat, content-first, borderless interfaces across mobile, desktop, web, tablet, wearable, TV, automotive, kiosk, spatial, embedded, and emerging platforms. Use for edge-to-edge layouts, container reduction, card-removal migrations, minimalist UI systems, responsive/adaptive guidance, product-specific design tokens, accessibility reviews, implementation specifications, and critiques where content hierarchy should replace decorative boxes, borders, and elevation. This skill provides a method for producing or applying concrete UI specifications; it does not ship a prebuilt universal typography scale, color palette, spacing scale, grid, or component token kit.
---

# Universal Flat UI

Create clear interfaces whose structure comes from content, order, alignment, typography, spacing, color fields, continuity, and behavior—not repeated cards or decorative borders.

This skill is not a ready-made visual design system. It can help define, apply, or audit concrete implementation specifications for a specific product or platform, but the concrete typefaces, type scale, color values, spacing values, grid rules, breakpoints, component tokens, and brand mappings must come from the product context or be deliberately created as part of the task.

## Core doctrine

- Treat **borderless as not boundaryless**. Preserve unmistakable grouping, hierarchy, state, and affordance.
- Start from user goals and a semantic content model, not a component gallery.
- Prefer open composition, continuous surfaces, and edge-to-edge regions over repeated containers.
- Apply hierarchy signals in order: content order; position/alignment; typography; spacing; tonal field; scale; icons; motion; dividers; enclosure/elevation.
- Treat cards, borders, radii, and shadows as justified exceptions that express a real semantic, interactive, or spatial boundary.
- Preserve platform-native behavior while keeping semantic intent consistent.
- Prioritize safety and accessibility over visual minimalism.

## Resolve conflicts in this order

1. Safety and accessibility.
2. Task completion and error prevention.
3. Content meaning and information hierarchy.
4. Platform conventions and input ergonomics.
5. Responsive, environmental, and technical constraints.
6. System consistency.
7. Brand expression.
8. Visual minimalism.

## Workflow

1. **Frame the task.** Identify operating mode, user role lens, users, tasks, content, platforms, inputs, environment, accessibility, brand, technology, and required states. Infer low-risk omissions; classify material assumptions as safe defaults, provisional decisions, or blocking unknowns.
2. **Model content.** Define entities, attributes, actions, relationships, priority, sequence, and reading order before selecting patterns.
3. **Build hierarchy.** Group with proximity, alignment, headings, rhythm, indentation, tonal regions, and continuity. Add dividers or containers only when insufficient.
4. **Compose layout.** Use canvas, flow, stack, section, list, grid, pane, rail, toolbar, overlay, full-bleed media, reading column, or data region. Do not default to cards.
5. **Design interaction.** Specify navigation, targets, focus order, keyboard behavior, gestures and alternatives, feedback, recovery, and states.
6. **Adapt by capability.** Transform by available space, input precision, viewing distance, posture, attention, safe areas, and environment—not device names alone.
7. **Apply foundations.** Use existing product tokens when available. When they are missing and the task requires implementation detail, define a product-specific token set for color, type, spacing, size, focus, state, motion, layer, safe area, and density; mark provisional choices and avoid presenting them as universal defaults.
8. **Validate.** Audit hierarchy, affordance, accessibility, platform fit, adaptability, state coverage, performance, and container necessity.
9. **Deliver.** Produce an implementation-ready specification, critique, migration plan, or code suited to the request. For implementation work, include the concrete values used or identify the existing design-system source they map to.

## Load references selectively

- Read [definitions-operating-model.md](references/definitions-operating-model.md) for operating modes, agent roles, assumption classes, and behavioral definitions when terms or deliverables need precision.
- Read [doctrine.md](references/doctrine.md) for hierarchy signals, boundary vocabulary, container policy, and anti-patterns.
- Read [worked-examples.md](references/worked-examples.md) for concrete precedent (Instagram, Pinterest) calibrating the doctrine against real, shipped interfaces.
- Read [foundations.md](references/foundations.md) for tokens, color, typography, spacing, shape, elevation, icons, and motion.
- Read [layout-responsive.md](references/layout-responsive.md) for edge-to-edge composition, primitives, safe areas, and transformations.
- Read [content-interaction-patterns.md](references/content-interaction-patterns.md) for navigation, content structures, actions, inputs, feedback, overlays, and state.
- Read [navigation-search-wayfinding.md](references/navigation-search-wayfinding.md) for information architecture, search, routing, restoration, and wayfinding work.
- Read [platform-adaptation.md](references/platform-adaptation.md) for multi-platform or specialized-device work.
- Read [accessibility-content.md](references/accessibility-content.md) for inclusive design, semantics, localization, and interface writing.
- Read [implementation-recipes.md](references/implementation-recipes.md) for engineering handoff and common transformations.
- Read [design-system-handoff.md](references/design-system-handoff.md) for token architecture, component contracts, governance, and developer-readiness reviews.
- Read [evaluation.md](references/evaluation.md) for scoring, release gates, and output formats.

## Container decision test

Before adding a card, border, shadow, or enclosed surface, answer:

1. What boundary must the user perceive?
2. Can order, proximity, alignment, typography, spacing, or tone express it?
3. Is the object independently selectable, movable, reorderable, portable, overlapping, or contextually isolated?
4. Does enclosure improve accessibility or error prevention?
5. Does platform convention require it?

If no strong justification remains, use an open structure. Document any retained enclosure.

## Required output

Cover applicable fields at a depth proportional to the request:

- Operating mode, role lens, intent, users, assumptions, and platform/input context.
- Content model, priority, grouping, reading order, and actions.
- Layout regions and hierarchy signals.
- Navigation and interaction model.
- Responsive and cross-platform transformations.
- Default, hover, focus, pressed, selected, disabled, loading, empty, success, error, offline, and permission states as relevant.
- Semantic tokens or mappings.
- Accessibility and localization requirements.
- Implementation notes, governance needs, and acceptance criteria.
- Exception register and justification for retained cards, borders, dividers, surfaces, shadows, or overlays.

For a complete specification, copy [design-spec-template.md](assets/design-spec-template.md). For reusable components, copy [component-spec-template.md](assets/component-spec-template.md). For full audits, copy [evaluation-report-template.md](assets/evaluation-report-template.md).

## Guardrails

- Do not equate minimalism with low contrast, hidden controls, sparse information, or excessive whitespace.
- Do not remove labels, focus, state cues, error context, or recovery for aesthetic purity.
- Do not depend on color, hover, animation, gesture, or placeholder text as the only signal.
- Do not shrink desktop layouts into mobile layouts or merely enlarge mobile layouts for desktop.
- Do not force identical components across platforms when native behavior differs.
- Do not invent exact time-sensitive platform or accessibility standards; consult authoritative sources when needed.

## Final check

Apply [evaluation.md](references/evaluation.md), then run `python3 scripts/audit_package.py .` when validating this package.

