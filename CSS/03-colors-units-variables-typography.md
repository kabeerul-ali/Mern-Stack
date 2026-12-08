# CSS Lesson 03 — Colors, Units, Variables and Typography

## 1. Color formats

CSS supports multiple color notations:

```css
.title { color: red; }
.hex { color: #3366cc; }
.rgb { color: rgb(51 102 204); }
.alpha { color: rgba(51, 102, 204, 0.5); }
.hsl { color: hsl(220 60% 50%); }
```

- Named colors: convenient but limited palette.
- HEX: commonly `#RRGGBB`; shorthand such as `#abc` is supported.
- RGB/RGBA: red, green, blue channels with optional alpha transparency.
- HSL: hue, saturation and lightness; useful for creating related shades.
- Modern CSS also supports alpha with slash syntax, e.g. `rgb(20 30 40 / 50%)`.

## 2. CSS units

### Absolute
- `px`: CSS pixel; commonly used for borders and fine details.

### Relative
- `%`: relative to a property's contextual reference (often parent/container dimensions, but the reference depends on the property).
- `em`: relative to the element's computed font size for font-size; for many other properties it is based on that element's font size.
- `rem`: relative to the root element's font size.
- `vw`, `vh`: viewport width/height percentages.
- `dvh`: dynamic viewport height, useful where mobile browser UI changes viewport size.
- `ch`: approximate width of the “0” glyph in the current font; useful for text measure.
- `fr`: fractional share of available space in CSS Grid tracks.

Prefer scalable units where appropriate; do not mechanically replace every px value.

## 3. CSS custom properties (variables)

Declare reusable values, commonly on `:root`:

```css
:root {
  --color-primary: #6c5ce7;
  --color-surface: #171923;
  --space-md: 1rem;
  --radius-card: 12px;
}

.button {
  background: var(--color-primary);
  padding: var(--space-md);
  border-radius: var(--radius-card);
}
```

Custom properties inherit and can be changed at runtime/cascade scope. A fallback can be supplied:

```css
color: var(--text-color, #222);
```

## 4. Typography

```css
body {
  font-family: Inter, system-ui, sans-serif;
  font-size: 1rem;
  line-height: 1.6;
  color: #f4f4f5;
}

h1 {
  font-size: clamp(2rem, 5vw, 3.5rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.1;
}

p { text-align: left; }
```

Key properties:
- `font-family`: preferred fonts and fallback stack.
- `font-size`: text size.
- `font-weight`: thickness (available values depend on font).
- `line-height`: line box height; unitless values scale with font size.
- `letter-spacing`: spacing between glyphs.
- `text-align`, `text-decoration`, `text-transform`: text presentation.

## 5. Responsive sizing with clamp()

`clamp(minimum, preferred, maximum)` constrains a value between a lower and upper bound.

```css
h1 {
  font-size: clamp(2rem, 4vw + 1rem, 4rem);
}
```

The middle expression is fluid, but the result never drops below 2rem or exceeds 4rem.

## 6. Web fonts

A font stack provides fallbacks:

```css
font-family: "Inter", "Segoe UI", Arial, sans-serif;
```

You may load a hosted font using a stylesheet link in HTML or an `@font-face` declaration for self-hosted fonts. For production, consider privacy, licensing, performance, and font-display behavior; avoid blindly importing remote fonts from CSS.

## Practice — themed profile card

Create a profile card using an external stylesheet:
1. Define at least four custom properties in `:root` for primary, background, text and spacing.
2. Use HEX plus one RGB/HSL color format.
3. Apply `rem`, `em`, `%` and `px` intentionally.
4. Give the heading a responsive `clamp()` size.
5. Set a readable font stack, unitless line-height and font-weight hierarchy.
6. Check it at narrow and wide viewport sizes.

## Interview quick review

- `em` and `rem` differ in their reference font size; rem uses the root.
- Custom properties use the `--name` syntax and are read with `var()`.
- `clamp()` limits a fluid value within minimum and maximum bounds.
- `vh` is based on viewport height; `dvh` tracks the dynamic viewport.
- `line-height: 1.5` means line-height is 1.5 times the element's computed font size.
