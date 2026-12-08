# HTML Tags, Elements, Attributes and Nesting — Interview Q&A

## 1. What is an HTML tag?

A tag is markup in angle brackets, such as `<p>` or `</p>`, used to mark an element's start or end where applicable.

## 2. What is an HTML element?

An element is the complete HTML structure, often including opening tag, content and closing tag, for example `<p>Hello</p>`.

## 3. What are attributes?

Attributes provide additional information or configuration and are usually written in the opening tag as name-value pairs.

## 4. What is the difference between id and class?

An id should uniquely identify one element in the document. A class can be applied to multiple elements and can contain multiple class tokens.

## 5. What is a void element?

A void element cannot contain child content and has no closing tag. Examples include img, input, br, hr and meta.

## 6. What is nesting?

Nesting means placing one element inside another. Proper nesting follows the reverse order of opening and also respects each element's content model.

## 7. Is img a self-closing element?

In HTML, img is a void element. The slash in `<img />` is accepted but is not what makes it void.

## 8. Are HTML comments visible on the webpage?

Comments are not rendered as page content, but they can be seen by inspecting the source. Never store secrets in them.

## 9. What happens if tags are improperly nested?

Browsers attempt error recovery, but invalid nesting can lead to unexpected DOM structures, rendering or accessibility issues. Write valid markup.

## 10. Can the same class be used on several elements?

Yes. Classes are reusable; they are commonly used for CSS styling and JavaScript selection.

## Quick Check

Which is a complete element? `<p>Hello</p>`.

Which is void? `<img>`.

Which is correctly nested? `<b><i>Text</i></b>`.
