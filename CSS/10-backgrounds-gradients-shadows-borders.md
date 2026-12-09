# CSS Lesson 10 — Backgrounds, Gradients, Shadows and Borders

## Learning objectives
- Compose layered backgrounds and image overlays.
- Use background sizing/positioning correctly.
- Build linear, radial and conic gradients.
- Understand borders, radius, shadows, opacity and color alpha.
- Apply these properties to polished UI without sacrificing readability.

## 1. Background model
CSS backgrounds paint behind an element's content and border. Background images may be raster images, SVGs, or CSS-generated gradients.

```css
.panel {
  background-color: #151827; /* fallback if image unavailable */
  background-image: url("cover.jpg");
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
}
```

- `background-color`: fallback/base color.
- `background-image`: image/gradient layer(s).
- `background-repeat`: repeat, repeat-x, repeat-y, no-repeat.
- `background-position`: position the image in its painting area.
- `background-size`: auto, cover, contain, or explicit dimensions.
- `background-attachment`: scroll, fixed, local (behavior varies with context).
- `background-origin`: box from which positioning starts.
- `background-clip`: region where background is painted.

### Cover vs contain
`cover` scales until the whole box is covered; cropping is possible. `contain` scales until the entire image fits; leftover space may remain. For decorative hero imagery, cover is common. For logos/product artwork that must remain entirely visible, contain is often preferable.

## 2. Layered backgrounds and overlays
Multiple background layers are comma-separated. The first layer is painted on top.

```css
.hero {
  background:
    linear-gradient(rgb(5 8 20 / 65%), rgb(5 8 20 / 85%)),
    url("hero.jpg") center / cover no-repeat;
}
```
This overlays a dark translucent gradient over a photograph without adding a separate overlay div. The color/image fallback still matters if the image fails.

A shorthand layer can combine image, position, size, repeat; position and size are separated by a slash.

## 3. Gradients
Gradients are CSS image values, not ordinary solid colors.

```css
.linear { background-image: linear-gradient(135deg, #7c3aed, #06b6d4); }
.radial { background-image: radial-gradient(circle at top, #f59e0b, #7c2d12); }
.conic  { background-image: conic-gradient(from 45deg, red, yellow, green, blue, red); }
```

- `linear-gradient(angle/direction, color-stops)`: transitions along a line.
- `radial-gradient(shape/size/position, stops)`: radiates from a center.
- `conic-gradient(from angle at position, stops)`: colors rotate around a center.
- Color stops can specify positions, e.g. `#111 20%, #9333ea 60%`.
- Repeating variants: `repeating-linear-gradient()`, `repeating-radial-gradient()`.

## 4. Borders and radius
```css
.card { border: 1px solid #30364a; border-radius: 16px; }
.circle { width: 100px; aspect-ratio: 1; border-radius: 50%; }
```
Border shorthand order is width, style, color (the components can be written in other orders). A border style such as solid/dashed/dotted is needed for a visible conventional border. Radius curves corners; on a non-square box, 50% creates an ellipse rather than a perfect circle.

## 5. Box shadow
```css
.card { box-shadow: 0 12px 35px 0 rgb(0 0 0 / 25%); }
.inset { box-shadow: inset 0 2px 8px rgb(0 0 0 / 30%); }
```
Conceptual order: offset-x, offset-y, optional blur, optional spread, color; `inset` changes it to an inner shadow. Multiple shadows are comma-separated. Shadows are visual decoration and do not change layout dimensions.

## 6. Text shadow
```css
.title { text-shadow: 0 3px 12px rgb(0 0 0 / 40%); }
```
Use restrained blur/offset. Too much glow reduces legibility and contrast.

## 7. Opacity vs alpha channel
```css
.whole { opacity: .5; }
.translucent-bg { background-color: rgb(255 255 255 / 12%); }
```
Opacity composites the whole element, including descendants, and can create a stacking context. Alpha on a background color makes that color translucent while child text remains fully opaque. Prefer alpha color for translucent surfaces/overlays.

## 8. Premium card pattern
```css
:root {
  --surface: #151827;
  --border: #2b3044;
  --accent: #d6b476;
}
.premium-card {
  background: linear-gradient(145deg, rgb(255 255 255 / 4%), transparent 55%), var(--surface);
  border: 1px solid var(--border);
  border-radius: 18px;
  box-shadow: 0 18px 45px rgb(0 0 0 / 22%);
  padding: 24px;
  transition: border-color 180ms ease, transform 180ms ease, box-shadow 180ms ease;
}
.premium-card:hover {
  border-color: var(--accent);
  transform: translateY(-4px);
  box-shadow: 0 24px 55px rgb(0 0 0 / 30%);
}
```

## Common pitfalls
- Using `cover` on artwork that must not crop.
- Forgetting that the first background layer is topmost.
- Confusing `opacity` (whole subtree) with alpha on background color.
- Treating gradients as `background-color`; gradients belong to image properties.
- Applying huge shadows to every component, harming visual hierarchy/performance.
- Using low-contrast text over photographs without an overlay.
- Assuming shadows/borders create extra layout spacing; border does affect box size unless box-sizing is accounted for, shadow does not.

## Practice
1. Make a hero with a photo and gradient overlay.
2. Build three cards with subtle borders, radius and shadows.
3. Make a square avatar circle and a rounded rectangular thumbnail.
4. Create a translucent nav surface using alpha rather than element opacity.
5. Try two stacked gradient layers and describe which one paints on top.
6. Compare cover and contain on a portrait and landscape image.

## Recap
Backgrounds provide layered visual surfaces; gradients are generated images; borders define edges; radius rounds corners; shadows suggest elevation. Use restraint and preserve readable contrast.
