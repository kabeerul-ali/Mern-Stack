# Lesson 11: Semantic HTML

## 1. What is Semantic HTML?

Semantic HTML means using HTML elements that describe the meaning and purpose of their content.

Non-semantic example:

```html
<div>
  <div>My Website</div>
  <div>Home | About | Contact</div>
  <div>Welcome to my website</div>
</div>
```

Semantic example:

```html
<header>
  <h1>My Website</h1>
</header>
<nav>
  <a href="/">Home</a>
  <a href="/about">About</a>
</nav>
<main>
  <h2>Welcome to my website</h2>
</main>
```

Both can look similar in the browser, but semantic elements communicate the structure and purpose of the content.

## 2. Main semantic elements

| Element | Purpose |
|---|---|
| `<header>` | Introductory content or a page/section header |
| `<nav>` | Major navigation links |
| `<main>` | Primary content of the document; normally one per page |
| `<section>` | Groups related content, usually with a heading |
| `<article>` | Independent, self-contained content such as a blog post |
| `<aside>` | Complementary content such as a sidebar or related links |
| `<footer>` | Footer information for a page or section |

A page can have more than one header or footer when they belong to different sections or articles. A document should generally have one main element representing its central content.

## 3. Additional semantic elements

### figure and figcaption

Use `figure` to group self-contained media, and `figcaption` for its caption.

```html
<figure>
  <img src="school.jpg" alt="School building">
  <figcaption>Our school campus</figcaption>
</figure>
```

### time

Represents a date or time. The `datetime` attribute provides a machine-readable value.

```html
<time datetime="2026-12-08">December 8, 2026</time>
```

### address

Represents contact information for the nearest article or body ancestor.

```html
<address>
  Contact: <a href="mailto:hello@example.com">hello@example.com</a>
</address>
```

It is not intended as a generic wrapper for every postal address.

### details and summary

Create a disclosure widget that users can expand and collapse.

```html
<details>
  <summary>What is HTML?</summary>
  <p>HTML stands for HyperText Markup Language.</p>
</details>
```

### mark

Highlights text relevant to the current context.

```html
<p>Search result: <mark>Semantic HTML</mark></p>
```

### dialog

Represents a dialog box or modal.

```html
<dialog open>
  <h2>Welcome</h2>
  <p>This is a dialog box.</p>
</dialog>
```

JavaScript can open a modal dialog with `showModal()` and close it with `close()`.

## 4. Complete semantic website structure

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Blog</title>
</head>
<body>
  <header>
    <h1>My Blog</h1>
    <nav aria-label="Main navigation">
      <a href="/">Home</a>
      <a href="/about">About</a>
      <a href="/contact">Contact</a>
    </nav>
  </header>

  <main>
    <section>
      <h2>Latest Articles</h2>
      <article>
        <h3>Learning HTML</h3>
        <p>HTML is the foundation of web development.</p>
        <time datetime="2026-12-08">December 8, 2026</time>
      </article>
      <article>
        <h3>Learning CSS</h3>
        <p>CSS is used to style web pages.</p>
      </article>
    </section>

    <aside>
      <h2>Related Topics</h2>
      <a href="/javascript">JavaScript</a>
    </aside>
  </main>

  <footer>
    <p>&copy; 2026 My Blog. All rights reserved.</p>
  </footer>
</body>
</html>
```

## 5. Semantic vs non-semantic elements

| Semantic elements | Non-semantic elements |
|---|---|
| `header` | `div` |
| `nav` | `div` |
| `main` | `div` |
| `article` | `div` |
| `footer` | `div` |
| `section` | `div` |

`div` and `span` are not bad elements. They are generic containers and are appropriate when no more meaningful element fits.

## 6. Why semantic HTML matters

1. **Accessibility:** Assistive technologies can identify landmarks and content roles.
2. **SEO:** Clear structure can help search engines interpret page content.
3. **Readability:** Developers can understand the code more easily.
4. **Maintainability:** Large pages become easier to organize.
5. **Structure:** Content has a meaningful organization.

Semantic HTML alone does not make a site fully accessible. Use correct headings, labels, keyboard support, meaningful link text and appropriate image alt text too.

## 7. Common mistakes

- Using `section` for every container without a meaningful section.
- Using `article` for content that is not independently meaningful.
- Using multiple main elements as the primary content of one document.
- Using `nav` for every small group of links instead of major navigation.
- Treating `header` and `footer` as generic replacements for every container.
- Forgetting meaningful headings inside sections.

## 8. Interview questions and answers

**Q1. What is Semantic HTML?**  
Semantic HTML uses elements that describe the meaning of their content.

**Q2. What is the difference between div and section?**  
A div is a generic container. A section groups related content, normally with a heading.

**Q3. What is the purpose of main?**  
It identifies the primary content of a document.

**Q4. What is the difference between article and section?**  
An article is independently meaningful content. A section groups related content within a page.

**Q5. What is the purpose of aside?**  
It represents complementary content, such as related information or a sidebar.

**Q6. What is figcaption?**  
It provides a caption for content inside a figure.

**Q7. Does semantic HTML improve accessibility?**  
Yes. It helps assistive technologies understand page landmarks and content roles.

**Q8. What is the difference between details and summary?**  
Details creates expandable content; summary provides its visible heading.

## 9. Practice task: Semantic Blog Homepage

Build a blog homepage using HTML and external CSS.

Requirements:
- Header with website logo or name.
- Navigation with Home, About and Contact links.
- Main content area.
- At least three articles, each with a heading and paragraph.
- An aside section with related links.
- A figure with image and figcaption.
- A details/summary FAQ.
- Footer with copyright information.
- Responsive styling using external CSS.

Test the structure in the browser and inspect the HTML to ensure each element has been chosen for its meaning.

## 10. Revision checklist

- Explain why semantic HTML is useful.
- Choose between section and article for a given example.
- Identify the main landmark and navigation landmark.
- Build a figure with its caption.
- Create an expandable details element.
- Explain why div and span are still useful.
