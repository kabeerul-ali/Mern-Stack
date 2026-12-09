# CSS Lesson 13 — Forms, Tables and Focus States: Interview QA

## Interview questions with answers

### 1. Why is a visible label better than only a placeholder?
A label identifies the field persistently, remains visible after typing and provides an accessible name when correctly associated with the control.

### 2. What is the difference between :focus and :focus-visible?
:focus matches a focused element. :focus-visible uses browser heuristics to determine when a visible focus indicator should be shown, commonly during keyboard navigation.

### 3. Why should outline not be removed?
Keyboard users need to identify which control currently has focus. If the default outline is replaced, the replacement must remain clearly visible.

### 4. What does accent-color do?
It customizes the accent color of supported native controls such as checkboxes and radio buttons.

### 5. What is the difference between th and td?
th represents a header cell; td represents a regular data cell.

### 6. Why use caption and scope in a table?
A caption describes the table's purpose. Scope identifies whether a header applies to a row or column.

### 7. How do you make a wide table usable on mobile?
Place it in a wrapper with overflow-x:auto and preserve readable column widths rather than forcing every column to become tiny.

### 8. What is aria-describedby?
It associates a control with other descriptive text, such as instructions or a validation error.

## Quiz
1. Which attribute on label connects it to an input?
2. Which selector is commonly used for keyboard-visible focus styling?
3. Which property customizes native checkbox/radio accent color?
4. Which element defines a table header cell?
5. Which property merges adjacent table cell borders?
6. What wrapper behavior helps a wide table on mobile?
7. Which ARIA attribute associates a field with its error text?

## Answer key
1. for, matching the input id.
2. :focus-visible.
3. accent-color.
4. th.
5. border-collapse: collapse.
6. overflow-x: auto.
7. aria-describedby.

## Review task
Build an accessible login form and responsive student data table. Test labels, validation feedback and keyboard focus without using a mouse.
