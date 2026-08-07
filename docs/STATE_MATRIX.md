# State matrix

Every canonical component and pattern is reviewed as a state machine, not as a default screenshot.

## Required state classes

- default and populated
- hover where a fine pointer exists
- keyboard focus
- pressed or active where meaningful
- selected distinct from focus
- disabled
- loading or refreshing
- empty and no-results
- validation error
- system error and recovery
- permission denied or restricted
- destructive confirmation where applicable
- sparse, normal, and dense data
- long labels, long values, and localization expansion
- light and dark themes
- reduced motion
- narrow touch viewport and wide pointer viewport

## Interaction rule

Critical actions must remain discoverable without hover, right-click, or keyboard shortcuts. Accelerators can duplicate visible actions; they cannot replace them.

## Evidence rule

Canonical specimens and visual tests should cover the smallest set of states that proves the component contract. Behavior tests cover semantics and transitions; screenshot tests cover geometry and visual drift. Do not use screenshots as the only accessibility or correctness proof.
