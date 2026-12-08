# HTML 05 — Links and Navigation: Interview QA

## Core questions

**1. Which element creates a hyperlink?**  
The `<a>` (anchor) element.

**2. Which attribute defines an anchor destination?**  
`href`.

**3. How do you link to an element on the same page?**  
Assign it a unique `id` and use `href="#that-id"`.

**4. What is the difference between absolute and relative URLs?**  
An absolute URL specifies the complete destination (including scheme/host in typical web URLs); a relative URL is resolved against the current document URL.

**5. What does `target="_blank"` request?**  
Opening the destination in a new browsing context, commonly a tab.

**6. Why might you add `rel="noopener"` to a blank-target link?**  
It prevents the opened page from receiving a reference to the opener browsing context. Modern browsers implicitly apply this protection to `_blank`, but explicit markup remains understandable.

**7. What does `rel="noreferrer"` do?**  
Suppresses the Referer header and also provides noopener behavior in modern browsers.

**8. How do you create an email link?**  
`<a href="mailto:person@example.com">Email</a>`.

**9. How do you create a telephone link?**  
`<a href="tel:+911234567890">Call</a>`.

**10. Does the download attribute guarantee a download?**  
No. Browser behavior and same-origin/security restrictions can affect it.

**11. What is the purpose of the nav element?**  
It identifies a major navigation landmark containing navigation links.

**12. Anchor vs button?**  
Anchor navigates to a resource/location; button performs an action.

## Practical questions

**13. Fix this broken link:**

```html
<a src="about.html">About</a>
```

**Answer:**

```html
<a href="about.html">About</a>
```

**14. Write a link to the Projects section.**

```html
<a href="#projects">Projects</a>
<section id="projects"><h2>Projects</h2></section>
```

**15. Link from pages/contact.html to root index.html.**

```html
<a href="../index.html">Home</a>
```

**16. What is wrong with “Click here” as the only link text?**  
It does not communicate the destination/purpose clearly, especially when links are encountered out of context. Prefer descriptive text.

**17. Should a link contain a button?**  
No. Do not nest interactive controls. Choose the correct semantic element for the intended behavior.

## Quick quiz answer key

- Destination attribute: `href`
- Fragment link to About: `href="#about"`
- Submit/perform an action: `<button>`
