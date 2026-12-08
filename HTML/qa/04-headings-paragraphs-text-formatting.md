# HTML Headings and Text Formatting — Interview Q&A

## 1. How many heading levels exist in HTML?

Six: `h1`, `h2`, `h3`, `h4`, `h5` and `h6`.

## 2. Should heading elements be used only to make text large?

No. They communicate content hierarchy. CSS should control visual size.

## 3. What is the difference between strong and b?

`strong` indicates strong importance; `b` draws stylistic attention without itself expressing that importance.

## 4. What is the difference between em and i?

`em` marks stress emphasis. `i` represents alternate voice or mood, or a technical term, depending on context.

## 5. What does mark do?

It marks text as relevant or highlighted in a particular context.

## 6. What are sub and sup used for?

They display subscript and superscript text, for example H₂O and x².

## 7. What is the semantic purpose of hr?

It represents a thematic break between paragraph-level topics or sections.

## 8. Is br a void element?

Yes. It represents a meaningful line break and has no closing tag.

## 9. Should br be used to add vertical spacing between paragraphs?

No. Use paragraphs and CSS spacing instead.

## 10. What is the difference between p and br?

A p element represents a paragraph; br creates a line break within text where a line break is meaningful.

## Scenario

**You need bold-looking text that is important to the user. Which element is suitable?**

Use `<strong>` when the content conveys strong importance. Use CSS if the goal is only visual boldness.
