# CSS Lesson 13 — Forms, Tables and Accessible Focus States

## Learning objectives
- Style form controls consistently without removing native usability.
- Build semantic, responsive tables.
- Provide visible keyboard focus and understandable validation states.
- Apply accessible labels, descriptions and status cues.

## 1. Semantic form structure
Use labels connected to controls. A placeholder is a hint, not a replacement for a visible label.

```html
<form class="login-form">
  <div class="form-group">
    <label for="email">Email address</label>
    <input type="email" id="email" name="email"
           placeholder="you@example.com" required>
  </div>
  <div class="form-group">
    <label for="password">Password</label>
    <input type="password" id="password" name="password"
           placeholder="Enter password" required>
  </div>
  <button type="submit">Login</button>
</form>
```

- `label[for]` must match the control's `id`.
- `name` is the key used when form data is submitted.
- `required` and input types enable native constraint validation.
- Use `fieldset` and `legend` to group related controls, such as a set of radio buttons.

## 2. Consistent form-control styling
```css
input, select, textarea {
  width: 100%;
  padding: 12px 14px;
  border: 1px solid #34394d;
  border-radius: 10px;
  background: #151827;
  color: #f8f5ff;
  font: inherit;
}
input::placeholder, textarea::placeholder {
  color: #9298aa;
  opacity: 1;
}
```

Use `font: inherit` for consistent typography. Keep placeholder contrast readable and retain a visible label.

## 3. Focus states
Keyboard users navigate controls using Tab and Shift+Tab. A visible focus indicator is essential.

```css
input:focus-visible,
select:focus-visible,
textarea:focus-visible,
button:focus-visible {
  outline: 3px solid #a78bdf;
  outline-offset: 3px;
}
```

- `:focus` matches any focused element.
- `:focus-visible` uses browser heuristics to show focus indication when appropriate, commonly for keyboard navigation.
- Never remove outlines unless an equally clear focus indicator replaces them.

## 4. Hover, disabled and invalid states
```css
input:hover { border-color: #777f9b; }
input:focus { border-color: #a78bdf; }
input:disabled { opacity: .55; cursor: not-allowed; }
input:invalid { border-color: #e36b78; }
```

Native constraints such as required and type=email can make an input invalid. Be aware that a required empty input can match `:invalid` before the user interacts. Where supported, `:user-invalid` can help show errors after interaction. Do not communicate errors using color alone; add text and associate it with the field.

## 5. Checkbox, radio, select and textarea
```css
input[type="checkbox"],
input[type="radio"] {
  width: auto;
  accent-color: #a78bdf;
}
textarea {
  min-height: 120px;
  resize: vertical;
}
```

`accent-color` customizes the accent of supported native controls. If building fully custom controls, preserve keyboard behavior, checked state, accessible name and focus visibility.

## 6. Accessible field errors
```html
<label for="email">Email</label>
<input id="email" type="email" aria-describedby="email-help email-error">
<p id="email-help">Use your work email address.</p>
<p id="email-error">Enter a valid email address.</p>
```

Use `aria-describedby` to associate helper text and error messages. Only expose an error when it is relevant, and make the message specific and actionable.

## 7. Premium form example
```css
.login-form {
  width: min(100% - 32px, 420px);
  margin: 40px auto;
  padding: 28px;
  border: 1px solid #292e42;
  border-radius: 18px;
  background: #101321;
  color: #f8f5ff;
}
.form-group {
  display: grid;
  gap: 8px;
  margin-bottom: 18px;
}
.form-group label { font-weight: 600; font-size: 14px; }
.login-form button {
  width: 100%;
  padding: 13px;
  border: 0;
  border-radius: 10px;
  background: #a78bdf;
  color: #080912;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}
.login-form button:hover { filter: brightness(1.1); }
```

## 8. Semantic table structure
```html
<div class="table-wrapper">
  <table class="data-table">
    <caption>Student records</caption>
    <thead>
      <tr>
        <th scope="col">Name</th>
        <th scope="col">Class</th>
        <th scope="col">Status</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Rahul</td><td>10</td><td>Active</td>
      </tr>
    </tbody>
  </table>
</div>
```

- `caption`: describes the table.
- `thead`, `tbody`, `tfoot`: group header, body and footer rows.
- `th`: header cell; `td`: data cell.
- `scope="col"` and `scope="row"`: identify the direction of a header relationship.

## 9. Table styling
```css
.table-wrapper {
  width: 100%;
  overflow-x: auto;
  border: 1px solid #292e42;
  border-radius: 12px;
}
.data-table {
  width: 100%;
  min-width: 620px;
  border-collapse: collapse;
  color: #f8f5ff;
  text-align: left;
}
.data-table th, .data-table td {
  padding: 14px 16px;
  border-bottom: 1px solid #292e42;
}
.data-table thead { background: #1c2032; }
.data-table th { color: #d6b476; font-size: 13px; }
.data-table tbody tr:nth-child(even) { background: #151827; }
.data-table tbody tr:hover { background: #252a40; }
```

## 10. border-collapse and border-spacing
- `border-collapse: collapse`: adjacent cell borders merge.
- `border-collapse: separate`: cells keep separate borders; use `border-spacing` to set gaps.

```css
table {
  border-collapse: separate;
  border-spacing: 0 8px;
}
```

## 11. Responsive tables
A wide table can overflow a phone viewport. Put it inside a wrapper with `overflow-x: auto`; a sensible `min-width` can preserve readable columns. Avoid changing table display roles unnecessarily because native table semantics and layout behavior matter.

## Accessibility checklist
- Give each input a visible label.
- Keep keyboard focus visible.
- Associate helpful instructions and errors with controls.
- Do not rely on color alone for error/status communication.
- Use table captions and proper header cells.
- Ensure mobile users can scroll wide tables.
- Keep touch targets and text comfortably readable.

## Common mistakes
- Treating placeholder as a label.
- Removing focus outlines without a replacement.
- Styling checkboxes and radios like text inputs.
- Using td instead of th for headers.
- Letting a wide table overflow the page.
- Showing errors only through red borders.
- Replacing native table semantics without a reason.

## Practice
1. Create a login form with email and password fields.
2. Add labels, hints, validation and focus-visible styles.
3. Style checkbox, select and textarea.
4. Create a student table with caption, thead, tbody, th and td.
5. Add zebra stripes, hover states and mobile horizontal scrolling.
6. Test the form using keyboard only.

## Interview quick answers
1. **focus vs focus-visible?** focus matches any focused element; focus-visible uses browser heuristics for when a visible indicator is appropriate.
2. **accent-color?** Customizes the accent color of supported native controls.
3. **border-collapse?** Controls whether adjacent table cell borders merge or remain separate.
4. **Responsive table?** Wrap it and use overflow-x:auto when columns cannot fit.
5. **th vs td?** th is a header cell; td is a data cell.
6. **aria-describedby?** Associates a control with descriptive helper or error text.
