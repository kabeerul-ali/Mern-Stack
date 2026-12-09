# CSS Lesson 09 — Pseudo-Classes, Pseudo-Elements and Advanced Selectors

## Learning objectives
- Distinguish pseudo-classes from pseudo-elements.
- Select elements by state, structure, attributes and relationships.
- Understand selector specificity, especially `:is()` and `:where()`.
- Build useful accessible interaction states without JavaScript.

## 1. Pseudo-class: select an element condition/state
A pseudo-class starts with one colon (`:`). It matches an existing element when a condition is true; it does not create a new element.

```css
button:hover { background: #222; }
input:focus { outline: 2px solid royalblue; }
input:checked { accent-color: seagreen; }
button:disabled { opacity: .45; cursor: not-allowed; }
a:visited { color: purple; }
```

Useful interaction states:
- `:hover`: pointer is over the element; not a substitute for keyboard support.
- `:focus`: element currently receives keyboard/programmatic focus.
- `:focus-visible`: browser decides a visible focus indicator is appropriate, commonly keyboard navigation.
- `:active`: element is being activated (e.g. mouse pressed).
- `:checked`, `:disabled`, `:required`, `:valid`, `:invalid`: form-control state.

**Accessibility rule:** Never remove outlines globally without providing a clear replacement. Prefer `:focus-visible` styling.

## 2. Structural and logical pseudo-classes
```css
li:first-child { font-weight: 700; }
li:last-child { border-bottom: 0; }
tr:nth-child(even) { background: #f4f4f4; }
.card:not(.featured) { opacity: .9; }
:is(h1, h2, h3) { line-height: 1.15; }
:where(header, footer) a { text-decoration: none; }
```

- `:nth-child(odd/even)`: alternating positions.
- `:nth-child(3n)`: every third child (positions 3, 6, 9...).
- `:nth-child(2n + 1)`: odd positions; arithmetic uses An+B.
- `:not(selector)`: excludes matching elements.
- `:is(...)`: selector grouping; specificity equals the most specific argument in its list.
- `:where(...)`: grouping with zero specificity, useful for easy-to-override defaults.

Remember: `:nth-child()` counts siblings of all element types. `:nth-of-type()` counts siblings of the same tag type.

## 3. Pseudo-elements: style a part or generated box
Pseudo-elements use two colons (`::`) in modern syntax. They target a part of an element or create a generated box.

```css
.notice::before {
  content: "ℹ ";
  color: steelblue;
}
p::first-letter { font-size: 2rem; }
p::first-line { font-weight: 700; }
::selection { background: gold; color: #111; }
input::placeholder { color: #888; }
```

`::before` and `::after` generally require `content` to generate their box. Generated content is decorative; don't put essential information or meaningful accessible text only there.

## 4. Attribute selectors
Select elements based on attributes and values:

```css
input[required] { border-left: 3px solid orange; }
input[type="email"] { width: 100%; }
a[target="_blank"] { text-decoration-style: dotted; }
a[href^="https"] { color: seagreen; } /* begins with */
a[href$=".pdf"] { font-weight: 700; } /* ends with */
[class*="col-"] { box-sizing: border-box; } /* contains */
```

Operators:
- `[attr]`: attribute exists.
- `[attr="value"]`: exact value.
- `^=`: starts with; `$=`: ends with; `*=`: contains.
- `~=`: contains a whitespace-separated word; `|=`: exact value or starts with value followed by hyphen.

## 5. Combinators: express relationships
```css
.card p { }       /* descendant: any p inside .card */
.card > p { }     /* direct child p only */
h2 + p { }       /* immediately following sibling p */
h2 ~ p { }       /* any later sibling p */
```
Whitespace is the descendant combinator. The child combinator `>` is stricter. Adjacent sibling `+` matches one immediately following sibling; general sibling `~` matches later siblings sharing the same parent.

## 6. Specificity and selector hygiene
Specificity is commonly compared as ID / class-attribute-pseudo-class / type-pseudo-element. Combinators add no specificity. `:is()` takes the maximum specificity among its arguments; `:where()` contributes zero. Avoid escalating selectors just to win a cascade; use predictable component classes and source order.

## Practical example
```css
/* Zebra rows and interactive accessible button */
tbody tr:nth-child(even) { background: #f7f8fb; }
.action {
  border: 1px solid transparent;
  transition: background-color .18s ease, transform .18s ease;
}
.action:hover { background: #272b3d; }
.action:focus-visible { outline: 3px solid #d6b476; outline-offset: 3px; }
.action:active { transform: translateY(1px); }
.action:disabled { cursor: not-allowed; opacity: .5; }
.field:invalid:not(:placeholder-shown) { border-color: #d94848; }
.card::after { content: ""; display: block; height: 2px; background: currentColor; }
```

## Practice
1. Create zebra-striped table rows.
2. Style a button for hover, keyboard focus, pressed and disabled states.
3. Show required/invalid input styling without hiding browser validation.
4. Add a decorative badge with `::before` and `content`.
5. Compare `.panel p` and `.panel > p` using nested markup.
6. Style links to PDF files with `[href$=".pdf"]`.
7. Demonstrate how `:where()` makes a reset easier to override.

## Common mistakes
- Confusing `:nth-child()` with `:nth-of-type()`.
- Styling hover only and forgetting keyboard focus.
- Expecting `::before` to appear without `content`.
- Putting important text only in generated content.
- Assuming `:is()` and `:where()` have equal specificity.
- Writing overly complex selectors that tightly couple CSS to markup.

## Quick recap
Pseudo-classes match conditions; pseudo-elements style generated/element parts; attribute selectors inspect attributes; combinators describe relationships. Keep selectors readable and accessible.
