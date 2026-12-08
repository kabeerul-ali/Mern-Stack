# HTML Lesson 06 — Images: Practice and Interview QA

## Fundamentals

1. **Which attribute specifies an image resource?**  
   `src`.

2. **What should alt be for a purely decorative image?**  
   `alt=""` (empty string), so assistive technology can skip it.

3. **What does srcset do?**  
   Provides alternative image candidates so the browser can select a suitable resource.

4. **Why include width and height?**  
   Helps reserve layout space and reduce unexpected layout shift.

5. **What is the purpose of figure and figcaption?**  
   Group self-contained media with an associated visible caption.

## Responsive images

6. **What is the role of sizes?**  
   It describes the expected rendered slot width for width-descriptor srcset candidates under different conditions.

7. **When is picture useful?**  
   For art direction, media-dependent sources, or format alternatives, with an img fallback.

8. **Does srcset guarantee the smallest image will be selected?**  
   No. Browser selection considers slot size, pixel density, network and implementation heuristics.

## Performance and accessibility

9. **Should every image use loading="lazy"?**  
   No. Avoid lazy-loading the primary above-the-fold/hero image; lazy-load suitable off-screen images.

10. **Is alt="image" useful?**  
    Usually not; it adds no meaningful description.

11. **How do you prevent an image from overflowing its parent?**  
    Common CSS: max-width:100%; height:auto.

12. **Does figcaption replace alt?**  
    No. Caption is visible contextual text; alt is the accessible text alternative for the image.

## Practical challenge

Create a gallery with three images, useful alt values, one figure/caption, responsive CSS, srcset/sizes, explicit dimensions and appropriate lazy loading. Confirm no broken assets and no horizontal overflow on mobile.
