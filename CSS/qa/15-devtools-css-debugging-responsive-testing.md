# CSS Lesson 15 — DevTools and Debugging Interview QA

## Questions and answers

### 1. Styles vs Computed panel?
Styles shows matching declarations and their source rules; Computed shows final resolved property values.

### 2. Why is a declaration crossed out?
It is commonly overridden by another winning declaration or is not currently applicable. Inspect the active rule and cascade context.

### 3. How do you debug unexpected element width?
Inspect Box Model, box-sizing, width constraints, padding, border, margins and parent layout behavior.

### 4. How would you diagnose horizontal scrolling on mobile?
Use Device Toolbar, identify the overflowing node, and inspect fixed dimensions, intrinsic minimum sizes, long content, 100vw, padding and grid/flex constraints. Fix the cause instead of hiding it.

### 5. What do Flexbox/Grid overlays help with?
They visualize container layout, axes, alignment, tracks and item placement, making layout constraints easier to reason about.

### 6. Does DevTools editing change the source file?
Usually not. Live edits are temporary unless explicitly persisted through an applicable workflow. Make the permanent change in the project source.

### 7. How does Network help CSS debugging?
It shows whether stylesheets, images and fonts loaded, their status codes, URLs, caching and response details.

### 8. Is device emulation equivalent to real-device testing?
No. It approximates viewport and device characteristics; real browsers, hardware, touch behavior and keyboards may differ.

### 9. What is a reliable debugging sequence?
Reproduce, inspect, trace winning declarations/layout constraints, test a hypothesis, fix source, then validate at relevant breakpoints and accessibility states.

### 10. Why not use overflow-x:hidden as the first fix?
It can conceal clipped content and symptoms without addressing the underlying fixed sizing or intrinsic layout problem.

## Revision answer key
- Final resolved CSS: Computed panel.
- Spacing dimensions: Box Model.
- Viewport emulation: Device Toolbar.
- Failed font/image requests: Network panel.
- Crossed-out declaration: overridden or inapplicable rule.
- Permanent fix: source stylesheet/component.
- Layout overlays: Flexbox/Grid visual inspection.
- Correct overflow debugging: identify offending element and constraint first.

## Practice review
Confirm that each bug was reproduced, inspected, fixed in source and tested at desktop, tablet and mobile sizes. Also check keyboard focus and reduced motion.
