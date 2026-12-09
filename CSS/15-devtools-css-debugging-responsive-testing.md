# CSS Lesson 15 — Chrome DevTools, Debugging and Responsive Testing

## 1. Chrome DevTools
DevTools is the browser's built-in toolkit for inspecting DOM, CSS, JavaScript runtime behavior, network requests and viewport layouts. Open it with F12, Ctrl+Shift+I, or right-click an element and choose Inspect.

## 2. Elements and Styles panels
Elements displays the DOM tree. Styles displays matched CSS declarations and their source locations. Overridden declarations may appear crossed out. Temporarily toggle or edit declarations to test a hypothesis; these live edits generally do not modify your source files.

## 3. Computed styles
Computed shows the final resolved property values after cascade, inheritance and layout calculations. Use it when a declaration seems not to apply, percentage dimensions are confusing, or inherited/default styles are involved.

## 4. Box Model
Inspect content, padding, border and margin. With content-box, declared width is content width; padding and border add to its rendered size. With border-box, the declared width includes content, padding and border.
```css
*, *::before, *::after { box-sizing: border-box; }
```

## 5. Cascade and specificity debugging
When rules conflict, inspect the winning declaration and source location. Cascade resolution involves origin/importance, cascade layers, specificity and source order. Fix the responsible rule or boundary rather than routinely adding `!important`.

## 6. Flexbox and Grid overlays
DevTools layout overlays help inspect axes, alignment, tracks and placement. Check flex wrapping, shrink behavior, gaps, intrinsic minimum sizes and Grid track definitions. For flexible grid columns, `minmax(0, 1fr)` can prevent content's intrinsic minimum from forcing overflow.

## 7. Responsive Device Toolbar
Use Ctrl+Shift+M to emulate viewport sizes, orientation and some device capabilities. Test text wrapping, navigation, images, form controls, breakpoints and horizontal overflow. Emulation is useful but does not replace testing on real devices and browsers.

## 8. Horizontal overflow investigation
Common causes include fixed widths, long unbreakable content, intrinsic flex/grid minimums, images, padding combined with content-box, and 100vw sizing around scrollbars.
```css
.flex-child { min-width: 0; }
img { max-width: 100%; }
```
Do not blindly hide overflow; find and correct the element causing it.

## 9. Console and Network
Console reports JavaScript errors and warnings. Network helps diagnose missing CSS, image/font 404s, failed requests, caching and incorrect response types. Inspect the failed request URL and status before assuming a styling bug.

## 10. Vite source debugging
During development, Sources and Styles source links commonly map back to project files. Use filename and line references to locate the real stylesheet/component. Production source visibility depends on build configuration.

## 11. Accessibility and performance checks
Verify keyboard focus, color contrast, reduced-motion behavior and layout stability. Avoid expensive effects or premature optimization; measure and address real bottlenecks.

Reduced-motion example:
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```
Review global overrides carefully and ensure interactions remain understandable.

## 12. Repeatable debugging workflow
1. Reproduce the issue at a known viewport.
2. Inspect the element and its ancestors/children.
3. Review Styles, Computed and Box Model.
4. Identify the winning declaration or layout constraint.
5. Test a temporary change in DevTools.
6. Apply the fix in source code.
7. Verify desktop, intermediate and mobile sizes, keyboard behavior and neighboring components.

## Practice
Build a responsive card grid and intentionally introduce a width overflow, incorrect flex alignment, unexpected heading margin, missing image and font request. Diagnose each with DevTools, then fix the source. Verify multiple viewport sizes.

## Key takeaway
Debugging is a hypothesis-driven process: inspect evidence, identify the actual cause, test a targeted change, then validate the fix across contexts.
