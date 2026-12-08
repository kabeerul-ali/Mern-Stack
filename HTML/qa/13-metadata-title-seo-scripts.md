# HTML Lesson 13 — Interview QA

## Multiple-choice quiz

1. Which element defines the browser tab title?
   - A. `<meta>`
   - B. `<title>`
   - C. `<header>`
   - D. `<h1>`

2. Which meta tag helps a page use the device's viewport width?
   - A. description
   - B. author
   - C. viewport
   - D. robots

3. Which script attribute downloads in parallel, then executes after HTML parsing while preserving order among deferred classic scripts?
   - A. `defer`
   - B. `async`
   - C. `type`
   - D. `charset`

4. Which metadata family is commonly used to create social sharing previews?
   - A. Robots
   - B. Canonical
   - C. Viewport
   - D. Open Graph

5. Which link relation identifies a page's preferred URL?
   - A. icon
   - B. stylesheet
   - C. preload
   - D. canonical

## Short-answer revision

1. What is metadata, and where is it generally placed?
2. Explain the purpose of the viewport meta tag.
3. Compare normal, async and defer script loading.
4. What is a canonical URL?
5. What is the purpose of Open Graph metadata?
6. Why should robots metadata never be treated as authentication?

## Practical verification checklist

- [ ] Browser tab displays the intended title.
- [ ] Charset and viewport declarations are present.
- [ ] Description is relevant and concise.
- [ ] Favicon path points to an existing file.
- [ ] Social preview metadata uses valid absolute URLs.
- [ ] Canonical URL points to the intended page.
- [ ] Main script uses defer when execution order/DOM readiness matters.
- [ ] No private page is exposed merely because robots metadata was added.
