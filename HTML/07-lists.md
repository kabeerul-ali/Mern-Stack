# HTML Lists

## 1. What is a list in HTML?

An HTML list groups related items in a meaningful sequence or collection. Lists make content easier to scan and help browsers, assistive technologies, and search engines understand relationships between items.

HTML provides three main list types:

- Unordered list: `<ul>`
- Ordered list: `<ol>`
- Description list: `<dl>`

The individual items in ordered and unordered lists use `<li>`.

## 2. Unordered lists

Use `<ul>` when item order does not matter, such as skills, features, or a shopping list.

```html
<ul>
  <li>HTML</li>
  <li>CSS</li>
  <li>JavaScript</li>
</ul>
```

The browser displays a marker (usually a bullet) for each item.

## 3. Ordered lists

Use `<ol>` when sequence or ranking matters, such as instructions or steps.

```html
<ol>
  <li>Learn HTML</li>
  <li>Learn CSS</li>
  <li>Learn JavaScript</li>
</ol>
```

### Important attributes of `<ol>`

- `type`: changes the numbering style. Values include `1`, `A`, `a`, `I`, and `i`.
- `start`: sets the starting number.
- `reversed`: counts down instead of up.

```html
<ol type="A" start="3">
  <li>MongoDB</li>
  <li>Express</li>
  <li>React</li>
</ol>

<ol reversed>
  <li>Third</li>
  <li>Second</li>
  <li>First</li>
</ol>
```

The `value` attribute on an individual `<li>` can set that item's number in an ordered list:

```html
<ol>
  <li>First</li>
  <li value="5">Fifth</li>
  <li>Sixth</li>
</ol>
```

Remember: `type` controls the marker format; `start` controls the initial number.

## 4. Nested lists

A nested list is a list placed inside a list item. It represents a parent-child relationship.

```html
<ul>
  <li>Frontend
    <ul>
      <li>HTML</li>
      <li>CSS</li>
      <li>JavaScript</li>
    </ul>
  </li>
  <li>Backend
    <ul>
      <li>Node.js</li>
      <li>Express</li>
    </ul>
  </li>
</ul>
```

Place the nested list inside the relevant parent `<li>`, not directly as a sibling of that `<li>`.

## 5. Description lists

Use `<dl>` for groups of terms and their descriptions. Each term is marked with `<dt>`, and its description with `<dd>`.

```html
<dl>
  <dt>HTML</dt>
  <dd>Defines the structure of web pages.</dd>

  <dt>CSS</dt>
  <dd>Controls the presentation and layout of web pages.</dd>
</dl>
```

A term can have more than one description, and a description can be associated with a term or group of terms.

## 6. Styling lists with CSS

HTML defines the list structure; CSS controls its appearance.

```html
<ul class="skills">
  <li>React</li>
  <li>Node.js</li>
  <li>MongoDB</li>
</ul>
```

```css
.skills {
  list-style-type: square;
  padding-left: 24px;
}

.skills li {
  margin-bottom: 8px;
}
```

Common `list-style-type` values include `disc`, `circle`, `square`, `decimal`, `lower-alpha`, and `upper-roman`. You can use `list-style-type: none;` when building a custom visual list, while keeping semantic list markup.

## 7. Common mistakes

1. Using `<ol>` when the order has no meaning, or `<ul>` when sequence is important.
2. Placing a nested `<ul>` or `<ol>` directly inside another list instead of inside an `<li>`.
3. Using `<br>` or spaces to imitate a list instead of semantic list elements.
4. Using a description list as a general layout tool rather than for terms and descriptions.
5. Confusing `type` and `start` on `<ol>`.

## 8. Best practices

- Choose the list type based on the meaning of the content, not its default appearance.
- Keep related items together and nest lists only when there is a genuine hierarchy.
- Use CSS for visual styling rather than changing semantic HTML.
- Write concise, meaningful list item content.
- Preserve native list semantics when creating custom designs so keyboard and assistive-technology users can understand the content.

## 9. Interview questions and answers

**Q1. What are the three types of HTML lists?**  
Unordered (`<ul>`), ordered (`<ol>`), and description (`<dl>`) lists.

**Q2. Which tag defines an item in an ordered or unordered list?**  
`<li>`.

**Q3. What is the difference between `<ul>` and `<ol>`?**  
Use `<ul>` when order is not meaningful; use `<ol>` when sequence matters.

**Q4. What does the `start` attribute do on `<ol>`?**  
It sets the starting number of the ordered list.

**Q5. What does the `type` attribute do on `<ol>`?**  
It selects the numbering marker style, such as numbers, letters, or Roman numerals.

**Q6. How do you create a nested list?**  
Place a child `<ul>` or `<ol>` inside the parent `<li>`.

**Q7. What are `<dl>`, `<dt>`, and `<dd>` used for?**  
They create a description list, its term, and the term's description.

**Q8. Can CSS change list markers?**  
Yes. The `list-style-type` property changes marker style.

## 10. Practice task

Create a single HTML page that contains:

1. An unordered list of at least five skills.
2. An ordered list showing the steps you would follow to build a MERN application.
3. A nested list with Frontend and Backend groups and at least two technologies in each.
4. A description list defining HTML, CSS, and JavaScript.
5. External CSS that changes list markers and adds spacing between list items.

Test the page in a browser and inspect the nesting in DevTools.

## 11. Quick revision

- `<ul>`: unordered collection.
- `<ol>`: ordered sequence.
- `<li>`: list item.
- `<dl>`: description list.
- `<dt>`: term.
- `<dd>`: description.
- `type`: marker format.
- `start`: starting number.
- Nested lists belong inside a parent `<li>`.
