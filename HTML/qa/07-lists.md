# HTML Lists — Interview QA

## Questions

1. Name the three types of lists in HTML.
2. Which element represents an item in an ordered or unordered list?
3. When should you choose `<ul>` instead of `<ol>`?
4. Which `<ol>` attribute sets the starting number?
5. Which `<ol>` attribute changes the numbering style?
6. How should a nested list be placed?
7. What is the purpose of `<dl>`, `<dt>`, and `<dd>`?
8. Which CSS property changes list markers?
9. What does the `reversed` attribute do?
10. Can an `<li>` use a `value` attribute in an ordered list?

## Answers

1. Unordered (`<ul>`), ordered (`<ol>`), and description (`<dl>`) lists.
2. `<li>`.
3. When the order of the items is not meaningful.
4. `start`.
5. `type`.
6. Inside the parent list item's `<li>` element.
7. They define a description list, a term, and its description.
8. `list-style-type`.
9. It reverses the numbering direction so the list counts down.
10. Yes. It sets that item's number in an ordered list.

## Practical assessment

Build a page with skills, MERN implementation steps, nested frontend/backend technology lists, and a glossary description list. Style it with external CSS. Verify that all nested lists are children of the correct parent `<li>`.

## Self-check

- [ ] I can explain when to use `ul`, `ol`, and `dl`.
- [ ] I can use `start`, `type`, and `reversed`.
- [ ] I can create valid nested lists.
- [ ] I can create a description list.
- [ ] I can style markers and spacing with CSS.
