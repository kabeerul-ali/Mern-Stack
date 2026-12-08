# HTML Lesson 06 — Images and Responsive Image Basics

**Status:** Completed lesson notes  
**Module:** HTML  
**Prerequisites:** Document structure, attributes, links

## Learning objectives

- Embed images using `<img>`
- Choose useful alternative text
- Understand image paths and intrinsic dimensions
- Make images responsive
- Use `figure`, `figcaption`, `srcset`, `sizes`, and `picture`
- Apply loading and performance best practices

## 1. The image element

HTML embeds an image with the void element `<img>`; it has no closing tag.

```html
<img src="./images/profile.jpg" alt="Kabeer standing outdoors">
```

- `src`: image resource URL/path.
- `alt`: text alternative conveying the image's meaning or purpose.
- `width` and `height`: intrinsic dimensions, often expressed in CSS pixels, help the browser reserve space and reduce layout shift.

## 2. Paths

```html
<!-- Relative to the current document -->
<img src="./images/logo.png" alt="Company logo">

<!-- Root-relative -->
<img src="/assets/banner.webp" alt="Summer banner">

<!-- Absolute URL -->
<img src="https://example.com/photo.jpg" alt="Mountain landscape">
```

Use reliable project paths and keep assets organized. A URL can fail because of a typo, wrong casing, missing file, or inaccessible server.

## 3. Alternative text and accessibility

Alt text is not a caption or a generic label; it is a textual replacement for the image's relevant information.

```html
<img src="team.jpg" alt="The product team gathered around a table">
<img src="decorative-divider.svg" alt="">
```

- Meaningful informative image: describe its relevant meaning concisely.
- Decorative image that adds no information: use `alt=""`.
- Image used as a link/button: alt should communicate the action or destination.
- Avoid phrases such as “image of” unless that detail is useful.
- Do not omit alt casually; empty alt explicitly marks decoration.

## 4. Responsive images with CSS

```css
img {
  max-width: 100%;
  height: auto;
  display: block;
}
```

`max-width: 100%` prevents an image from overflowing its containing block; `height: auto` preserves its aspect ratio. Set a deliberate container width where needed.

## 5. Figure and caption

Use `figure` for self-contained media/content that can be referenced independently, and `figcaption` for its caption.

```html
<figure>
  <img src="./images/solar-system.jpg"
       alt="The planets arranged by distance from the Sun"
       width="1200" height="675">
  <figcaption>Our solar system, shown in order.</figcaption>
</figure>
```

A caption is visible content; alt text serves as an accessible alternative. They are not interchangeable.

## 6. Responsive source selection: srcset and sizes

The browser can select an appropriate image candidate from `srcset`.

```html
<img
  src="photo-800.jpg"
  srcset="photo-400.jpg 400w, photo-800.jpg 800w, photo-1200.jpg 1200w"
  sizes="(max-width: 600px) 100vw, 800px"
  width="1200"
  height="800"
  alt="A hiker crossing a mountain ridge">
```

- The `w` descriptor states each candidate's intrinsic width.
- `sizes` describes the expected rendered slot width at different conditions.
- The browser considers slot size, device pixel ratio, network and other factors.
- Do not mix width descriptors and density descriptors in one srcset.

For density selection, a simpler example is:

```html
<img src="logo-1x.png" srcset="logo-2x.png 2x"
     alt="Acme" width="160" height="40">
```

## 7. Art direction with picture

Use `picture` when different crops or formats are appropriate for different conditions. It contains source choices and a fallback img.

```html
<picture>
  <source media="(max-width: 600px)" srcset="portrait-crop.jpg">
  <source type="image/avif" srcset="landscape.avif">
  <img src="landscape.jpg" alt="A coastal town at sunset"
       width="1200" height="800">
</picture>
```

- `srcset` on img usually offers resolution/size alternatives of the same image.
- `picture` can provide art direction or format alternatives.
- The nested `img` is required as the fallback and supplies the alt text.

## 8. Loading and performance

```html
<img src="gallery-1.webp" alt="A red bicycle beside a wall"
     width="900" height="600" loading="lazy">
```

- Lazy-load below-the-fold images when appropriate.
- Do not lazy-load the likely Largest Contentful Paint/hero image; it may delay rendering.
- Use appropriately sized compressed assets and modern formats where supported.
- Specify width and height to reserve layout space.
- Use descriptive filenames and avoid unnecessarily huge source files.

## 9. Common mistakes

- Writing `alt="image"` instead of describing meaning.
- Leaving alt missing on informative images.
- Using `height: 100%` without a sizing context and distorting the image.
- Forgetting a fallback `img` inside `picture`.
- Lazy-loading every image, including the hero.
- Serving desktop-sized images to every mobile device.
- Treating visible caption and alt text as the same thing.

## 10. Interview quick answers

**What is alt text?** A text alternative that conveys an image's relevant meaning or function when it cannot be perceived.

**Why width and height attributes?** They establish the image's aspect ratio/dimensions early so the browser can reserve space and reduce layout shifts.

**srcset vs picture?** srcset lets the browser choose among candidates; picture enables source selection, including media-based art direction and format alternatives, with img fallback.

**What does loading="lazy" do?** Defers loading an image until it is near the viewport; useful for off-screen content, not usually the primary hero image.

**How do you make an image responsive?** Commonly `max-width:100%; height:auto`, and optionally srcset/sizes to choose suitable resources.

## Practice task

Build a responsive three-image project gallery:
1. Use three local image assets and meaningful alt text.
2. Include one figure with a figcaption.
3. Provide at least one srcset with width descriptors and a useful sizes value.
4. Set width and height attributes.
5. Lazy-load images below the fold, not the hero.
6. Test narrow mobile and wide desktop viewports.
7. Verify paths and accessibility using browser devtools.

## Completion checklist

- [x] Lesson explained
- [x] Quiz reviewed
- [x] Practice confirmed by learner
- [x] Notes committed to repository
