# HTML Tables — Interview QA

## Questions and answers

1. **Which element creates a table?**  
   `<table>`.

2. **Which element defines a table row?**  
   `<tr>`.

3. **What is the difference between `<th>` and `<td>`?**  
   `<th>` is a header cell; `<td>` is a data cell.

4. **What is the purpose of `<caption>`?**  
   It gives the table a title or short description.

5. **What do `<thead>`, `<tbody>`, and `<tfoot>` represent?**  
   They group header rows, main data rows, and footer or summary rows.

6. **What does `scope="col"` mean?**  
   The header applies to a column.

7. **What does `scope="row"` mean?**  
   The header applies to a row.

8. **What is `colspan`?**  
   An attribute that makes a cell span multiple columns.

9. **What is `rowspan`?**  
   An attribute that makes a cell span multiple rows.

10. **How are `colspan` and `rowspan` different?**  
    `colspan` spans columns; `rowspan` spans rows.

11. **How do you combine adjacent table borders?**  
    Use CSS `border-collapse: collapse`.

12. **How can a wide table work on mobile screens?**  
    Place it in a wrapper with `overflow-x: auto`.

13. **Should HTML tables be used to build page layouts?**  
    No. Use CSS Grid or Flexbox for page layout.

## Practical assessment

Build a Class 10 marksheet with Roll No, Name, HTML, CSS, JavaScript, and Total columns. Include at least five records, semantic table sections, accessible headings, a footer summary using `colspan`, and external CSS. Add borders, padding, zebra striping, hover styling, and horizontal scrolling on small screens.

## Self-check

- [ ] I can explain the difference between `th` and `td`.
- [ ] I can structure a table using `thead`, `tbody`, and `tfoot`.
- [ ] I can add a useful caption.
- [ ] I understand row and column scope.
- [ ] I can use `colspan` and `rowspan`.
- [ ] I can style a table with external CSS.
- [ ] I can make a wide table scroll on mobile.
