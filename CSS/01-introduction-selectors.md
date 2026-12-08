# CSS Lesson 01 — Introduction, Syntax and Selectors

## 1. What is CSS?

CSS (Cascading Style Sheets) is the stylesheet language used to control the presentation of HTML documents: colors, typography, spacing, layout, responsiveness and visual effects.

- HTML provides structure and meaning.
- CSS controls presentation.
- JavaScript adds behavior and interactivity.

## 2. CSS rule syntax

```css
selector {
  property: value;
}
```

Example:

```css
h1 {
  color: purple;
  font-size: 32px;
}
```

- `h1`: selector
- `color`: property
- `purple`: value
- `color: purple;`: declaration

## 3. Ways to add CSS

### Inline

```html
<h1 style="color: red;">Hello</h1>
```

Applied directly to an element. Avoid for maintainable projects.

### Internal

```html
<style>
  h1 { color: blue; }
</style>
```

Useful for small standalone examples or single-page demonstrations.

### External (recommended)

HTML:

```html
<link rel="stylesheet" href="style.css">
```

style.css:

```css
h1 { color: green; }
```

External stylesheets improve reuse, separation of concerns and maintainability.

## 4. Core selectors

### Element selector

```css
p { color: gray; }
```

Selects all matching paragraph elements.

### Class selector

```css
.card { background: #222; }
```

HTML: `<div class="card"></div>`

Classes can be reused across multiple elements.

### ID selector

```css
#header { color: white; }
```

HTML: `<header id="header"></header>`

An ID should be unique within the document.

### Universal selector

```css
* { box-sizing: border-box; }
```

Matches all elements.

### Grouping selector

```css
h1, h2, p { font-family: Arial, sans-serif; }
```

Applies a shared rule to several selectors.

### Descendant selector

```css
.card p { color: orange; }
```

Matches paragraphs anywhere inside an element with class `card`.

### Child selector

```css
.card > p { color: cyan; }
```

Matches only paragraphs that are direct children of `.card`.

### Attribute selector

```css
input[type="email"] { border: 1px solid blue; }
```

Matches email inputs.

## 5. Pseudo-classes

Pseudo-classes select elements based on state or position.

```css
button:hover {
  background: black;
  color: white;
}

input:focus {
  outline: 2px solid blue;
}

li:first-child {
  font-weight: bold;
}
```

Examples include `:hover`, `:focus`, `:first-child`, `:checked` and `:disabled`.

## 6. CSS comments

```css
/* This is a CSS comment */
```

## 7. Cascade basics

When declarations conflict, the CSS cascade evaluates factors such as origin, importance, cascade layers, specificity and source order. If otherwise equal declarations have equal specificity, the later one generally wins.

```css
p { color: red; }
p { color: blue; }
```

The paragraph is blue because the second declaration wins under these equal conditions.

Avoid using `!important` as a routine fix; understand and organize the cascade instead.

## Practice

Build a developer profile card using an external stylesheet only:

- Name heading, profile image, about paragraph, skills list and contact button.
- Use a reusable `.profile-card` class and a unique `#profile-name` ID.
- Add a button hover effect.
- Demonstrate at least five selector types.
- Do not use inline CSS.

Suggested structure:

```text
CSS/
├── README.md
├── 01-introduction-selectors/
│   ├── index.html
│   └── style.css
└── qa/
    └── 01-introduction-selectors.md
```

## Interview quick recap

- CSS means Cascading Style Sheets.
- Class selectors start with a dot; ID selectors start with a hash.
- `>` is the direct-child combinator; a space is the descendant combinator.
- External CSS is generally preferred for maintainability.
- The cascade is not simply “last rule wins”; specificity and other cascade factors matter.
