# HTML 05 — Links and Navigation

**Status:** Completed  
**Module:** HTML  
**Prerequisites:** Document structure, elements, attributes  
**Learning outcomes:** Create useful links, navigate between pages and sections, and use link attributes safely.

## 1. What is a hyperlink?

A hyperlink connects one resource or location to another. It may open another page, an external website, a section on the current page, an email composer, or a downloadable file.

HTML uses the anchor element:

```html
<a href="https://developer.mozilla.org/">Visit MDN</a>
```

- `<a>` is the anchor element.
- `href` (hypertext reference) specifies the destination.
- The text between opening and closing tags is the link's accessible, clickable content.

Without a meaningful `href`, an anchor is not a normal navigational link.

## 2. External links

```html
<a href="https://github.com/">GitHub</a>
```

Use a complete URL when linking to another website. A link can point to any valid URL scheme supported by the browser and context.

## 3. Internal page links and relative paths

A relative URL is resolved against the current document's location.

Example project:

```
website/
├── index.html
├── about.html
└── pages/
    └── contact.html
```

From `index.html`:

```html
<a href="about.html">About</a>
<a href="pages/contact.html">Contact</a>
```

From `pages/contact.html` back to the root page:

```html
<a href="../index.html">Home</a>
```

- `about.html`: same directory
- `pages/contact.html`: child directory
- `../`: parent directory
- `/`: root-relative path on the current origin (not necessarily the filesystem root)

## 4. Absolute vs relative URLs

**Absolute URL** includes the full destination, typically scheme and host:

```html
<a href="https://example.com/products">Products</a>
```

**Relative URL** is interpreted in relation to the current URL:

```html
<a href="./products.html">Products</a>
```

Choose the path based on deployment structure. A path that works locally may break when deployed under a subpath.

## 5. Open in a new browsing context

```html
<a href="https://example.com" target="_blank" rel="noopener">
  Open example
</a>
```

- `target="_self"`: current browsing context; default behavior.
- `target="_blank"`: usually opens a new tab or window, depending on browser/user settings.
- `target="_parent"` and `target="_top"`: mainly relevant to framed browsing contexts.
- For modern browsers, `_blank` implicitly provides `noopener` behavior, but explicitly writing `rel="noopener"` remains clear and compatible.
- Use `rel="noreferrer"` only when you also want to suppress the Referer header; it implies noopener in modern implementations.

Do not force new tabs for every link. Let users choose when possible.

## 6. Jump to a section with fragment identifiers

Give the destination element a unique `id`, then reference it with `#id`.

```html
<nav aria-label="On this page">
  <a href="#about">About</a>
  <a href="#projects">Projects</a>
</nav>

<section id="about">
  <h2>About</h2>
  <p>About content...</p>
</section>

<section id="projects">
  <h2>Projects</h2>
  <p>Project content...</p>
</section>
```

IDs must be unique in the document. A fragment can also target an element on another page, e.g. `about.html#team`.

## 7. Email and telephone links

```html
<a href="mailto:hello@example.com">Email us</a>
<a href="tel:+911234567890">Call us</a>
```

These ask the browser/device to invoke a configured email or phone handler; availability depends on the user's device and apps.

Optional email subject:

```html
<a href="mailto:hello@example.com?subject=Portfolio%20enquiry">
  Send an enquiry
</a>
```

URL query values should be URL-encoded where necessary.

## 8. Download links

```html
<a href="./assets/resume.pdf" download>Download my resume</a>
```

The `download` attribute suggests downloading rather than navigating. Browser behavior and cross-origin restrictions may affect it; it is not a guarantee for arbitrary remote files.

## 9. Navigation landmark

Use `<nav>` for a major block of navigation links. It is a semantic landmark, not a styling requirement.

```html
<header>
  <a href="/" aria-label="Portfolio home">Kabeer</a>
  <nav aria-label="Main navigation">
    <a href="#about">About</a>
    <a href="#skills">Skills</a>
    <a href="#projects">Projects</a>
    <a href="#contact">Contact</a>
  </nav>
</header>
```

A page can have more than one nav landmark; give each a distinguishing accessible label when there are multiple.

## 10. Link text and accessibility

- Write descriptive link text: “Read the React guide” is better than “Click here”.
- Ensure links can be reached and activated with a keyboard.
- Do not rely on color alone to identify links.
- Keep the destination and purpose understandable from the link text and surrounding context.
- Avoid nesting interactive elements such as a button inside an anchor.
- Use an anchor for navigation; use a button for an action performed on the current page.

## 11. Anchor vs button

Use `<a href="...">` when the user is going somewhere: another page, resource, or section.

Use `<button>` when the user triggers an action: submit a form, open a dialog, toggle a panel, or execute a command.

A button should not be used as a fake link, and an anchor should not be used as a fake button without a destination.

## 12. Common mistakes

1. Typing `src` instead of `href` on an anchor.
2. Broken relative paths due to folder depth or deployment base path.
3. Reusing the same `id` on multiple elements.
4. Using vague link text such as “here” everywhere.
5. Opening new tabs unnecessarily or omitting context.
6. Using anchors for actions and buttons for navigation.
7. Assuming `download` always forces a download for cross-origin resources.

## 13. Best-practice complete example

```html
<nav aria-label="Portfolio navigation">
  <a href="#about">About</a>
  <a href="#projects">Projects</a>
  <a href="https://github.com/" target="_blank" rel="noopener">
    GitHub
  </a>
  <a href="mailto:hello@example.com">Contact by email</a>
  <a href="./assets/resume.pdf" download>Download resume</a>
</nav>

<main>
  <section id="about">
    <h2>About</h2>
    <p>Short introduction.</p>
  </section>
  <section id="projects">
    <h2>Projects</h2>
    <p>Selected work.</p>
  </section>
</main>
```

## 14. Interview quick revision

- **What creates a hyperlink?** The `<a>` element.
- **Which attribute defines its destination?** `href`.
- **How do you link to a section?** Give it a unique `id` and use `href="#id"`.
- **What is a relative URL?** A URL resolved in relation to the current document URL.
- **Anchor or button?** Anchor for navigation; button for an action.
- **What does `target="_blank"` do?** Requests opening in a new browsing context.
- **Why descriptive link text?** Improves usability, context, and accessibility.

## 15. Practice task

Build a one-page portfolio navigation with:

- Home, About, Skills, Projects and Contact section links.
- A link to your GitHub profile.
- A `mailto:` contact link.
- A resume PDF link using `download`.
- A “Back to top” link targeting an element with `id="top"`.
- A meaningful accessible label for the navigation landmark.

Test every link and inspect the URL fragment when section links are activated.

## Completion checklist

- [ ] Explain anchor and href
- [ ] Build external and relative links
- [ ] Navigate to page fragments using IDs
- [ ] Use mailto, tel and download
- [ ] Distinguish anchor from button
- [ ] Complete portfolio navigation practice
- [ ] Answer lesson QA

## References

- MDN: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a
- MDN: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/nav
