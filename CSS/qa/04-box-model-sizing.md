# CSS Lesson 04 — Interview QA

1. **What are the four box-model areas?**  
   Content, padding, border and margin.

2. **What is the default box-sizing value?**  
   `content-box`.

3. **With content-box, what does width represent?**  
   The content width; padding and border are added outside it.

4. **What does border-box change?**  
   The declared width/height includes content, padding and border, while margin remains outside.

5. **Does margin contribute to the element's border-box width?**  
   No. It creates outside spacing.

6. **What is margin collapsing?**  
   Certain adjacent vertical margins in normal block flow combine rather than simply add.

7. **Do margins collapse between flex items?**  
   No, flex items do not participate in ordinary margin collapsing.

8. **Difference between border and outline?**  
   Border is part of box sizing and layout; outline is drawn outside and does not reserve layout space.

9. **How can you center a constrained block horizontally?**  
   Set an appropriate width/max-width and use `margin-inline: auto` (or `margin: 0 auto`).

10. **Why might min-height be preferable to a fixed height for a text card?**  
    It permits the box to grow as content wraps or expands, reducing overflow risk.

11. **Can margin be negative?**  
    Yes; padding cannot be negative.

12. **What is the four-value padding shorthand order?**  
    Top, right, bottom, left (clockwise).
