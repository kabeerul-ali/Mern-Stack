# CSS Lesson 03 — Interview QA

1. **Name four CSS color formats.**  
   Named colors, HEX, RGB/RGBA and HSL/HSLA.

2. **What is the difference between em and rem?**  
   Rem is relative to the root element's font size. Em is relative to the element's computed font size for font-size; for many other properties it uses the element's font size.

3. **How do you declare and use a custom property?**  
   Declare `--brand: purple;` and use `color: var(--brand);`. Custom properties commonly live on `:root` and inherit.

4. **What does clamp() do?**  
   It bounds a preferred/fluid value between a minimum and maximum.

5. **What is the difference between vh and dvh?**  
   Both are viewport-height units; dvh follows the dynamic viewport as browser UI changes, while vh traditionally maps to the large/default viewport behavior in modern implementations.

6. **What does unitless line-height: 1.5 mean?**  
   The line box height is 1.5 times the element's computed font size.

7. **Why use a font fallback stack?**  
   If the preferred font is unavailable or fails to load, the browser can use a suitable fallback.

8. **Is px always bad for responsive CSS?**  
   No. Pixels are useful for fine details; choose units according to the design requirement and context.

9. **What is alpha in RGBA?**  
   The opacity component of the color, commonly from transparent to fully opaque.

10. **What is HSL?**  
    Hue, saturation and lightness—a color representation often convenient for generating variants.
