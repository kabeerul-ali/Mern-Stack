# CSS Lesson 06 — Flexbox

## 1. Overview
Flexbox is a one-dimensional layout model for arranging and distributing items along a row or column. Set `display: flex` or `display: inline-flex` on a parent to establish a flex formatting context.

## 2. Axes and direction
- Main axis follows `flex-direction`.
- Cross axis is perpendicular to the main axis.
- `row` (default), `row-reverse`, `column`, `column-reverse`.

Changing direction changes which axis is main; it does not change the meaning of justify-content or align-items.

## 3. Container properties
- `justify-content`: distribution/alignment along main axis (flex-start, flex-end, center, space-between, space-around, space-evenly).
- `align-items`: default cross-axis alignment of items (stretch, flex-start, flex-end, center, baseline).
- `align-content`: distribution of multiple flex lines on cross axis; applies when there are multiple lines and extra cross-axis space.
- `flex-wrap`: nowrap (default), wrap, wrap-reverse.
- `gap`, `row-gap`, `column-gap`: spacing between flex items/lines.
- `flex-flow`: shorthand for direction and wrapping.

## 4. Flex item sizing
- `flex-grow`: how an item receives positive free space.
- `flex-shrink`: how it participates in shrinking when space is insufficient.
- `flex-basis`: initial main-size basis before free-space distribution.
- `flex`: shorthand for grow, shrink and basis; `flex: 1` is commonly used for equal flexible space.
- `align-self`: overrides the container's align-items for one item.
- `order`: changes visual order, not DOM/source order; avoid confusing keyboard and screen-reader order.

Example:
```css
.layout {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}
.card {
  flex: 1 1 250px;
}
```

## 5. Common layouts
Center an element:
```css
.parent {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 300px;
}
```

Responsive card row:
```css
.cards {
  display: flex;
  flex-wrap: wrap;
  gap: 1.25rem;
}
.card {
  flex: 1 1 250px;
}
```

## 6. Practice
Create a responsive dashboard:
1. Navbar with brand and navigation links.
2. Four dashboard cards that wrap on narrower screens.
3. Use gap rather than spacing hacks.
4. Align card content and place a card action at its bottom.
5. Test both row and column direction and observe axis changes.

## 7. Common mistakes
- Treating justify-content as always horizontal.
- Confusing align-items with align-content; align-content distributes flex lines.
- Expecting flex items to wrap without flex-wrap.
- Using visual order to replace meaningful DOM order.
- Forgetting flex items' sizing constraints; test min-width/overflow when content refuses to shrink.

## Interview review
1. Flexbox vs CSS Grid?
2. Main axis and cross axis?
3. justify-content vs align-items?
4. grow, shrink and basis?
5. flex-wrap and gap?
6. align-self and order?
