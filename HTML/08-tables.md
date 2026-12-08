# HTML Tables

## 1. What is an HTML table?

An HTML table displays structured data in rows and columns. Tables are appropriate for data such as student marks, attendance records, invoices, schedules, and product comparisons. Do not use tables for general page layout; use CSS Flexbox or Grid for layout.

## 2. Basic table elements

| Element | Purpose |
|---|---|
| `<table>` | Wraps the complete table |
| `<tr>` | Defines a table row |
| `<th>` | Defines a header cell |
| `<td>` | Defines a data cell |

```html
<table>
  <tr>
    <th>Name</th>
    <th>Age</th>
  </tr>
  <tr>
    <td>Kabeer</td>
    <td>22</td>
  </tr>
  <tr>
    <td>Rahul</td>
    <td>23</td>
  </tr>
</table>
```

Use `<th>` for cells that label rows or columns and `<td>` for ordinary data.

## 3. Semantic table sections

Use section elements to organize table content:

- `<caption>`: gives the table an accessible title or short description.
- `<thead>`: groups the header rows.
- `<tbody>`: groups the main data rows.
- `<tfoot>`: groups summary or footer rows.

```html
<table>
  <caption>Student Marks Report</caption>
  <thead>
    <tr>
      <th scope="col">Student</th>
      <th scope="col">HTML</th>
      <th scope="col">CSS</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Kabeer</th>
      <td>90</td>
      <td>85</td>
    </tr>
    <tr>
      <th scope="row">Rahul</th>
      <td>80</td>
      <td>88</td>
    </tr>
  </tbody>
  <tfoot>
    <tr>
      <th scope="row">Students</th>
      <td colspan="2">2</td>
    </tr>
  </tfoot>
</table>
```

Browsers may create an implicit `<tbody>` when table rows are written directly inside `<table>`, but explicitly writing the sections makes the structure clearer.

## 4. Header cells and the scope attribute

A `<th>` marks a header cell. Its `scope` attribute describes which cells it labels:

- `scope="col"`: the header applies to its column.
- `scope="row"`: the header applies to its row.

Use clear row and column headers, especially for tables with many values. This helps assistive technologies communicate relationships between headers and data.

## 5. Merging cells with colspan and rowspan

### colspan

The `colspan` attribute makes a cell span multiple columns.

```html
<table>
  <tr>
    <th>Name</th>
    <th colspan="2">Contact details</th>
  </tr>
  <tr>
    <td>Kabeer</td>
    <td>Email</td>
    <td>Phone</td>
  </tr>
</table>
```

### rowspan

The `rowspan` attribute makes a cell span multiple rows.

```html
<table>
  <tr>
    <th>Name</th>
    <th>Subject</th>
  </tr>
  <tr>
    <th rowspan="2" scope="row">Kabeer</th>
    <td>HTML</td>
  </tr>
  <tr>
    <td>CSS</td>
  </tr>
</table>
```

Remember: `colspan` spans columns; `rowspan` spans rows. Plan the table grid carefully so each row has the intended number of occupied columns.

## 6. Styling tables with CSS

HTML provides structure; CSS controls the visual presentation.

```css
.student-table {
  width: 100%;
  border-collapse: collapse;
}

.student-table th,
.student-table td {
  border: 1px solid #ccc;
  padding: 12px;
  text-align: left;
}

.student-table th {
  background: #222;
  color: white;
}

.student-table tbody tr:nth-child(even) {
  background: #f2f2f2;
}

.student-table tbody tr:hover {
  background: #e8eef8;
}
```

Useful CSS properties:

- `border`: draws cell borders.
- `border-collapse: collapse`: combines adjacent cell borders.
- `padding`: adds space inside cells.
- `text-align`: aligns cell content.
- `width`: controls table width.
- `:nth-child(even)`: selects even-positioned rows.
- `:hover`: applies styles while a pointer is over a row.

## 7. Responsive tables

A wide table may not fit on a narrow screen. Put it inside a wrapper that can scroll horizontally.

HTML:

```html
<div class="table-wrapper">
  <table class="student-table">
    <!-- table sections and rows -->
  </table>
</div>
```

CSS:

```css
.table-wrapper {
  width: 100%;
  overflow-x: auto;
}

.student-table {
  min-width: 600px;
  border-collapse: collapse;
}
```

The wrapper allows horizontal scrolling without forcing the whole page to overflow.

## 8. Common mistakes

1. Using `<td>` for every cell when some cells should be headers.
2. Forgetting to place table rows inside the table structure.
3. Using tables to arrange page layout instead of CSS Grid or Flexbox.
4. Confusing `colspan` with `rowspan`.
5. Omitting meaningful row and column headings.
6. Forgetting to test wide tables on small screens.
7. Using a caption as a substitute for all other page headings or context.

## 9. Best practices and accessibility

- Use tables for genuinely tabular information, not visual page layout.
- Add a useful `<caption>` and meaningful header cells.
- Use `scope="col"` and `scope="row"` for straightforward header relationships.
- Keep table headings concise and data cells understandable.
- Use semantic `<thead>`, `<tbody>`, and `<tfoot>` sections where appropriate.
- Ensure horizontal scrolling works on mobile for wide tables.
- For complex tables with multi-level headers, investigate explicit header associations with `id` and `headers`.

## 10. Interview questions and answers

**Q1. What is an HTML table?**  
It displays structured information in rows and columns.

**Q2. What is the difference between `<th>` and `<td>`?**  
`<th>` defines a header cell; `<td>` defines a data cell.

**Q3. What does `<tr>` do?**  
It defines a table row.

**Q4. What are `<thead>`, `<tbody>`, and `<tfoot>`?**  
They group the header, main body, and footer or summary rows.

**Q5. What is the purpose of `<caption>`?**  
It provides a title or short description for the table.

**Q6. What does `scope` do on a header cell?**  
It identifies whether a header applies to a row or a column.

**Q7. What is the difference between `colspan` and `rowspan`?**  
`colspan` spans columns; `rowspan` spans rows.

**Q8. How can a table be made usable on mobile?**  
Place it in a wrapper with `overflow-x: auto` so users can scroll horizontally.

**Q9. Should tables be used for page layout?**  
No. Use CSS layout tools such as Flexbox and Grid.

## 11. Practice task — Student marksheet

Create a page with an external stylesheet and a student marksheet table.

Requirements:

1. Add a caption: `Class 10 Student Marksheet`.
2. Add columns for Roll No, Name, HTML, CSS, JavaScript, and Total.
3. Add at least five student records.
4. Use `<thead>`, `<tbody>`, and `<tfoot>`.
5. Use `scope` correctly on header cells.
6. Use `colspan` in the footer for a summary.
7. Add borders, padding, alternate row backgrounds, and a hover effect.
8. Make the table horizontally scrollable on narrow screens.

Suggested structure:

```text
lesson-08/
├── index.html
└── style.css
```

Open the page in a browser, test the table on a narrow viewport, and inspect its semantic structure.

## 12. Quick revision

- `<table>`: complete table.
- `<tr>`: row.
- `<th>`: header cell.
- `<td>`: data cell.
- `<caption>`: table title or description.
- `<thead>`, `<tbody>`, `<tfoot>`: header, body, and footer groups.
- `scope="col"`: column header.
- `scope="row"`: row header.
- `colspan`: span columns.
- `rowspan`: span rows.
- `border-collapse`: combine adjacent borders.
- `overflow-x: auto`: allow horizontal scrolling.
