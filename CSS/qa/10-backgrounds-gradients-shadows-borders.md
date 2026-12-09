# CSS Lesson 10 — Interview Questions and Answers

## 1. What is the difference between `background-image` and an `img` element?
Background imagery is generally decorative and doesn't provide alternative text. An `img` is content, supports `alt`, intrinsic sizing and accessibility semantics.

## 2. What does `background-size: cover` do?
It scales the image until the background painting area is completely covered. The aspect ratio is preserved, so parts may be cropped.

## 3. What does `contain` do?
It scales the image so its entire image area fits inside the container, preserving its aspect ratio; unused space can remain.

## 4. Are CSS gradients colors or images?
They are generated image values, so they are used with properties such as `background-image` and can be layered with image URLs.

## 5. Name three gradient types.
Linear (along a line), radial (from a center), and conic (around a center).

## 6. Which comma-separated background layer is painted on top?
The first layer.

## 7. Explain box-shadow syntax.
It includes horizontal offset, vertical offset, optional blur radius, optional spread radius, color and optional `inset`. Multiple shadow layers can be comma-separated.

## 8. Does box-shadow affect layout dimensions?
No; it is painted outside/inside the box and doesn't reserve layout space. Borders, unlike shadows, participate in box sizing.

## 9. Difference between opacity and RGBA/alpha background?
Opacity affects the rendered element and descendants as a group, often creating a stacking context. Alpha in a background color makes only that color translucent, leaving foreground content opaque.

## 10. How do you create a dark image overlay without extra markup?
Use a layered background: a translucent linear-gradient as the first layer, followed by the image URL as the lower layer.

## 11. What does border-radius: 50% do?
It rounds corners to half the relevant dimensions. A square becomes circular; a rectangle becomes elliptical.

## 12. What is a common contrast issue with hero backgrounds?
Text may blend into bright or detailed imagery. Use a suitable overlay, gradient, solid surface or text shadow and verify contrast.

## Quiz answer key
1. `background-size: cover` — fills container; cropping may happen.
2. `radial-gradient()` — radiates from a center.
3. `opacity` — affects whole element including descendants.
4. First listed background layer — painted above later layers.
5. `inset` — inner shadow.
6. Gradient — a CSS image value.

## Practice review checklist
- Overlay is layered above the image.
- Hero heading remains readable at multiple breakpoints.
- Circle avatar has equal width/height or aspect ratio 1.
- Alpha surface does not fade child text.
- Shadows are subtle and consistent across components.
