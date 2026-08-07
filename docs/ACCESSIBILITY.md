# Accessibility

Accessibility is architecture, not a final audit.

- Use semantic HTML before ARIA.
- Keyboard operation is complete and predictable.
- Every focusable element has visible `:focus-visible` treatment.
- Focus is not obscured by sticky/fixed content.
- Pointer targets meet WCAG 2.2 minimum sizing/spacing; aim for 44×44 CSS px for touch-first controls.
- Dragging has a single-pointer non-drag alternative when dragging is not essential.
- Status is never color-only.
- Forms have persistent labels, nearby instructions, and actionable errors.
- Dialogs manage, trap, and restore focus according to established patterns.
- Support zoom, reflow, text scaling, high contrast, and reduced motion.
- Do not use hover as the only way to discover essential actions.
- Test the accessibility tree and real keyboard paths, not only static lint output.

Accessible behavior is part of the primitive contract. Product pages should not need to reinvent it.

## What is checked mechanically

`npm run design:visual` runs axe over every specimen state in both themes (WCAG 2.0/2.1/2.2 A and AA). `npm run design:contrast` verifies every foreground/background pair the tokens declare, which axe cannot do — axe only sees pairs that happen to appear on screen.

Both were added after they found real defects, not as ceremony. The first run flagged 17 failing surfaces:

- `--ds-muted` cleared 4.5:1 on white and failed on every tinted surface — status alerts, selected rows, subtle panels.
- The dark accent badge failed on its own tint, because the dark palette had been derived by moving lightness rather than by re-checking the pairs.
- Control boundaries sat near 2:1, well under the 3:1 that WCAG 1.4.11 asks of a component boundary.

The last one produced a token: `--ds-border-control` for the boundary of an interactive control, kept distinct from `--ds-border`, which only groups and separates and may stay quiet. A separator and an input edge carry different obligations.

The interaction suite covers the behaviors axe cannot see, because axe never opens anything: every overlay takes focus, keeps it while open, closes on Escape, and returns focus to its trigger; menus and tabs operate from the keyboard; a tooltip appears on keyboard focus and is never the control's accessible name.

## What is not checked mechanically

Automated passes catch a minority of real problems. Screen-reader phrasing, whether an error message actually tells someone how to recover, and whether a flow makes sense without sight all need a person. Sticky positioning is released during screenshot capture, so focus-obscured-by-sticky-content is specifically not covered.

A green run means nothing was caught, not that nothing is wrong.