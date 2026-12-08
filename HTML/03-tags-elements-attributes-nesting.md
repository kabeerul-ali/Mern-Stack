# HTML Tags, Elements, Attributes and Nesting

## 1. Tags

A tag is markup written in angle brackets that marks an element's start or end, where applicable.

```html
<p>
</p>
```

- `<p>` is an opening tag.
- `</p>` is a closing tag.

## 2. Elements

An HTML element is the complete structure, commonly consisting of an opening tag, content and closing tag.

```html
<p>Hello World</p>
```

Here the opening tag, text content and closing tag together form a paragraph element. Tags and elements are related but not interchangeable terms.

## 3. Attributes

Attributes provide additional information or configure an element. They are usually written in the opening tag as name-value pairs.

```html
<a href="https://example.com" target="_blank">Visit Example</a>
```

- `href` is the attribute name.
- The URL is its value.
- `target` is another attribute.

Common attributes include `id`, `class`, `style`, `title`, `href`, `src`, `alt` and `disabled`. An attribute is only meaningful on elements where it is supported.

### id vs class

- `id` identifies an element and should be unique within the document.
- `class` assigns one or more class names and can be reused on multiple elements.

```html
<h1 id="main-heading" class="hero-title">Welcome</h1>
```

## 4. Normal and Void Elements

Most HTML elements can contain content and have opening and closing tags.

```html
<p>A paragraph</p>
<div>A container</div>
```

Void elements cannot contain child content and do not have closing tags. Examples include:

`area`, `base`, `br`, `col`, `embed`, `hr`, `img`, `input`, `link`, `meta`, `source`, `track`, and `wbr`.

In HTML, `<img />` is accepted, but the slash does not make it an XML-style self-closing element; it remains a void element.

## 5. Nesting

Nesting means placing one element inside another.

```html
<div>
    <h1>My Website</h1>
    <p>Welcome to my website.</p>
</div>
```

The div is the parent; h1 and p are its children and are siblings of each other.

Close nested elements in reverse order of opening, and follow the content model rules for each element.

Correct:

```html
<p>This is <strong>important</strong> text.</p>
```

Incorrect nesting:

```html
<p>This is <strong>important</p></strong>
```

## 6. Comments

HTML comments are not rendered as page content:

```html
<!-- Developer note -->
<h1>Hello</h1>
```

Do not put secrets or confidential information in comments because source code can be inspected.

## 7. Best Practices

- Use lowercase tag names.
- Quote attribute values.
- Choose meaningful id and class names.
- Nest elements correctly and follow valid content models.
- Provide useful alt text for informative images.
- Avoid deprecated presentation elements.
- Do not write closing tags for void elements.

## 8. Common Mistakes

- Calling a tag and a complete element the same thing.
- Adding a closing tag to a void element.
- Misnesting tags.
- Reusing the same id on multiple elements.
- Assuming every attribute works on every element.

## 9. Interview Quick Revision

1. **Tag vs element?** A tag is markup; an element is the complete structure.
2. **What is an attribute?** Additional information or configuration on an element.
3. **What is nesting?** An element placed inside another element.
4. **What is a void element?** An element that cannot contain children and has no closing tag.
5. **id vs class?** id should uniquely identify one element; classes can be shared.
6. **Give void element examples.** img, br, hr, input, meta.

## 10. Practice Task

Create `profile.html` with a div parent, your h1 name, an introductory paragraph, a portfolio link with href, an image with src and meaningful alt, suitable id and class attributes, and one HTML comment. Ensure the nesting is valid.

## 11. References

- [MDN: HTML elements](https://developer.mozilla.org/en-US/docs/Web/HTML/Element)
- [MDN: HTML attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes)
- [WHATWG HTML Living Standard](https://html.spec.whatwg.org/)

## Metadata

- **Subject:** HTML
- **Topic:** Tags, elements, attributes and nesting
- **Status:** Practice reported complete; review tracked
- **Difficulty:** Beginner
- **Prerequisites:** HTML document structure
