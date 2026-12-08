# Metadata, Title, SEO and Scripts

## 1. What Is Metadata?

Metadata is information about an HTML document. It is usually written inside the `<head>` element and helps browsers, search engines, and social platforms understand the page.

Metadata is generally not displayed as normal page content.

## 2. The `<title>` Element

The `<title>` element defines the page title shown in the browser tab, bookmarks, and often search-result titles.

```html
<head>
  <title>Kabeer Ali | MERN Stack Developer</title>
</head>
```

Use a unique, descriptive title for every important page.

## 3. Character Encoding

Declare UTF-8 so the browser can correctly interpret a wide range of characters.

```html
<meta charset="UTF-8">
```

Place the charset declaration near the beginning of `<head>`.

## 4. Viewport Metadata

The viewport meta tag helps a page use the device's actual viewport width on mobile devices.

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

- `width=device-width`: use the device's CSS viewport width.
- `initial-scale=1.0`: start at the normal zoom level.

Avoid disabling user zoom with restrictive `maximum-scale` or `user-scalable=no`; users may need to zoom.

## 5. Description, Author and Theme Color

```html
<meta name="description" content="Portfolio of Kabeer Ali, a MERN stack developer.">
<meta name="author" content="Kabeer Ali">
<meta name="theme-color" content="#101321">
```

- Description: a concise summary that may be used in search snippets.
- Author: identifies the document author.
- Theme color: suggests a browser UI theme color on supported devices.

A meta description is not a guaranteed ranking boost and search engines may generate a different snippet.

## 6. Robots Metadata

Robots metadata communicates crawling and indexing preferences to compliant search engines.

```html
<meta name="robots" content="index, follow">
```

Common directives:
- `index`: the page may be indexed.
- `noindex`: do not include the page in search results.
- `follow`: links may be followed.
- `nofollow`: do not follow links on the page.

Do not use `noindex` on a page you want appearing in search results. A robots meta tag is not access control; protect private pages with authentication and authorization.

## 7. Favicon

A favicon is the small icon associated with a website or browser tab.

```html
<link rel="icon" href="/favicon.ico">
<link rel="icon" type="image/png" href="/favicon-32x32.png">
```

The referenced file must actually exist at that path.

## 8. Open Graph and Social Sharing Metadata

Open Graph metadata helps platforms create a rich preview when a page is shared.

```html
<meta property="og:title" content="Kabeer Ali — Developer Portfolio">
<meta property="og:description" content="Projects, skills and contact information.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://example.com/">
<meta property="og:image" content="https://example.com/preview.png">
```

Use absolute, publicly accessible URLs for social preview images and canonical URLs.

Some platforms also support Twitter/X card metadata:

```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Kabeer Ali — Developer Portfolio">
<meta name="twitter:description" content="Projects, skills and contact information.">
<meta name="twitter:image" content="https://example.com/preview.png">
```

## 9. Canonical URL

A canonical link indicates the preferred URL for a page when similar or duplicate URLs exist.

```html
<link rel="canonical" href="https://example.com/about">
```

Use the correct absolute URL for the current page. Do not copy the same canonical URL onto every page unless they genuinely represent the same content.

## 10. SEO Basics in HTML

SEO (Search Engine Optimization) helps search engines discover and understand useful content. Good HTML foundations include:

- A unique, meaningful `<title>`.
- A useful meta description.
- One clear main page heading and a logical heading hierarchy.
- Descriptive link text instead of repeated “click here”.
- Useful image alternative text.
- Semantic elements such as `<main>`, `<nav>`, and `<article>`.
- Crawlable links and correct canonical URLs.
- Fast, mobile-friendly, accessible content.

Do not add keywords unnaturally or use headings only to change text size.

## 11. Loading JavaScript: normal, defer and async

A normal external script:

```html
<script src="/js/app.js"></script>
```

When the browser reaches it while parsing HTML, it generally pauses parsing to fetch and execute the script.

Deferred script:

```html
<script src="/js/app.js" defer></script>
```

- Downloads while HTML parsing continues.
- Executes after HTML parsing is complete.
- Deferred classic scripts execute in document order.
- Useful for scripts that need the parsed DOM.

Async script:

```html
<script src="/js/analytics.js" async></script>
```

- Downloads while HTML parsing continues.
- Executes as soon as it is ready, potentially pausing parsing.
- Multiple async scripts do not guarantee execution order.
- Useful for independent scripts that do not depend on DOM order or each other.

| Type | Download | Execution |
|---|---|---|
| Normal | Parsing is paused while fetched | Immediately when ready at that parser position |
| defer | In parallel with parsing | After parsing, in document order |
| async | In parallel with parsing | As soon as ready; order not guaranteed |

## 12. JavaScript Module Scripts

```html
<script type="module" src="/js/main.js"></script>
```

Module scripts are deferred by default, use JavaScript modules, and run in strict mode. Use `import` and `export` to organize code.

## 13. Complete Example

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <title>Kabeer Ali | MERN Stack Developer</title>
  <meta name="description" content="Explore the projects and skills of Kabeer Ali, a MERN stack developer.">
  <meta name="author" content="Kabeer Ali">
  <meta name="theme-color" content="#101321">
  <meta name="robots" content="index, follow">

  <link rel="icon" href="/favicon.ico">
  <link rel="canonical" href="https://example.com/">

  <meta property="og:title" content="Kabeer Ali | Developer Portfolio">
  <meta property="og:description" content="Projects, skills and contact information.">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://example.com/">
  <meta property="og:image" content="https://example.com/preview.png">

  <meta name="twitter:card" content="summary_large_image">

  <link rel="stylesheet" href="/css/style.css">
  <script src="/js/main.js" defer></script>
</head>
<body>
  <h1>Welcome to my portfolio</h1>
</body>
</html>
```

Replace example URLs and asset paths with real URLs and files before deployment.

## 14. Common Mistakes

- Missing or duplicate page titles.
- Missing viewport metadata.
- Writing metadata in `<body>` instead of `<head>`.
- Using a relative or broken URL for social preview images.
- Setting `noindex` on a public page unintentionally.
- Using `async` when scripts depend on a specific execution order.
- Assuming meta keywords guarantee better rankings.
- Treating robots metadata as a way to secure private information.

## 15. Interview Questions and Answers

**Q1. What is metadata in HTML?**  
Metadata is information about a document, commonly placed inside `<head>`, that describes the page to browsers, search engines, and other services.

**Q2. What does the title tag do?**  
It defines the document title shown in browser tabs and often used as a search-result title.

**Q3. Why do we use the viewport meta tag?**  
It helps the page render at the device's viewport width and supports responsive layouts.

**Q4. What is the difference between async and defer?**  
Both download scripts without blocking HTML parsing during download. Async executes as soon as ready without guaranteed order; defer executes after parsing and preserves order among deferred classic scripts.

**Q5. What is a canonical URL?**  
It identifies the preferred URL for a page among duplicate or similar URLs.

**Q6. What is Open Graph?**  
A set of metadata properties used by social platforms to build link previews.

**Q7. Does meta description directly guarantee higher rankings?**  
No. It can help describe a page and influence search snippets, but it does not guarantee ranking improvements.

**Q8. Is robots noindex a security feature?**  
No. It is an indexing instruction, not access control.

## 16. Practice Task

Create a professional `<head>` for your developer portfolio:

1. Add UTF-8 and viewport metadata.
2. Add a unique title, description and author.
3. Add theme color and robots metadata.
4. Add a favicon link.
5. Add Open Graph title, description, URL, type and image.
6. Add a Twitter/X card declaration.
7. Add a correct canonical URL.
8. Link an external CSS file.
9. Load your main JavaScript with `defer`.
10. Test the page and verify that the title appears in the browser tab.

Use your own real project URLs when available; otherwise use clearly marked placeholders.

## Quick Revision

- Metadata belongs mainly in `<head>`.
- `<title>` sets the browser document title.
- `charset` declares character encoding.
- `viewport` supports correct mobile layout sizing.
- Open Graph controls many social link preview details.
- Canonical identifies the preferred page URL.
- `defer` runs after parsing and preserves classic-script order.
- `async` runs as soon as ready; order is not guaranteed.
