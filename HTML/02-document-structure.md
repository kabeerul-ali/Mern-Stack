# HTML Document Structure and First Page

## 1. Definition

An HTML document is organised using a root `html` element, document metadata inside `head`, and page content inside `body`. The doctype declaration precedes the root element.

## 2. Why Is Document Structure Important?

A well-formed document helps browsers interpret the page consistently, gives assistive technologies meaningful structure, and makes code easier to maintain.

## 3. Standard HTML Boilerplate

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My First Website</title>
</head>
<body>
    <h1>Hello World</h1>
    <p>I am learning HTML.</p>
</body>
</html>
```

## 4. Line-by-Line Explanation

### `<!DOCTYPE html>`

The doctype declaration tells the browser to use modern HTML standards mode. It is a declaration, not an HTML element.

### `<html lang="en">`

The `html` element is the document root. The `lang` attribute declares the primary language; `en` means English. Use the appropriate language code for your page.

### `<head>`

Contains document metadata and resource references, such as the title, character encoding, viewport configuration, stylesheets and SEO metadata. Most head content is not displayed as page content.

### `<meta charset="UTF-8">`

Declares UTF-8 character encoding, supporting a broad range of characters and languages. Place it near the beginning of the head.

### Viewport metadata

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

- `width=device-width` sets the layout viewport width to the device width.
- `initial-scale=1.0` sets the initial zoom level.

This is a key starting point for mobile-friendly layouts; it does not by itself make every element responsive.

### `<title>`

Defines the document title, typically displayed in the browser tab and used by search engines as one potential title source.

### `<body>`

Contains the document's content, such as headings, paragraphs, links, images, forms and other elements.

## 5. Head vs Body

| Head | Body |
|---|---|
| Metadata and resource references | Page content |
| Character encoding | Headings and paragraphs |
| Document title | Images, links, forms |
| Stylesheet references | Lists, tables and media |

## 6. Document Hierarchy

```text
DOCTYPE declaration
└── html (root)
    ├── head (metadata)
    │   ├── meta
    │   └── title
    └── body (content)
        ├── h1
        └── p
```

## 7. Best Practices

- Include the doctype declaration.
- Set an appropriate `lang` attribute.
- Declare UTF-8 encoding.
- Include viewport metadata for responsive design.
- Keep metadata in `head` and page content in `body`.
- Indent and nest elements consistently.

## 8. Common Mistakes

- Placing visible page content in the head.
- Omitting the language declaration.
- Assuming viewport metadata alone makes a site responsive.
- Treating the doctype as an HTML element.
- Forgetting that the title is browser/document metadata, not a visible body heading.

## 9. Interview Quick Revision

1. **What is the doctype?** A declaration that tells the browser to use modern HTML standards mode.
2. **What is the root HTML element?** `<html>`.
3. **What belongs in the head?** Metadata and resource references.
4. **What belongs in the body?** The document's page content.
5. **Why use UTF-8?** It supports a broad range of characters.
6. **What does viewport metadata do?** Sets the layout viewport and initial scale for device rendering.

## 10. Practice Task

Create `index.html` using the standard boilerplate. Set a meaningful title, use your preferred language code, and add a main heading and a short introduction inside the body. Open it in a browser and inspect the tab title and page content.

## 11. References

- [MDN: HTML document structure](https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML/Getting_started)
- [MDN: The head element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/head)
- [MDN: Viewport meta element](https://developer.mozilla.org/en-US/docs/Web/HTML/Viewport_meta_tag)

## Metadata

- **Subject:** HTML
- **Topic:** Document structure and first HTML page
- **Status:** Practice reported complete; topic review tracked in progress
- **Difficulty:** Beginner
- **Prerequisites:** HTML introduction
