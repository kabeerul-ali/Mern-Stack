# CSS Lesson 05 — Display, Overflow and Positioning

## 1. The display property
The `display` property controls how an element participates in layout.

- `block`: starts on a new line and normally occupies available inline width. Examples: `div`, `p`.
- `inline`: flows within text; width/height generally do not apply as expected. Examples: `span`, `a`.
- `inline-block`: flows inline but accepts width and height.
- `none`: removes the element from layout and accessibility tree in typical browser rendering.

## 2. Hiding elements
- `display: none` removes layout space.
- `visibility: hidden` keeps layout space but hides painting.
- `opacity: 0` makes it transparent but it can still receive pointer/keyboard interaction unless managed.

Do not use opacity alone to make interactive content inaccessible.

## 3. Overflow
When content exceeds its box:
- `visible`: content can spill outside (default).
- `hidden`: clips overflowing content.
- `auto`: adds scrolling when needed.
- `scroll`: provides scrolling mechanism even if not currently needed.

Use `overflow-x` and `overflow-y` for axis-specific control. Be careful: overflow can affect sticky positioning and clipping.

## 4. Positioning
- `static`: normal flow; offsets do not apply.
- `relative`: remains in normal flow; offsets visually shift it and it can establish a containing block for positioned descendants.
- `absolute`: removed from normal flow; positioned relative to its nearest qualifying positioned ancestor (or initial containing block).
- `fixed`: removed from flow and usually positioned relative to viewport; transforms/filters on ancestors can change its containing block.
- `sticky`: participates in flow, then sticks within its scroll container when threshold is reached; requires an inset such as `top: 0`.

## 5. z-index and stacking
`z-index` controls stack order within stacking contexts. A large z-index cannot escape its ancestor stacking context. Stacking contexts can be created by properties such as positioned elements with non-auto z-index, opacity below 1, transforms, and several other effects.

## 6. Example
```css
.card {
  position: relative;
  overflow: hidden;
}
.card__badge {
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 1;
}
.header {
  position: sticky;
  top: 0;
  z-index: 10;
}
.support {
  position: fixed;
  right: 20px;
  bottom: 20px;
}
.panel {
  max-height: 240px;
  overflow: auto;
}
```

## Practice
Build a responsive page containing:
1. A sticky header.
2. A card with an absolutely positioned “New” badge.
3. A fixed floating support button.
4. A bounded content panel that scrolls only when needed.
5. A demo comparing `display: none`, `visibility: hidden`, and `opacity: 0`.

## Common mistakes
- Expecting offsets to work on static positioning.
- Assuming absolute positioning is always relative to the viewport.
- Thinking z-index is globally comparable across all elements.
- Using `overflow: hidden` without considering clipping and sticky behavior.
- Hiding focusable controls with opacity but leaving them interactive.

## Interview revision
1. How do block, inline and inline-block differ?
2. What is the difference between display none and visibility hidden?
3. Compare overflow auto and hidden.
4. Explain relative vs absolute positioning.
5. How does sticky positioning behave?
6. Why may a large z-index still appear behind another element?
