# CSS Lesson 08 — Responsive Design and Media Queries

## Learning objectives
- Design layouts that adapt to available viewport space.
- Apply mobile-first media queries.
- Use fluid sizing and responsive images.
- Diagnose and prevent horizontal overflow.

## 1. Responsive design
Responsive design adapts layout, typography, spacing and media to different viewport widths and user contexts rather than assuming one fixed screen.

Add this viewport declaration inside the HTML `head`:
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

## 2. Media queries
```css
.cards { display: grid; grid-template-columns: 1fr; gap: 1rem; }

@media (min-width: 600px) {
  .cards { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (min-width: 900px) {
  .cards { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
```
Choose breakpoints when the content/layout needs them; avoid treating device labels as rigid rules. Mobile-first starts with the narrow layout and progressively enhances it.

## 3. Fluid sizing
- `%`: relative to a containing block in the relevant sizing context.
- `vw` / `vh`: viewport dimensions.
- `rem`: root font-size relative.
- `min()`, `max()`, and `clamp()`: fluid values with constraints.

```css
.wrapper {
  width: min(100% - 2rem, 1200px);
  margin-inline: auto;
}
h1 { font-size: clamp(1.6rem, 4vw, 3rem); }
```

## 4. Responsive images
```css
img {
  display: block;
  max-width: 100%;
  height: auto;
}
.card-image {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}
```
Use `object-fit: cover` when the image should fill a defined frame and cropping is acceptable.

## 5. Avoid overflow
```css
*, *::before, *::after { box-sizing: border-box; }
.grid-child { min-width: 0; }
.long-text { overflow-wrap: anywhere; }
```
Prefer `minmax(0, 1fr)` for flexible Grid tracks when long content might force them wider. Do not add `overflow-x: hidden` blindly; find and fix the overflowing element.

## 6. Practical responsive checklist
- Verify viewport meta is present.
- Test at narrow widths (e.g. 320px), tablet and wide desktop.
- Check navigation, forms, cards, tables and images.
- Ensure text remains readable and controls usable.
- Inspect horizontal scrolling and oversized fixed widths.
- Consider keyboard access and reduced-motion preferences for responsive interactions.

## Practice task
Make the Lesson 07 dashboard responsive:
1. One-column cards on small screens.
2. Two columns at a suitable tablet breakpoint.
3. Three/four columns at a wider breakpoint.
4. Sidebar collapses or becomes hidden on narrow layouts.
5. Header and action controls wrap without clipping.
6. Test around 320px width and remove unintended horizontal scroll.

## Common mistakes
- Designing only for popular device widths.
- Using many arbitrary breakpoints without content justification.
- Setting fixed widths/heights that clip content.
- Assuming `100vw` always fits inside a page with a scrollbar.
- Hiding overflow instead of resolving the actual cause.
