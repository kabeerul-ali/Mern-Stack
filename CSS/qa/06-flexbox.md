# CSS Lesson 06 — Interview QA

## 1. What is Flexbox?
A one-dimensional CSS layout system that aligns and distributes items along a row or column.

## 2. How do you create a flex container?
Apply `display: flex` or `display: inline-flex` to its parent.

## 3. Main axis vs cross axis?
The main axis is determined by flex-direction; the cross axis is perpendicular to it.

## 4. justify-content vs align-items?
justify-content aligns/distributes items along the main axis. align-items sets their default alignment on the cross axis.

## 5. What do flex-grow, flex-shrink and flex-basis do?
Grow distributes positive free space; shrink controls proportional shrinking; basis sets the initial main-size basis.

## 6. What does flex-wrap do?
It allows flex items to move onto additional flex lines instead of remaining on one line.

## 7. align-items vs align-content?
align-items aligns items within their line. align-content distributes multiple flex lines in the cross axis when there is extra space.

## 8. What is align-self?
It overrides align-items for a particular flex item.

## 9. Does order change the HTML order?
No. It changes visual order only; source and assistive-technology order remain based on DOM structure.

## 10. Flexbox vs Grid?
Flexbox is primarily one-dimensional; Grid is designed for two-dimensional row-and-column layouts. They can be combined.

## Practice review
- [ ] Navbar items align and wrap appropriately.
- [ ] Cards adapt to viewport width.
- [ ] Main/cross axis changes are understood.
- [ ] Layout uses gap consistently.
- [ ] DOM order remains meaningful.
