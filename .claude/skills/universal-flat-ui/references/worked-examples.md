# Worked examples

Concrete precedent for the doctrine, cited for calibration — not a template to copy verbatim.

## Instagram feed (mobile)

- Media fills the viewport edge-to-edge; no card, border, or drop shadow separates one post from the next.
- The media block itself functions as the anchor: surrounding elements (header row above, engagement row below) read as belonging to it purely through proximity, not enclosure.
- Spacing is the actual separator between posts: the gap between one post's caption and the next post's header is deliberately larger than any gap between elements within the same post — the object boundary (see boundary vocabulary in [doctrine.md](doctrine.md)) is drawn by rhythm, not a line.

## Pinterest feed (mobile/web)

- Reads as a card grid at a glance but isn't one: image and text sit on a fully transparent background, with no bounding box, stroke, or container shape.
- Proves a grid is an alignment primitive, not a card primitive (see primitives in [layout-responsive.md](layout-responsive.md)) — grid gutters alone communicate item boundaries.

## What both share

- Repetitive, homogeneous content with one dominant media element per unit — exactly the condition the container policy in [doctrine.md](doctrine.md) identifies as suited to a cardless treatment.
- Neither app is boundaryless: focus states, selection, and interactive controls (like/follow/save) remain fully legible without literal enclosure.

## When this precedent does not apply

Heterogeneous, independently portable, or overlapping objects (e.g. a dashboard of unrelated widgets, a kanban board) are the cases [doctrine.md](doctrine.md) and [definitions-operating-model.md](definitions-operating-model.md) already carve out as valid card use. Instagram/Pinterest's repetitive single-media-anchor structure is not evidence that cards are never justified — apply the container decision test in SKILL.md before defaulting either way.
