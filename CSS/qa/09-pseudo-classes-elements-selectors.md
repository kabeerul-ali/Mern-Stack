# CSS Lesson 09 — Interview Questions and Answers

## 1. What is a pseudo-class?
A pseudo-class selects an existing element based on a state, condition or position, such as `:hover`, `:focus`, `:checked` or `:nth-child()`.

## 2. What is a pseudo-element?
A pseudo-element styles a particular part of an element or creates a generated box, for example `::first-letter`, `::before` and `::after`.

## 3. Difference between `:focus` and `:focus-visible`?
`:focus` applies whenever an element has focus. `:focus-visible` applies when the browser determines a visible focus indicator is appropriate, commonly during keyboard navigation. It helps avoid unnecessary pointer-focus rings while preserving keyboard usability.

## 4. What does `:nth-child(3n)` select?
Every third sibling position: 3, 6, 9, 12 and so on. It counts element positions among siblings, not just elements of the selector's tag type.

## 5. Difference between `:nth-child()` and `:nth-of-type()`?
The former counts an element's position among all element siblings; the latter counts position among siblings of the same element type.

## 6. Difference between `:is()` and `:where()`?
Both group selector alternatives. `:is()` adopts the highest specificity of its arguments; `:where()` always contributes zero specificity, making defaults easier to override.

## 7. Explain CSS attribute selector operators.
`[attr]` checks existence, `=` exact match, `^=` prefix, `$=` suffix, `*=` substring, `~=` whitespace-separated word, and `|=` exact value or value followed by a hyphen.

## 8. Explain descendant, child, adjacent and general sibling combinators.
`.a p` selects any descendant paragraph; `.a > p` direct-child paragraphs; `h2 + p` the immediately next sibling paragraph; `h2 ~ p` later sibling paragraphs under the same parent.

## 9. Why do `::before` and `::after` usually need `content`?
The content property establishes generated content for their pseudo-element boxes. Even an empty string (`content: ""`) can create a decorative box for styling.

## 10. Is generated content appropriate for essential text?
No. Important meaning, labels, instructions and status should exist in the document/accessibility structure. Generated content is best used decoratively.

## 11. Do combinators increase specificity?
No. Combinators such as whitespace, `>`, `+` and `~` contribute no specificity by themselves; the selectors on either side do.

## 12. How would you style keyboard focus accessibly?
Use a visible `:focus-visible` outline with adequate contrast and offset. Do not remove the browser outline unless replacing it with an equally clear focus indicator.

## Practice answers (expected concepts)
- Zebra rows: `tr:nth-child(even)`.
- Direct children only: `.parent > .child`.
- PDF link suffix: `a[href$=".pdf"]`.
- Low-specificity defaults: `:where(...)`.
- Disabled button: `button:disabled`.
