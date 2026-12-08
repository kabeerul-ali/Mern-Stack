# HTML Interview Revision — Final Review

**Status:** Completed  
**Result:** 9/10 in the interactive 10-question mock quiz.

## Core concepts

- HTML (HyperText Markup Language) is a markup language used to structure content on the web; it is not a programming language.
- A standard document contains `<!doctype html>`, `html`, `head`, and `body`.
- Tags form elements; attributes provide additional information. `id` should be unique, while `class` can be reused.
- HTML defines structure and meaning, CSS presentation, and JavaScript behavior.
- Semantic elements such as `header`, `nav`, `main`, `article`, `section`, and `footer` communicate the purpose of content.
- `div` is a generic block container; `span` is a generic inline container. Prefer meaningful semantic elements when they fit.
- Void elements, such as `br`, `img`, and `input`, do not have closing tags.

## Links, images and responsive content

- Use `a` for navigation and `button` for an action.
- `src` identifies the image resource; `alt` supplies an accessible text alternative.
- Use `alt=""` for purely decorative images so assistive technology can skip them.
- `srcset` and `sizes` can help browsers choose an appropriate image resource.
- Use descriptive link text; avoid vague labels such as “click here”.

## Forms

- A `label` associates with a control using matching `for` and `id`.
- The `name` attribute identifies submitted form data; `id` identifies an element in the document.
- `required`, `min`, `max`, `minlength`, `maxlength`, `pattern`, and input `type` enable native validation.
- `fieldset` and `legend` group related controls and name the group.
- GET commonly places form data in the URL and is useful for searches; POST sends data in the request body. Neither alone replaces server-side validation.

## Metadata and scripts

- `charset` declares character encoding; viewport metadata helps mobile layout.
- `title` names the document/tab; description metadata may be used by search engines as a snippet.
- A canonical link indicates a preferred URL for duplicate or similar pages.
- `defer` downloads a classic external script while parsing and executes it after parsing, preserving document order among deferred scripts.
- `async` executes an external script as soon as it is ready; execution order is not guaranteed.
- Module scripts are deferred by default.

## Accessibility and practical quality

- Use semantic landmarks, meaningful headings, keyboard-operable controls, visible focus, and properly associated labels.
- Provide useful alternative text for informative images.
- Native HTML semantics should be preferred; ARIA supplements semantics when necessary, not as a replacement for correct native elements.
- Validate markup, inspect browser DevTools, and test with keyboard and mobile layouts.

## Common interview traps

1. Multiple `h1` elements are technically allowed in modern HTML, but a clear, logical heading hierarchy is best practice.
2. HTML tag names are generally case-insensitive, but lowercase is conventional.
3. `alt` is an image text alternative; `title` is supplemental advisory information and is not a substitute.
4. `br` is a void element; do not write a closing `</br>`.
5. Use `main` for the page's dominant content; typically one visible main landmark per page.
6. Client-side validation improves UX but must be repeated on the server.
7. An iframe embeds another browsing context; consider title, permissions, and security attributes.

## Quick answers

- **HTML vs HTML5?** HTML5 refers to the major modern HTML standard generation and its platform capabilities; HTML today evolves as a living standard.
- **Why semantic HTML?** Better meaning, accessibility, maintainability, and machine interpretation.
- **Why label + input id?** Programmatic association and a larger clickable label target.
- **When use defer?** For classic external scripts that should execute after parsing without blocking it.
- **What is canonical?** A hint identifying the preferred URL for a page.
- **What is ARIA?** Accessible Rich Internet Applications attributes that add accessibility semantics where native HTML alone is insufficient.

## Mock quiz result

**9 correct / 10 questions.** Review the distinction between `defer` and `async`: the correct answer for scripts that execute after HTML parsing while preserving deferred-script order is `defer`.
