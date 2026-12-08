# CSS Lesson 02 — Cascade, Inheritance and Specificity

## 1. The cascade

When multiple declarations compete for the same property, the CSS cascade resolves which declaration applies. It considers origin and importance, cascade layers, specificity, and source order (among other defined cascade rules).

```css
p { color: red; }
p { color: blue; }
```

When the declarations have equal cascade precedence and specificity, the later one wins, so the paragraph is blue.

## 2. Specificity

Specificity is one of the cascade criteria used to compare selectors.

A useful simplified selector weight notation is:

- ID selectors: `1-0-0`
- Class, attribute and pseudo-class selectors: `0-1-0`
- Type and pseudo-element selectors: `0-0-1`
- Universal selector and combinators add no specificity.

Example:

```css
p { color: red; }
.text { color: green; }
#message { color: blue; }
```

```html
<p class="text" id="message">Hello</p>
```

The ID selector wins among these ordinary author declarations, absent higher-priority cascade factors.

Important caveats:
- Specificity is compared as a tuple, not by adding arbitrary decimal values.
- `:where()` contributes zero specificity.
- `:is()`, `:not()` and `:has()` take specificity from their argument lists.
- Inline styles are not simply another ID selector.
- `!important` affects importance in the cascade; it is not a numeric specificity score.
- Cascade layers and origin/importance can decide precedence before specificity is compared.

## 3. Inheritance

Some properties inherit computed values from their parent by default.

Common inherited properties include:
- `color`
- `font-family`
- `font-size`
- `line-height`

```css
body {
  color: purple;
  font-family: Arial, sans-serif;
}
```

Text descendants generally inherit these values unless their own declarations or other cascade rules override them.

Properties such as `margin`, `padding`, `border` and `width` are generally not inherited.

## 4. CSS-wide keywords

```css
color: inherit;
color: initial;
color: unset;
color: revert;
```

- `inherit`: use the parent's computed value.
- `initial`: use the property's defined initial value.
- `unset`: behaves as inherit for inherited properties and initial for non-inherited properties.
- `revert`: rolls the property back to the previous cascade origin.

## 5. Debugging in DevTools

1. Inspect the element.
2. Open the Styles panel.
3. Find the declarations that match the property.
4. Notice crossed-out declarations and the winning rule.
5. Check specificity, importance, layers and source order.
6. Avoid adding `!important` reflexively; simplify conflicting rules instead.

## Practice

Create an HTML paragraph with element, class and ID selectors that assign different colors. Predict the winner, test in the browser, then remove the ID rule and observe the change.

## Interview questions

1. What is the cascade and how is it different from specificity?
2. Does an ID selector always win?
3. Explain inherited vs non-inherited properties.
4. Compare `inherit`, `initial`, `unset` and `revert`.
5. Is `!important` a specificity value such as 1000? No; it changes importance in cascade resolution.
