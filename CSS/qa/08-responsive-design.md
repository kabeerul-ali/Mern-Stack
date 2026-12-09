# CSS Lesson 08 — Responsive Design Interview QA

1. **What is responsive design?**  
   A design approach where layout and content adapt fluidly to varying viewport sizes and conditions.

2. **What does the viewport meta tag do?**  
   It instructs mobile browsers to use the device-width viewport and specified initial scale.

3. **What is a media query?**  
   A conditional CSS rule that applies styles when media features, such as viewport width, match.

4. **Explain mobile-first.**  
   Start with the narrow-screen baseline, then add enhancements at larger min-width breakpoints.

5. **Difference between min-width and max-width?**  
   A min-width condition applies at or above that width; max-width applies at or below it.

6. **What does clamp() do?**  
   It bounds a preferred fluid value between a minimum and maximum: `clamp(min, preferred, max)`.

7. **How do percentages, vw and rem differ?**  
   Percentages depend on the relevant containing block; vw is viewport-width based; rem is root-font-size based.

8. **What does object-fit: cover do?**  
   Fills the replaced element's box while preserving aspect ratio, cropping excess content if necessary.

9. **How do you prevent images from overflowing?**  
   Common baseline: `max-width: 100%; height: auto;`.

10. **How do you debug horizontal overflow?**  
    Inspect oversized fixed widths, long unbreakable content, grid/flex min-size behavior, margins and viewport units; correct the source rather than hiding overflow globally.

## Practice review
- [ ] Dashboard layout adapts at chosen content-driven breakpoints.
- [ ] Sidebar/navigation remain usable on mobile.
- [ ] No clipped content or horizontal scrolling at 320px.
- [ ] Responsive images preserve appropriate proportions.
- [ ] Can explain mobile-first and fluid sizing choices.
