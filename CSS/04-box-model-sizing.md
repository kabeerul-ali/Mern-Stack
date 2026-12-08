# CSS Lesson 04 — Box Model and Sizing

## 1. The CSS box model

Every element is laid out as a rectangular box consisting of:

1. Content — text, image or other content.
2. Padding — space between content and border.
3. Border — edge surrounding content and padding.
4. Margin — outside spacing around the border.

## 2. content-box (default)

```css
.card {
  width: 300px;
  padding: 20px;
  border: 5px solid black;
}
```

With default `box-sizing: content-box`, declared width is content width. Total rendered border-box width is:

300 + 20 + 20 + 5 + 5 = **350px**.

Margins are outside this measurement.

## 3. border-box

```css
*, *::before, *::after {
  box-sizing: border-box;
}
```

With `border-box`, declared width includes content, padding and border. A declared width of 300px means the outer border edge is 300px wide (excluding margin).

This global reset is a common practical convention because sizing becomes easier to reason about.

## 4. Padding

Padding adds inner space. It cannot be negative.

```css
.card { padding: 20px; }
.card { padding: 10px 20px; } /* vertical | horizontal */
.card { padding: 10px 20px 30px; } /* top | horizontal | bottom */
.card { padding: 10px 20px 30px 40px; } /* top right bottom left */
```

Longhand properties are `padding-top`, `padding-right`, `padding-bottom`, `padding-left`.

## 5. Margin

Margin creates outside spacing and can be negative.

```css
.container {
  width: 80%;
  max-width: 1100px;
  margin-inline: auto;
}
```

Auto horizontal margins center a block with a constrained width when space is available.

Shorthand order for four values is top, right, bottom, left.

## 6. Margin collapsing

Adjacent vertical margins of block boxes in normal flow can collapse into a single margin. For two positive adjacent margins, the larger one is used rather than their sum.

Horizontal margins do not collapse. Margins also do not collapse in every layout context—for example, flex and grid items do not have ordinary margin collapsing.

## 7. Border and outline

```css
.card {
  border: 1px solid #444;
  outline: 2px solid orange;
  outline-offset: 3px;
}
```

- Border participates in box sizing and takes layout space.
- Outline is drawn outside the border and does not reserve layout space.
- Outline is useful for focus indication; don't remove visible keyboard focus without providing a replacement.

## 8. Width and height constraints

```css
.profile {
  width: 320px;
  max-width: 100%;
  min-height: 180px;
  height: auto;
}
```

Use `min-width`, `max-width`, `min-height` and `max-height` to constrain sizing. Fixed heights can cause content overflow when text grows; flexible heights are often safer for content cards.

## Practice

Create a responsive profile card:
- Set a global border-box reset.
- Give the card a constrained width and 24px padding.
- Add a 1px border and outside margin.
- Center it within a max-width container.
- Add a keyboard-visible focus outline to its contact link/button.
- Use DevTools to inspect content, padding, border and margin dimensions.

## Interview quick review

- Box model layers: content, padding, border, margin.
- Default sizing is content-box.
- Border-box width includes padding and border, not margin.
- Outline does not occupy layout space.
- Vertical margins can collapse in normal block flow.
- `margin-inline: auto` is a convenient way to center a constrained block.
