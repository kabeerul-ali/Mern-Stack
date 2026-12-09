# CSS Lesson 07 — Grid Interview QA

1. **What is CSS Grid?**  
   A two-dimensional layout system that manages rows and columns together.

2. **How does Grid differ from Flexbox?**  
   Grid is suited to coordinated two-dimensional layouts; Flexbox is suited to one-dimensional arrangements. They can be combined.

3. **What does the `fr` unit represent?**  
   A proportional share of the available space in the grid container after other sizing constraints are accounted for.

4. **What does `repeat()` do?**  
   Repeats a track-size pattern, such as `repeat(3, 1fr)`.

5. **What is `minmax()` used for?**  
   It defines a track's minimum and maximum sizing bounds, e.g. `minmax(220px, 1fr)`.

6. **Difference between `auto-fit` and `auto-fill`?**  
   Both create as many tracks as fit. `auto-fit` collapses empty tracks; `auto-fill` retains them.

7. **How can an item span two columns?**  
   `grid-column: span 2;` or use explicit grid-line placement such as `grid-column: 1 / 3;`.

8. **What are `grid-template-areas`?**  
   A visual named-area notation for describing and assigning regions of a grid.

9. **Difference between `justify-items` and `justify-content`?**  
   `justify-items` aligns each item within its grid area; `justify-content` aligns the grid tracks as a whole within the container.

10. **How do you make a responsive card grid without fixed breakpoints?**  
    `grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));`.

## Practice review checklist
- [ ] Grid parent and track definitions work.
- [ ] Dashboard regions use named areas or explicit placement.
- [ ] Cards adapt to viewport width.
- [ ] No horizontal overflow at mobile sizes.
- [ ] Can explain the sizing and alignment properties aloud.
