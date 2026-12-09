# CSS Lesson 12 — Interview QA and Quiz

## Interview questions with answers

### 1. What is the difference between an HTML img and CSS background-image?
Use img for meaningful content and provide alt text. Use background-image for decoration such as textures or hero artwork.

### 2. Explain object-fit cover and contain.
Cover fills the content box while preserving the image ratio, cropping if necessary. Contain displays the entire image and may leave unused space.

### 3. What does object-position do?
It controls the alignment of the image inside its content box, which is useful for adjusting the focal point when cropping occurs.

### 4. What is aspect-ratio?
It sets a preferred width-to-height ratio for an element, useful for responsive cards, thumbnails and video frames.

### 5. How do width and height attributes help images?
They communicate intrinsic dimensions so the browser can reserve space before the image loads, reducing layout shifts.

### 6. What does clip-path do?
It clips the visible part of an element to a circle, ellipse, polygon or other supported shape. It does not redefine the element's layout box.

### 7. filter drop-shadow vs box-shadow?
Drop-shadow follows the visible alpha silhouette of an image; box-shadow is based on the element's rectangular box.

### 8. When should loading="lazy" be used?
For non-critical images likely below the fold. Avoid delaying the primary hero/LCP image.

## Quiz
1. Which object-fit value can crop an image to fill its box?
2. Which property changes the focal alignment of an image?
3. What does aspect-ratio: 1 / 1 represent?
4. Which HTML attribute provides alternative text?
5. Which CSS feature creates a polygon-shaped visible region?
6. Which filter can create a shadow around transparent image content?
7. Why specify image width and height?
8. Should every image on a page be lazy-loaded?

## Answer key
1. cover.
2. object-position.
3. A square preferred ratio.
4. alt.
5. clip-path: polygon(...).
6. filter: drop-shadow(...).
7. To communicate intrinsic dimensions and reserve layout space, reducing layout shift.
8. No. Lazy-load appropriate offscreen images; avoid delaying critical hero content.

## Review task
Build a responsive image gallery and product card. Explain why each image uses cover or contain, how the focal point is controlled, and how the layout avoids shifts while images load.
