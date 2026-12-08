# CSS Lesson 05 — Interview QA

## 1. What does display control?
It defines how an element participates in layout and how its box is generated.

## 2. block vs inline vs inline-block?
Block starts a new line and accepts dimensions; inline participates in text flow and does not behave like a normal dimensioned box; inline-block flows inline while accepting width and height.

## 3. display:none vs visibility:hidden?
display:none removes the element from layout. visibility:hidden preserves its layout space while hiding it.

## 4. Is opacity:0 equivalent to display:none?
No. The element remains in layout and may remain interactive and focusable.

## 5. overflow:auto vs overflow:hidden?
auto provides scrolling when content overflows; hidden clips overflow and does not expose ordinary user scrolling controls.

## 6. relative vs absolute?
Relative remains in normal flow and offsets from its original position. Absolute is removed from normal flow and positioned against its nearest qualifying containing block.

## 7. What is fixed positioning?
It is removed from normal flow and normally anchored to the viewport, though transformed or similar ancestors may establish a containing block.

## 8. How does sticky work?
It stays in normal flow until a scroll threshold is reached, then sticks within its scroll container, subject to its inset and container boundaries.

## 9. Why can z-index fail?
The element may be constrained inside a stacking context; descendant z-index values are compared within that context, not globally.

## 10. Practice review checklist
- [ ] Sticky header behaves correctly while scrolling.
- [ ] Card badge anchors to the card, not the viewport.
- [ ] Floating support control stays visible.
- [ ] Scroll panel does not expand beyond its maximum height.
- [ ] Hidden-state comparison demonstrates layout and interaction differences.
