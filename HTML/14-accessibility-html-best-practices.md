# Accessibility and HTML Best Practices

## 1. Web Accessibility
Accessibility means designing and developing websites so people with different abilities—including users of screen readers, keyboards, and assistive technologies—can use them.

## 2. Semantic HTML and Landmarks
Semantic elements communicate page structure:
- `header`: introductory/header content
- `nav`: navigation links
- `main`: main page content
- `aside`: related/secondary content
- `footer`: footer information
- `section`: thematic grouping
- `article`: independent content

```html
<header><h1>My Portfolio</h1></header>
<nav aria-label="Main navigation"><a href="/">Home</a></nav>
<main><h2>About me</h2><p>MERN developer.</p></main>
<footer>Copyright 2026</footer>
```

Prefer semantic elements over using `div` for everything.

## 3. Heading Hierarchy
Use headings in a logical outline: page heading, major sections, then subsections. Do not skip levels merely for visual styling; use CSS for appearance.

```html
<h1>Portfolio</h1>
<h2>Skills</h2>
<h3>Frontend</h3>
<h3>Backend</h3>
```

## 4. Accessible Images
Informative images need meaningful alternative text; decorative images should generally use empty alt text.

```html
<img src="/profile.jpg" alt="Kabeer Ali, MERN stack developer">
<img src="/decoration.png" alt="">
```

Avoid generic values such as `alt="image"` or filenames. Describe the image's relevant purpose.

## 5. Labels and Form Controls
Associate labels and inputs using matching `for` and `id`.

```html
<label for="email">Email address</label>
<input id="email" name="email" type="email" autocomplete="email" required>
```

A label may also wrap its control. Labels help users identify controls and support assistive technologies.

## 6. Fieldset and Legend
Group related controls and name the group:

```html
<fieldset>
  <legend>Account type</legend>
  <label><input type="radio" name="account" value="student"> Student</label>
  <label><input type="radio" name="account" value="developer"> Developer</label>
</fieldset>
```

## 7. Links vs Buttons
- Use an anchor for navigation: `<a href="/contact">Contact</a>`
- Use a button for an action: `<button type="button">Open menu</button>`

Don't imitate interactive elements with plain clickable divs.

## 8. Keyboard Accessibility
Users should be able to operate interactive content with a keyboard. Tab moves focus, Shift+Tab moves backward, Enter activates links, and Space commonly activates buttons.

Keep focus indicators visible:

```css
a:focus-visible,
button:focus-visible,
input:focus-visible {
  outline: 3px solid #8b5cf6;
  outline-offset: 3px;
}
```

Don't remove focus outlines without providing a visible alternative.

## 9. Instructions and Error Messages
Give users clear instructions and associate help/error content with the relevant control.

```html
<label for="password">Password</label>
<input id="password" type="password" aria-describedby="password-help" required>
<p id="password-help">Use at least 8 characters.</p>
```

In real forms, display errors when relevant and explain how to correct them. A red border alone is not enough.

## 10. ARIA Basics
ARIA (Accessible Rich Internet Applications) adds accessible roles, names, states, and properties where native HTML is insufficient.

```html
<button aria-label="Close menu">X</button>

<h2 id="dialog-title">Delete account</h2>
<div role="dialog" aria-labelledby="dialog-title">Confirm account deletion?</div>
```

- `aria-label`: supplies an accessible name directly.
- `aria-labelledby`: references another element's ID as the name.
- `aria-describedby`: references descriptive/help text.
- `aria-hidden="true"`: removes content from the accessibility tree.

**First rule: prefer native semantic HTML.** Incorrect ARIA can make accessibility worse. Do not hide focusable interactive content with aria-hidden.

## 11. Language and Media
Declare document language:

```html
<html lang="en">
```

For Hindi pages, use `lang="hi"`. Provide captions or transcripts for meaningful audio/video content where appropriate.

```html
<video controls>
  <source src="/tutorial.mp4" type="video/mp4">
  <track kind="captions" src="/captions/tutorial-en.vtt" srclang="en" label="English" default>
</video>
```

## 12. Contrast and Color
Ensure text and controls have sufficient contrast. Do not communicate error/success using color alone; include text or an icon with a meaningful accessible label.

## 13. Complete Accessible Form

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Accessible Contact Form</title>
</head>
<body>
  <main>
    <h1>Contact Us</h1>
    <form action="/contact" method="post">
      <div>
        <label for="name">Full Name</label>
        <input id="name" name="name" autocomplete="name" required>
      </div>
      <div>
        <label for="email">Email Address</label>
        <input id="email" name="email" type="email" autocomplete="email" required>
      </div>
      <div>
        <label for="message">Message</label>
        <textarea id="message" name="message" rows="5" required></textarea>
      </div>
      <button type="submit">Send Message</button>
    </form>
  </main>
</body>
</html>
```

## 14. Common Mistakes
- Missing or vague alt text.
- Inputs without labels.
- Clickable divs instead of buttons/links.
- Hiding keyboard focus.
- Skipping heading levels for styling.
- Communicating errors only through color.
- Using ARIA unnecessarily or incorrectly.
- Missing document language.
- Videos without captions.
- Poor contrast.

## 15. Interview Questions

**Q1. What is web accessibility?**  
Making web content usable by people with diverse abilities and assistive technologies.

**Q2. What does alt do?**  
Provides a text alternative for an image.

**Q3. Button vs link?**  
A link navigates; a button performs an action.

**Q4. What is ARIA?**  
Attributes that supplement accessible roles, names, states, and properties for assistive technologies.

**Q5. aria-label vs aria-labelledby?**  
aria-label supplies a name directly; aria-labelledby references an element whose text provides the name.

**Q6. Why label inputs?**  
Labels identify form controls and give them accessible names.

**Q7. What are fieldset and legend?**  
They group related controls and provide a title for the group.

**Q8. Why keyboard accessibility?**  
Some users navigate without a mouse.

**Q9. Should ARIA replace semantic HTML?**  
No, use native semantics whenever possible.

**Q10. What does aria-hidden do?**  
Removes an element from the accessibility tree; avoid applying it to focusable interactive content.

## 16. Practice Task
Build an accessible developer contact page:
1. Use header, nav, main and footer.
2. Follow logical heading order.
3. Add profile image with meaningful alt.
4. Create labeled form fields.
5. Group radio controls using fieldset and legend.
6. Add field instructions and useful error text.
7. Use anchors for navigation and buttons for actions.
8. Show visible keyboard focus.
9. Declare page language.
10. Verify contrast.

## Revision
- Semantic HTML provides built-in meaning.
- Labels must be associated with their controls.
- Alt text depends on image purpose.
- Keyboard focus must remain visible.
- ARIA supplements, not replaces, native HTML.
- Contrast and captions improve access.
