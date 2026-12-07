# HTML Document Structure — Interview Questions & Answers

## 1. What is `<!DOCTYPE html>`?

It is a doctype declaration that tells the browser to use modern HTML standards mode. It is not an HTML element.

## 2. What is the root element of an HTML document?

The `<html>` element is the root element containing the document's head and body.

## 3. What is the purpose of the `lang` attribute?

It declares the primary language of the document, helping assistive technologies and other tools interpret the content appropriately.

## 4. What is the difference between `head` and `body`?

The head contains metadata and resource references; the body contains the page content.

## 5. Why do we declare UTF-8?

UTF-8 supports a broad range of characters and languages and helps avoid character-encoding problems.

## 6. What does the viewport meta tag do?

It configures the layout viewport and initial scale for mobile browsers. It is important for responsive design but does not automatically make content responsive.

## 7. Does the `title` element create a visible heading on the page?

No. It defines the document title, commonly shown in the browser tab. A visible page heading is usually created with a heading element such as `<h1>`.

## 8. What does `<html lang="en">` mean?

It declares the root document element and identifies English as the primary language.

## Scenario question

**A page looks zoomed out on a phone. What basic document metadata should you check?**

Check that the viewport meta tag is present and correctly configured, then inspect the CSS layout for responsive behaviour.
