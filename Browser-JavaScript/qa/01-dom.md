# DOM Interview Q&A
1. What is DOM? A programming interface representing a document as a tree of nodes.
2. Is DOM core JavaScript? No, it is a Web API.
3. HTML vs DOM? Markup versus runtime object representation.
4. Node vs element? Elements are nodes; text and comments are also nodes.
5. Window vs document? Browser global environment versus current document.
6. getElementById? Returns matching element or null.
7. querySelector? First CSS selector match or null.
8. querySelectorAll? Static NodeList of matches.
9. HTMLCollection vs NodeList? Elements versus nodes; NodeList can be live or static.
10. Live collection? Reflects relevant DOM changes automatically.
11. Convert NodeList to array? Array.from or spread.
12. Traversal? Navigate related nodes.
13. children vs childNodes? Elements versus all direct nodes.
14. parentNode vs parentElement? Any parent node versus element parent.
15. firstChild vs firstElementChild? First node versus first element.
16. closest? Nearest matching self or ancestor.
17. matches? Tests CSS selector.
18. contains? Tests inclusive descendant relationship.
19. createElement? Creates a detached element.
20. append vs appendChild? Multiple strings/nodes versus one node; undefined versus inserted node.
21. prepend? Insert before existing children.
22. Appending existing node? Moves it.
23. cloneNode? Copies node, optionally descendants.
24. Does cloning copy registered listeners? No.
25. DocumentFragment? Temporary node container.
26. Fragment after insertion? Empty.
27. DOMContentLoaded? Parsing and relevant deferred/module script execution complete.
28. Remove element? remove or removeChild.
29. replaceChildren? Replace all child nodes.
30. Why avoid untrusted innerHTML? XSS risk.

## Output questions
- Missing ID: null.
- Missing querySelectorAll match length: 0.
- document.nodeType: 9.
- document.body.nodeType: 1.
- document.documentElement.parentElement: null.
- document.createElement("p").isConnected: false.
- A node contains itself: true.
- append("Hello") returns undefined.
- A new div containing only text has children.length 0 and childNodes.length 1.
