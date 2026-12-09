# CSS Lesson 12 — Images, Object-Fit, Aspect-Ratio, Clipping and Filters

## Learning objectives
- Choose semantic HTML images or decorative CSS backgrounds appropriately.
- Control image fitting and focal position.
- Build stable responsive image containers.
- Apply clipping shapes and visual filters.
- Improve accessibility, loading performance and layout stability.

## 1. HTML img vs CSS background-image
Use `<img>` when the image conveys content: product photos, profile pictures, article images and diagrams. Provide useful alternative text.

```html
<img src="product.jpg" alt="Black wireless headphones" width="600" height="400">
```

For decorative images, use empty alt text (`alt=""`) so assistive technology can skip them. Use CSS `background-image` for decorative hero artwork, textures and patterns; background images do not provide the same semantic alternative text as an img element.

```css
.hero {
  background-image: url("hero.jpg");
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
}
```

## 2. object-fit
The `object-fit` property controls how replaced content such as an img or video fits its content box. Give the element a usable box (for example width and height or aspect-ratio).

- `cover`: fills the box while preserving ratio; content may be cropped.
- `contain`: shows the complete image; empty space may remain.
- `fill`: fills the box but may distort the image.
- `none`: uses the object's natural size.
- `scale-down`: behaves like whichever is smaller between `none` and `contain`.

```css
.product-image {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}
.logo-image { object-fit: contain; }
```

Choose based on content: avatars often use cover, logos commonly use contain, and detailed product images may need contain to avoid cropping.

## 3. object-position
Controls the alignment of the replaced content within its box, especially useful when cover crops important details.

```css
.avatar {
  object-fit: cover;
  object-position: center top;
}
.product-image { object-position: 70% 40%; }
```

Values can be keywords, percentages or lengths.

## 4. aspect-ratio
Sets a preferred width-to-height ratio:

```css
.square { aspect-ratio: 1 / 1; }
.video { aspect-ratio: 16 / 9; }
.portrait { aspect-ratio: 3 / 4; }
```

It is useful for responsive thumbnails, cards and video frames. It is a preferred ratio, not an unconditional guarantee if other sizing constraints or content force a different size.

## 5. Responsive images and layout stability
A common baseline:

```css
img {
  max-width: 100%;
  height: auto;
}
```

HTML `width` and `height` attributes communicate intrinsic dimensions and help browsers reserve layout space, reducing cumulative layout shift (CLS). Use `srcset` and `sizes` to let the browser select an appropriate resolution:

```html
<img
  src="photo-800.jpg"
  srcset="photo-400.jpg 400w, photo-800.jpg 800w, photo-1200.jpg 1200w"
  sizes="(max-width: 600px) 100vw, 50vw"
  width="1200"
  height="800"
  alt="Mountain landscape">
```

Use `loading="lazy"` for images that are likely below the fold. Avoid lazy-loading the critical hero/LCP image without a reason; it can delay the main visual content.

## 6. clip-path
Clips the visible region to a geometric shape; it does not change the element's underlying layout box.

```css
.circle { clip-path: circle(50%); }
.ellipse { clip-path: ellipse(45% 35% at 50% 50%); }
.banner {
  clip-path: polygon(0 0, 100% 0, 100% 75%, 70% 100%, 0 85%);
}
```

Use it for decorative image masks, angled banners and custom visual shapes. Ensure clipping does not hide focus indicators or important content.

## 7. filter
Filters modify the rendered appearance:

```css
.photo {
  filter: grayscale(100%) contrast(1.1);
}
.photo:hover {
  filter: grayscale(0) brightness(1.05);
}
```

Common functions:
- `grayscale(100%)`: remove color.
- `blur(4px)`: blur.
- `brightness(1.2)`: brighten.
- `contrast(1.3)`: increase contrast.
- `sepia(80%)`: warm vintage tone.
- `saturate(1.5)`: increase saturation.
- `hue-rotate(90deg)`: rotate hue.
- `invert(100%)`: invert colors.
- `opacity(50%)`: filter opacity.
- `drop-shadow(0 5px 8px #0005)`: shadow following non-transparent shape.

Multiple filter functions can be chained. `filter: drop-shadow()` can follow a transparent PNG's alpha silhouette; `box-shadow` shadows the element's box.

## 8. Practical image card
```html
<article class="product-card">
  <div class="image-wrap">
    <img src="headphones.jpg" alt="Wireless headphones"
         width="800" height="600" loading="lazy">
  </div>
  <h2>Wireless Headphones</h2>
  <p>Premium audio experience.</p>
</article>
```

```css
.product-card {
  max-width: 340px;
  padding: 16px;
  border-radius: 18px;
  background: #151827;
  color: white;
}
.image-wrap {
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 12px;
}
.image-wrap img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 300ms ease, filter 300ms ease;
}
.product-card:hover img {
  transform: scale(1.06);
  filter: saturate(1.15);
}
```

The wrapper clips the zoomed image to its rounded boundary. Provide keyboard focus feedback for interactive cards; do not rely only on hover.

## 9. Avatar example
```css
.user-avatar {
  width: 96px;
  aspect-ratio: 1;
  object-fit: cover;
  object-position: center;
  border-radius: 50%;
  border: 3px solid #d6b476;
}
```

## Accessibility and performance checklist
- Give meaningful images descriptive alt text; use empty alt for decorative img elements.
- Prefer HTML img for meaningful content and CSS backgrounds for decoration.
- Reserve image space with width/height or a stable aspect-ratio container.
- Use modern compressed formats such as WebP/AVIF where supported, with suitable fallbacks where required.
- Use responsive source candidates for large images.
- Lazy-load offscreen images, not automatically every critical image.
- Avoid excessive large blur/filter effects and unnecessary animation.
- Ensure focus indicators and meaningful image content are not clipped.

## Common mistakes
- Using cover for a logo and cropping its edges.
- Forgetting to size the image box before expecting object-fit behavior.
- Using a background image for meaningful content without an accessible alternative.
- Omitting intrinsic dimensions and causing layout shifts.
- Lazy-loading the primary hero image and delaying the largest contentful paint.
- Assuming clip-path changes layout geometry.

## Practice
1. Create a responsive three-column image gallery.
2. Give all thumbnails a consistent aspect ratio.
3. Use cover and tune object-position for a portrait.
4. Fit a logo using contain.
5. Create a circular avatar and a diagonal clip-path banner.
6. Add grayscale-to-color hover/focus effects.
7. Add width/height and lazy loading to below-the-fold images.

## Interview quick answers
1. **cover vs contain?** Cover fills and may crop; contain preserves the whole image and may leave space.
2. **object-fit vs background-size?** object-fit sizes content inside replaced elements; background-size sizes CSS background images.
3. **aspect-ratio?** A preferred width-to-height ratio useful for stable responsive boxes.
4. **clip-path?** Defines which portion of an element is visible.
5. **drop-shadow vs box-shadow?** drop-shadow can follow alpha transparency; box-shadow follows the element's box.
6. **Why width and height on img?** They communicate intrinsic dimensions and reserve layout space.
7. **When lazy-load?** Usually offscreen images, not critical above-the-fold content.
