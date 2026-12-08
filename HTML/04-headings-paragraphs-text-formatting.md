# HTML Headings, Paragraphs and Text Formatting

## 1. Headings

HTML provides six heading levels, `<h1>` through `<h6>`. They communicate content hierarchy; use them according to structure, not merely for visual size.

```html
<h1>My Portfolio</h1>
<h2>Projects</h2>
<h3>School Management System</h3>
```

A heading outline helps users, assistive technology and search engines understand how sections relate. Avoid choosing a heading level only because its default font size looks right; use CSS for visual styling.

## 2. Paragraphs

The `<p>` element represents a paragraph.

```html
<p>I am learning MERN stack development.</p>
<p>I want to become a professional full-stack developer.</p>
```

Use separate paragraphs for separate ideas. Apply CSS for spacing rather than using repeated line breaks as layout.

## 3. Semantic and stylistic text elements

### Strong importance — `<strong>`

Indicates strong importance, seriousness or urgency.

```html
<p><strong>Warning:</strong> Save your work.</p>
```

### Stress emphasis — `<em>`

Indicates stress emphasis that can affect the meaning of a sentence.

```html
<p>This is <em>very</em> important.</p>
```

### Stylistic attention — `<b>`

Draws attention without conveying strong importance by itself.

### Alternate voice or term — `<i>`

Represents text in an alternate voice or mood, or a technical term, depending on context.

### Highlight — `<mark>`

Marks text relevant in a particular context.

### Deleted and inserted content — `<del>` and `<ins>`

Represent deleted and inserted text, respectively.

```html
<p>Old price: <del>₹1000</del></p>
<p>New price: <ins>₹750</ins></p>
```

### Subscript and superscript — `<sub>` and `<sup>`

```html
<p>Water: H<sub>2</sub>O</p>
<p>Square: x<sup>2</sup></p>
```

## 4. Line Break and Thematic Break

### `<br>`

A void element for a meaningful line break, such as an address or poem.

```html
<p>Kabeer Ali<br>MERN Stack Developer<br>India</p>
```

Do not use repeated br elements to create page layout spacing.

### `<hr>`

Represents a thematic break between sections or topics.

```html
<h2>About</h2>
<p>About me.</p>
<hr>
<h2>Projects</h2>
<p>Project details.</p>
```

## 5. Difference: strong vs b, em vs i

| Element | Semantic meaning |
|---|---|
| strong | Strong importance |
| b | Stylistic attention |
| em | Stress emphasis |
| i | Alternate voice, mood or technical term |

Their browser appearance may be similar by default, but their meaning differs.

## 6. Best Practices

- Use heading levels according to hierarchy.
- Choose strong and em when their semantic meaning applies.
- Use CSS for font size, color and presentation.
- Use paragraphs for prose.
- Use br only for meaningful line breaks.
- Use hr for thematic changes, not merely decorative rules.
- Keep markup meaningful and accessible.

## 7. Common Mistakes

- Using h1-h6 solely to change font size.
- Using b when strong importance is intended.
- Using i when stress emphasis is intended.
- Using repeated br tags to create spacing.
- Treating hr as only a visual horizontal line.

## 8. Interview Quick Revision

1. **How many heading levels?** Six, h1 through h6.
2. **strong vs b?** Strong indicates importance; b draws stylistic attention.
3. **em vs i?** Em marks stress emphasis; i marks alternate voice or technical terminology.
4. **What does hr mean?** Thematic break.
5. **Is br void?** Yes, it has no closing tag and cannot contain children.

## 9. Practice Task

Create a mini article titled “My Journey to Becoming a MERN Stack Developer” with one h1, at least two h2 headings, three paragraphs, strong, em, mark, sub, sup, one hr and one meaningful br.

## 10. References

- [MDN: Headings](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/Heading_Elements)
- [MDN: p element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/p)
- [MDN: Text-level semantics](https://developer.mozilla.org/en-US/docs/Web/HTML/Element)

## Metadata

- **Subject:** HTML
- **Topic:** Headings, paragraphs and text formatting
- **Status:** Practice reported complete; review tracked
- **Difficulty:** Beginner
- **Prerequisites:** HTML tags and elements
