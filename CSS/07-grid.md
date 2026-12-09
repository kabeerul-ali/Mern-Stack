# CSS Lesson 07 — CSS Grid

## Learning objectives
- Explain Grid as a two-dimensional layout system.
- Define rows, columns, tracks, gaps and grid lines.
- Build responsive layouts with `repeat()`, `fr`, `minmax()`, and auto-placement.
- Place items explicitly and define named areas.

## 1. What is CSS Grid?
CSS Grid is a layout system designed to control rows and columns together. Flexbox is primarily one-dimensional (a row or a column); Grid handles two-dimensional layouts.

```css
.container {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 16px;
}
```

## 2. Grid tracks and sizing
```css
.grid {
  display: grid;
  grid-template-columns: 200px 1fr 2fr;
  grid-template-rows: auto 180px;
  gap: 12px 20px; /* row-gap column-gap */
}
```
- A **track** is a row or column.
- `fr` distributes available space proportionally after fixed/intrinsic sizing.
- `repeat(3, 1fr)` repeats equal tracks.
- `minmax(220px, 1fr)` sets a minimum and flexible maximum.

## 3. Responsive auto-placement
```css
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1rem;
}
```
- `auto-fit` collapses empty tracks so occupied tracks can expand.
- `auto-fill` preserves the potential empty tracks.
- This pattern often creates responsive card grids without a breakpoint.

## 4. Explicit item placement
```css
.featured {
  grid-column: 1 / 3; /* grid lines: span two columns */
}
.tall {
  grid-row: span 2;
}
```
Grid lines are numbered from 1. Placement can use line numbers, named lines, or `span`.

## 5. Named template areas
```css
.dashboard {
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr);
  grid-template-areas:
    "header header"
    "sidebar main";
  gap: 1rem;
}
.header { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main { grid-area: main; }
```
Every named area must form a rectangular region. A dot (`.`) represents an empty cell.

## 6. Alignment
- `justify-items`: align items inside their grid areas on the inline axis.
- `align-items`: align items inside their areas on the block axis.
- `place-items`: shorthand for align-items and justify-items.
- `justify-content` / `align-content`: align the whole grid when there is extra container space.
- `place-content`: shorthand for align-content and justify-content.

## 7. Grid vs Flexbox
Use Grid when the layout needs coordinated rows and columns (dashboard, gallery, page shell). Use Flexbox for arranging items along one axis (navigation, button groups, toolbars). They work well together.

## Common mistakes
- Forgetting `display: grid` on the parent.
- Confusing item alignment with whole-grid alignment.
- Using fixed widths that cause overflow on narrow screens.
- Assuming `fr` means a percentage of the viewport; it distributes available grid space.
- Creating non-rectangular named areas.

## Practice task
Build a responsive admin dashboard using Grid:
1. Header spanning full width.
2. Sidebar and main content.
3. Four statistic cards with `repeat(auto-fit, minmax(...))`.
4. Recent activity section spanning two columns on wide screens.
5. Use `minmax(0, 1fr)` where needed to prevent content-driven overflow.
6. Verify it at narrow and wide viewport widths.

## Interview quick revision
- Grid is a two-dimensional layout system.
- `fr` is a fraction of remaining available space.
- `repeat()` avoids repeating track definitions.
- `minmax()` constrains a track's minimum and maximum.
- `auto-fit` collapses empty tracks; `auto-fill` keeps them.
- `grid-column: 1 / 3` spans from line 1 to line 3.
- `justify-items` aligns children; `justify-content` aligns the grid tracks as a group.
