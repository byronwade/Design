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