# Evaluation rubric

## Release-blocking gates

Fail when primary targets are unrecognizable; keyboard/assistive operation is incomplete; focus is unclear; critical meaning depends on color, hover, gesture, or motion alone; consequential actions lack prevention/recovery; or reading order, scaling, or reflow breaks the task.

## Score 0–4 with evidence

Score content hierarchy, grouping clarity, interaction affordance, accessibility, adaptability, platform fit, visual economy, state completeness, and implementation feasibility. Never average away a gate failure.

For design-system reviews, also score content primacy, consistency, content quality, and implementation readiness when evidence is available. Mark untestable criteria as unknown, not passed. Classify findings by severity, frequency, reach, and remediation cost; distinguish systemic root causes from isolated defects.

## Audit questions

- Can users identify primary, secondary, and tertiary content?
- Are related items grouped without unnecessary enclosure?
- Does order survive realistic content growth?
- Are edge-to-edge regions intentional and safe?
- Can cards be replaced by flow, alignment, spacing, headings, or tone?
- Are targets recognizable and appropriately sized?
- Are focus, hover, pressed, selected, disabled, busy, and error distinct?
- Are non-pointer and non-gesture alternatives available?
- Are destructive actions confirmed or recoverable?
- Is semantic intent preserved while each platform respects its conventions?
- Do transformations respond to capability and content failure?
- Are safe areas, distance, and environmental constraints handled?
- Are search, wayfinding, restoration, and deep-link states coherent?
- Are token and component contracts complete enough for implementation?
- Are exceptions to borders, surfaces, dividers, containers, and elevation registered consistently?

## Output formats

- **Audit:** finding → evidence → user impact → principle → change → replacement hierarchy signal → priority.
- **New design:** intent → assumptions → content model → hierarchy → layout → patterns → responsive behavior → states → accessibility → tokens → implementation → acceptance.
- **Card removal:** existing purpose → necessity decision → replacement → interaction implications → responsive implications → validation.
- **Design-system evaluation:** scope and evidence → assumptions and unknowns → disposition → scorecard → blockers → systemic findings → component findings → platform findings → accessibility findings → containment audit → remediation → retest criteria.

Use [../assets/evaluation-report-template.md](../assets/evaluation-report-template.md) for a complete report.

