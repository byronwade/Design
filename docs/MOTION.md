# Motion

Motion explains change; it is not ambient decoration.

Before adding animation, answer:

- How often will the user experience it?
- What does it explain: feedback, continuity, state, spatial relationship, direct manipulation, or rare delight?
- What is the shortest duration that still reads clearly?
- Can the user interrupt or reverse it?
- How does it behave for keyboard, pointer, touch, and reduced motion?
- Would static feedback work better?

## Technique ladder

1. CSS transition.
2. CSS `@starting-style` for simple entry.
3. CSS keyframes.
4. Web Animations API.
5. Approved motion library only for springs, gestures, layout transitions, or coordinated exit behavior.

Prefer `transform` and `opacity`. Never use `transition: all`.

High-frequency keyboard actions should normally be instant. Tooltips and menus are fast. Dialogs and drawers can be slightly slower. Storytelling motion can be longer only when comprehension benefits.

## Direct manipulation

Gesture-driven movement tracks the pointer directly, preserves initial grab offset, remains interruptible, uses pointer capture where appropriate, and may incorporate velocity/momentum when it improves physical continuity. Rubber-banding or spring behavior should clarify boundaries, not perform.

Dragging must have a non-drag alternative when dragging is not essential.

## Reduced motion

Reduce or replace large positional transitions, zoom, blur, parallax, repetitive animation, and depth movement. Preserve useful state feedback through opacity, color, or immediate changes.

Motion review reports purpose, frequency, before/after behavior, token use, interruption, reduced-motion behavior, performance, and whether the result needs a visual feel-check.