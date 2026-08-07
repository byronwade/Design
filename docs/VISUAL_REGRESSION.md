# Visual Regression

Visual regression turns design drift into a failing check instead of a memory problem.

Protect canonical specimens at representative desktop, laptop, narrow, and touch viewports. Include meaningful sparse, normal, dense, and error states where appearance changes materially.

Use stable data, deterministic fonts, disabled animations, and controlled clocks/network fixtures for screenshot tests. A baseline change requires deliberate review and should explain which design-system decision changed.

Screenshot tests are strongest for spacing, typography, borders, radii, shell geometry, icon alignment, responsive composition, and state presentation. They do not prove accessibility, semantics, keyboard behavior, or correctness; run those checks separately.

Prefer a small high-value canonical baseline set over thousands of fragile screenshots.