# Navigation, search, and wayfinding

Use this reference for information architecture, search, destination structure, route behavior, or cross-platform navigation reviews.

## Information architecture

Define the content model and taxonomy before placing navigation. Specify hierarchy depth, sequential flows, hub-and-spoke relationships, spatial relationships, cross-links, metadata, and labels.

Search must not compensate for an incoherent taxonomy. If users need search to find top-priority destinations, treat that as an IA finding.

## Navigation

Preserve destination meaning and user goals across platforms while adapting the navigation shell:

- Mobile: bottom navigation, tabs, sheets, reach-aware actions.
- Tablet/foldable: split views, sidebars, panes, posture-aware layouts.
- Desktop: sidebar, menubar, toolbar, windows, keyboard depth, drag/drop.
- Web: URLs, history, deep links, progressive enhancement, zoom and varied input.
- Watch/glanceable: short lists, glanceable status, few actions, rotary or hardware input.
- TV/remote: shallow depth, spatial focus, overscan-safe menus, ten-foot scale.
- Voice-first: intents, synonyms, confirmation, correction, interruption, privacy.
- Spatial/gaze: anchored context, depth, dwell feedback, comfort, occlusion.

Do not force one navigation component everywhere. Keep labels and semantic destinations stable unless platform language requires a local substitution.

## Search

Specify:

- Entry point and availability.
- Query suggestions and recent searches.
- Scope, filters, sorting, and result hierarchy.
- Highlighting and metadata.
- Empty, malformed, permission-limited, offline, and no-result states.
- Voice input, correction, and disambiguation when relevant.
- Privacy expectations for saved or visible queries.

Search results should follow the same flat hierarchy doctrine: use ranking, headings, metadata alignment, snippets, tonal highlights, and sparse dividers before card grids.

## Wayfinding

Provide current-location indication, page and section titles, selected navigation state, back behavior, restoration rules, progress indicators, and breadcrumbs where depth warrants them.

Deep links should load enough surrounding context for users to understand where they are and how to continue. Preserve selection and scroll position when supported by the platform and task.

## Audit checks

- Can users identify where they are, what is selected, and how to go back?
- Does navigation work without pointer hover?
- Do visual order, source order, and focus order remain coherent?
- Are labels written in user language?
- Are top tasks reachable without search?
- Do deep links, refresh, restore, and permission failures preserve context?