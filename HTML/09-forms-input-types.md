# HTML Forms and Input Types

## 1. What is an HTML form?

The `<form>` element collects user input and submits it to a destination. Forms are used for login, registration, contact pages, admission applications, search, and feedback.

```html
<form action="/register" method="post">
  <label for="name">Name</label>
  <input type="text" id="name" name="name" required>
  <button type="submit">Register</button>
</form>
```

## 2. Common form elements

| Element | Purpose |
|---|---|
| `<form>` | Form container |
| `<label>` | Accessible label for a control |
| `<input>` | Single-line or specialized input control |
| `<textarea>` | Multi-line text input |
| `<select>` | Dropdown control |
| `<option>` | An option inside a select |
| `<button>` | Button |
| `<fieldset>` | Groups related controls |
| `<legend>` | Caption for a fieldset |

## 3. Input types

The `type` attribute determines the kind of input control.

| Type | Typical purpose |
|---|---|
| `text` | General text |
| `password` | Password entry |
| `email` | Email address |
| `number` | Numeric value |
| `tel` | Telephone number |
| `date` | Date picker |
| `time` | Time picker |
| `radio` | One choice in a group |
| `checkbox` | Independent or multiple choices |
| `file` | File selection |
| `url` | URL |
| `search` | Search query |
| `range` | Range slider |
| `color` | Color picker |
| `submit` | Submit control |
| `reset` | Reset controls to their initial values |

```html
<label for="email">Email</label>
<input type="email" id="email" name="email">

<label for="birth-date">Date of birth</label>
<input type="date" id="birth-date" name="birthDate">
```

## 4. Important input attributes

- `name`: key used when the control's value is submitted.
- `id`: unique identifier, often used to associate a label.
- `value`: initial/current value, depending on the control.
- `placeholder`: short hint shown when a text field is empty.
- `required`: requires a value before normal browser submission.
- `disabled`: makes a control unavailable and excludes it from form submission.
- `readonly`: prevents editing while the value can still be submitted.
- `min`, `max`, `step`: constrain numeric/date-like values where supported.
- `maxlength`, `minlength`: constrain text length.
- `autocomplete`: gives the browser hints for autofill.

A control generally needs a `name` to be included in submitted form data. An `id` alone does not provide the submitted field key.

## 5. Labels and accessibility

Connect a label's `for` value to the input's `id`.

```html
<label for="email">Email address</label>
<input type="email" id="email" name="email" required>
```

This makes the label clickable and provides an accessible name for the control. Do not use placeholder text as the only label.

## 6. Radio buttons and checkboxes

Radio buttons with the same `name` form a group in which the user normally selects one option.

```html
<p>Learning mode</p>
<label><input type="radio" name="mode" value="online"> Online</label>
<label><input type="radio" name="mode" value="offline"> Offline</label>
```

Checkboxes represent independent choices; multiple checked checkboxes can submit values.

```html
<p>Skills</p>
<label><input type="checkbox" name="skills" value="html"> HTML</label>
<label><input type="checkbox" name="skills" value="css"> CSS</label>
<label><input type="checkbox" name="skills" value="javascript"> JavaScript</label>
```

## 7. Dropdowns with select and option

```html
<label for="city">City</label>
<select id="city" name="city">
  <option value="">Choose a city</option>
  <option value="faridabad">Faridabad</option>
  <option value="delhi">Delhi</option>
  <option value="gurgaon">Gurgaon</option>
</select>
```

Useful attributes include `selected`, `disabled`, and `multiple`. A select with `multiple` allows more than one option to be selected.

## 8. Textarea

Use `<textarea>` for multi-line content such as a message or address.

```html
<label for="message">Message</label>
<textarea id="message" name="message" rows="5"
  placeholder="Write your message"></textarea>
```

Unlike a normal text input, the initial content of a textarea is placed between its opening and closing tags.

## 9. File input

```html
<label for="profile">Profile image</label>
<input type="file" id="profile" name="profile" accept="image/*">
```

- `accept` hints which file types the picker should show.
- `multiple` permits selecting multiple files.
- File uploads commonly use a POST form with `enctype="multipart/form-data"`.

The server must still validate file type, size, and content. The `accept` attribute is not a security boundary.

## 10. Form action, method, and enctype

- `action`: destination URL for the submission.
- `method`: HTTP method, commonly GET or POST.
- `enctype`: encoding used for submitted data.
- `autocomplete`: controls browser autofill behavior.
- `target`: browsing context for the response.

GET commonly places submitted values in the URL query string and is useful for searches and filters. POST sends submitted values in the request body and is common for creating or changing server-side data. Do not send passwords or sensitive data in a GET query string. HTTPS and server-side validation are still required.

For file uploads, use `method="post"` with `enctype="multipart/form-data"`.

## 11. Fieldset and legend

Use these elements to group related form controls.

```html
<fieldset>
  <legend>Personal information</legend>
  <label for="full-name">Full name</label>
  <input id="full-name" name="fullName" type="text">
</fieldset>
```

## 12. Complete example

```html
<form action="/register" method="post"
      enctype="multipart/form-data">
  <fieldset>
    <legend>Student registration</legend>

    <label for="student-name">Full name</label>
    <input id="student-name" name="name" type="text" required>

    <label for="student-email">Email</label>
    <input id="student-email" name="email" type="email" required>

    <label for="student-password">Password</label>
    <input id="student-password" name="password"
           type="password" required>

    <label for="phone">Phone</label>
    <input id="phone" name="phone" type="tel">

    <label for="dob">Date of birth</label>
    <input id="dob" name="dob" type="date">

    <p>Learning mode</p>
    <label><input type="radio" name="mode" value="online"> Online</label>
    <label><input type="radio" name="mode" value="offline"> Offline</label>

    <label for="course">Course</label>
    <select id="course" name="course">
      <option value="mern">MERN Stack</option>
      <option value="frontend">Frontend</option>
      <option value="backend">Backend</option>
    </select>

    <label for="photo">Profile image</label>
    <input id="photo" name="photo" type="file" accept="image/*">

    <label for="address">Address</label>
    <textarea id="address" name="address" rows="4"></textarea>

    <label>
      <input type="checkbox" name="terms" value="accepted" required>
      I agree to the terms
    </label>

    <button type="submit">Register</button>
    <button type="reset">Reset</button>
  </fieldset>
</form>
```

## 13. Common mistakes and best practices

1. Forgetting the `name` attribute and expecting the value to be submitted.
2. Using an `id` that does not match the label's `for` attribute.
3. Giving radio buttons in one group different names.
4. Using placeholder text instead of a real label.
5. Forgetting to specify button types. A button inside a form defaults to submit behavior unless its type is specified.
6. Using GET for passwords or sensitive information.
7. Assuming browser validation replaces server-side validation.
8. Assuming `accept` makes file uploads secure.
9. Forgetting `multipart/form-data` for traditional HTML file uploads.

## 14. Interview questions and answers

**Q1. What is an HTML form?**  
It collects user input and submits it to a destination.

**Q2. What is the difference between GET and POST?**  
GET commonly places parameters in the URL; POST sends form data in the request body.

**Q3. What is the difference between radio and checkbox?**  
Radio controls provide one choice within a same-name group; checkboxes allow independent selections.

**Q4. Why is the name attribute important?**  
It supplies the key used to submit a control's value.

**Q5. What does required do?**  
It makes a control required for normal browser form submission.

**Q6. What is the difference between input and textarea?**  
Input is generally single-line; textarea is multi-line.

**Q7. What is multipart/form-data used for?**  
It is an encoding suitable for form submissions containing files.

**Q8. Why should labels be associated with inputs?**  
They provide accessible names and make labels clickable.

**Q9. What do fieldset and legend do?**  
They group related controls and give the group a caption.

**Q10. Does client-side validation replace backend validation?**  
No. The server must validate submitted data because client-side checks can be bypassed.

## 15. Practice task — Student admission form

Create `index.html` and an external `style.css`. Include full name, email, password, phone, date of birth, gender radio buttons, skills checkboxes, course dropdown, profile image upload, address textarea, terms checkbox, and submit/reset buttons.

Use associated labels, unique IDs, meaningful names, required fields where appropriate, and fieldset/legend. Style the form and make it responsive for desktop and mobile. Test it in a browser.

## 16. Quick revision

- `form`: form container.
- `input`: input control.
- `label`: accessible control label.
- `name`: submitted field key.
- `id`: unique identifier.
- `required`: mandatory control.
- `radio`: one choice per same-name group.
- `checkbox`: independent choices.
- `select` and `option`: dropdown.
- `textarea`: multi-line text.
- `fieldset` and `legend`: group and caption.
- `action`: submission destination.
- `method`: GET or POST.
- `multipart/form-data`: file upload form encoding.
