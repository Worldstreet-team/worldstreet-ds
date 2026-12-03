# Platform adaptation

Preserve user goal, semantic hierarchy, content priority, state model, accessibility intent, and brand character. Vary navigation placement, density, gestures, window behavior, system integration, motion, feedback, and control appearance.

Record viewport/posture, viewing distance, input precision, session length, interruption, environment, performance, safe areas, and conventions.

- **Mobile:** reach, interruption, keyboard, system gestures, dynamic type, offline continuity.
- **Tablet/foldable:** posture, hinge, multiwindow, stylus, keyboard transition, panes.
- **Desktop:** resize, pointer, keyboard depth, menus, windows, dense data, drag/drop.
- **Web:** reflow, zoom, URL/history, progressive enhancement, varied input.
- **Watch/glanceable:** brief attention, few actions, large targets, rotary, glance privacy.
- **TV/remote:** viewing distance, overscan, spatial focus, low text density.
- **Automotive:** constrained attention, motion, voice, large targets, safety rules.
- **Kiosk:** reach, privacy, reset, durability, timeout, unfamiliar users.
- **Spatial/AR/VR:** real depth/occlusion, gaze/gesture alternatives, comfort, anchoring.
- **Embedded/industrial:** reliability, gloves, noise, harsh light, latency, hardware controls.
- **Voice-first:** intent names, synonyms, disambiguation, confirmation, interruption, privacy, and audible status.

Universality means shared semantic decisions and explicit transformations—not identical interfaces.


## Input adaptation

Map functionality across supported inputs:

| Input | Mandatory considerations |
| --- | --- |
| Touch | Target size, spacing, reach, gesture alternatives, accidental activation |
| Mouse/pointer | Hover as enhancement, precision, context menus, resize/drag cursors |
| Keyboard | Complete operation, shortcuts, focus order, escape behavior |
| Remote/D-pad | Strong visible focus, directional predictability, persistent context |
| Rotary/crown | Linear selection, acceleration, clear boundaries, haptic feedback |
| Voice | Intent synonyms, confirmation, correction, privacy, audible status |
| Stylus | Precision actions, hover where available, palm rejection, undo |
| Gaze/dwell | Large stable targets, dwell feedback, fatigue avoidance |
| Switch access | Sequential navigation, grouping, no time-dependent traps |

Support simultaneous inputs where the platform permits them. Define capability-based fallbacks rather than assuming device labels are sufficient.