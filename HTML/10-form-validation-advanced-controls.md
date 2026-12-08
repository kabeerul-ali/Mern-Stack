# Lesson 10: Form Validation and Advanced Controls

## 1. What is form validation?

Form validation checks whether the values entered by a user follow the rules required by an application.

Examples:
- An email field must contain a valid email address.
- A password must contain at least 8 characters.
- An age must be within an allowed range.
- A required field must not be empty.

Validation can happen in two places:

- **Client-side validation:** Runs in the browser. It gives quick feedback and improves user experience.
- **Server-side validation:** Runs on the backend. It is essential because browser validation can be bypassed.

Never trust client-side validation alone. Validate incoming data again on the server.

## 2. Useful HTML validation attributes

### `required`

The field must have a value before the form can be submitted.

```html
<input type="text" name="fullName" required>
```

### `minlength` and `maxlength`

Set minimum and maximum text length.

```html
<input type="text" name="username" minlength="4" maxlength="15" required>
```

### `min`, `max`, and `step`

Set numeric or date limits and permitted increments.

```html
<input type="number" name="age" min="18" max="60" step="1">
<input type="number" name="rating" min="0" max="10" step="0.5">
```

### `pattern`

Uses a regular expression to constrain the value. The whole value must match the pattern.

```html
<input
  type="tel"
  name="phone"
  pattern="[0-9]{10}"
  title="Enter exactly 10 digits"
  required
>
```

### `type`

Input types such as `email`, `url`, and `number` provide built-in format checks and suitable input behavior.

```html
<input type="email" name="email" required>
<input type="url" name="website">
```

## 3. Read-only vs disabled

```html
<input name="accountId" value="USR-1024" readonly>
<input name="accountStatus" value="Active" disabled>
```

- `readonly`: User cannot edit the value, but it is generally focusable and submitted with the form.
- `disabled`: User cannot interact with the control; it is not submitted and is generally skipped during constraint validation.

Do not use `disabled` when the value must be included in a normal form submission. A hidden field can carry a value, but hidden values must also be treated as untrusted input.

## 4. autocomplete

The `autocomplete` attribute helps browsers fill known information.

```html
<input type="text" name="name" autocomplete="name">
<input type="email" name="email" autocomplete="email">
<input type="new-password" name="password" autocomplete="new-password">
```

Use meaningful autocomplete tokens where appropriate.

## 5. datalist

A `datalist` provides suggestions while still allowing users to type their own value.

```html
<label for="city">City</label>
<input id="city" name="city" list="cities">

<datalist id="cities">
  <option value="Delhi">
  <option value="Mumbai">
  <option value="Faridabad">
</datalist>
```

The input's `list` value must match the datalist's `id`.

A datalist is not the same as a select: users can usually enter a value that is not among the suggestions.

## 6. output

The `output` element represents the result of a calculation or user action.

```html
<form oninput="total.value = Number(price.value) * Number(quantity.value)">
  <label>Price <input id="price" type="number" value="10"></label>
  <label>Quantity <input id="quantity" type="number" value="2"></label>
  <p>Total: <output name="total" for="price quantity">20</output></p>
</form>
```

For larger applications, calculate values in JavaScript rather than placing complex logic in inline event attributes.

## 7. novalidate and formnovalidate

- `novalidate` on a form disables the browser's automatic constraint-validation step when submitting that form.
- `formnovalidate` on a submit button skips that automatic validation for that particular submission.

```html
<form action="/register" method="post" novalidate>
  <input type="email" name="email" required>
  <button type="submit">Submit without browser validation</button>
</form>
```

These attributes do not make invalid data safe. The backend must still validate it.

## 8. Complete example

```html
<form action="/register" method="post">
  <label for="username">Username</label>
  <input id="username" name="username" type="text"
         minlength="4" maxlength="15" required
         autocomplete="username">

  <label for="email">Email</label>
  <input id="email" name="email" type="email" required
         autocomplete="email">

  <label for="password">Password</label>
  <input id="password" name="password" type="password"
         minlength="8" required autocomplete="new-password">

  <label for="phone">Phone</label>
  <input id="phone" name="phone" type="tel"
         pattern="[0-9]{10}" title="Enter exactly 10 digits" required>

  <label for="age">Age</label>
  <input id="age" name="age" type="number" min="18" max="60" required>

  <label for="website">Website</label>
  <input id="website" name="website" type="url">

  <label for="city">City</label>
  <input id="city" name="city" list="cities">
  <datalist id="cities">
    <option value="Delhi">
    <option value="Faridabad">
  </datalist>

  <label for="userId">User ID</label>
  <input id="userId" name="userId" value="USR-1024" readonly>

  <button type="submit">Register</button>
  <button type="reset">Reset</button>
</form>
```

In a real app, populate identifiers safely and validate every submitted field on the server.

## 9. Common mistakes

1. Relying only on browser validation instead of validating on the backend too.
2. Using `disabled` for a value that must be submitted.
3. Forgetting that `pattern` must match the complete input value.
4. Giving an input a `list` value that does not match a datalist ID.
5. Treating datalist suggestions as a strict allow-list.
6. Using `novalidate` and assuming it sanitizes or validates data.

## 10. Interview questions and answers

**Q1. What is HTML form validation?**  
It checks user input against rules such as required values, length, format, and numeric range.

**Q2. What is the difference between client-side and server-side validation?**  
Client-side validation runs in the browser for fast feedback. Server-side validation runs on the server and is required for security and data integrity.

**Q3. What is the purpose of `required`?**  
It prevents normal form submission when the control has no value.

**Q4. What is the difference between readonly and disabled?**  
Readonly values are generally submitted; disabled controls are not submitted and are skipped by constraint validation.

**Q5. What does `pattern` do?**  
It constrains a text-like input using a regular expression.

**Q6. What is a datalist?**  
It supplies suggestions for an input while allowing custom text entry.

**Q7. What does novalidate do?**  
It disables automatic browser constraint validation for that form submission.

**Q8. Does HTML validation replace backend validation?**  
No. A user can bypass browser checks, so the backend must validate independently.

## 11. Practice task

Build a responsive registration form using HTML and external CSS.

Requirements:
- Username: 4–15 characters.
- Email: valid email format.
- Password: minimum 8 characters.
- Phone: exactly 10 digits using `pattern`.
- Age: between 18 and 60.
- Website: URL input.
- City: use a datalist with at least three suggestions.
- User ID: readonly.
- Add submit and reset buttons.
- Test both valid and invalid values.
- Explain why backend validation is still necessary.

Do not mark this topic complete until you have built and tested the form yourself.
