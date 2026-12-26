# Lesson 02 — Interview Q&A
1. What is innerHTML? Child HTML markup getter/setter.
2. What is textContent? Descendant text getter/setter without HTML parsing.
3. What is innerText? Rendering-aware text.
4. innerHTML vs textContent? HTML parsing versus literal text.
5. innerText vs textContent? Rendered versus all descendant text.
6. Safe plain user input? textContent.
7. outerHTML? Markup including the element itself.
8. Attribute? Additional element configuration.
9. Missing getAttribute? null.
10. setAttribute? Add or update an attribute.
11. hasAttribute? Check presence.
12. toggleAttribute? Toggle or force presence.
13. Attributes vs properties? Markup/default configuration versus DOM object state.
14. Boolean attributes? Presence means true.
15. disabled="false"? Still disabled.
16. className? Complete class string.
17. classList? DOMTokenList for class tokens.
18. className vs classList? Whole string versus individual tokens.
19. toggle return? Final presence boolean.
20. Multiple classes? Pass separate arguments to add.
21. element.style? Inline CSS declarations.
22. getComputedStyle? Read-only resolved CSS values.
23. cssText? Complete inline declaration string.
24. Change CSS variable? style.setProperty("--name", value).
25. data-*? Custom data attributes.
26. dataset? DOMStringMap reflecting custom data attributes.
27. Dataset value type? String; absent property undefined.
28. Remove dataset? delete element.dataset.key or removeAttribute.
29. CSS data selector? [data-status="active"].
30. Store secrets in dataset? No; client data is visible and modifiable.

## Output questions
- innerHTML="<b>Hello</b>"; textContent => Hello.
- textContent="<b>Hello</b>"; children.length => 0.
- Missing getAttribute("id") => null.
- setAttribute("disabled","false"); disabled => true.
- className="card active"; className="hidden" => hidden.
- Add active twice; classList.length => 1.
- Toggle absent active twice => true, false.
- dataset.price=100; dataset.price+20 => "10020".
- dataset.active=false; Boolean(dataset.active) => true.
- dataset.userId=101; getAttribute("data-user-id") => "101".
- Input value attribute A; property B; getAttribute("value") => A.
- Set inline color red then removeProperty("color"); style.color => "".
