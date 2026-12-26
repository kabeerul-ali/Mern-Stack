# Lesson 19 — Modules Interview Q&A

1. What is a module? A reusable unit with its own scope and explicit exports.
2. Why modules? Reuse, maintainability, encapsulation and dependency management.
3. ESM? Standard JavaScript import/export system.
4. Named export? A value exposed under a specific name; multiple allowed.
5. Default export? A module's default exported value; at most one.
6. Both together? Yes.
7. Rename imports? Use as for named imports; any local identifier for default.
8. import vs require? ESM syntax versus CommonJS loading function.
9. Dynamic import? Runtime expression returning a promise of a namespace.
10. Lazy loading? Loading resources when needed.
11. Tree shaking? Build optimization removing unused code when possible.
12. Live bindings? Imports reflect changes to exported bindings.
13. Reassign imports? No; imported bindings are read-only.
14. Circular dependency? Modules directly or indirectly depend on each other.
15. Caching? Reuse the same resolved module instance.
16. Barrel file? Central re-export module.
17. Side-effect import? Executes a module without importing bindings.
18. Strict mode? Automatic in ESM.
19. module.exports vs exports? The former defines exported value; the latter initially aliases it.
20. Top-level await? Await directly in an ES module.
21. export *? Re-exports named exports, not default.
22. Static imports inside functions? No; use dynamic import.
23. Top-level this? undefined in ESM.
24. Enable Node ESM? .mjs or package.json type module.
25. Repeated imports execute repeatedly? Normally no, same resolved instance evaluates once.

## Output questions
- export const x=10; import {x as y}; console.log(y): 10.
- Default function returns Hello; import under welcome and invoke: Hello.
- Export count=0 and increment twice through imported function: count is 2.
- Two default exports in one module: SyntaxError.
- Top-level console.log(this) in ESM: undefined.
- Assign to imported binding: TypeError.
- CommonJS exports={x:10}; console.log(module.exports): {} if initially unchanged.
- import("./math.js") instanceof Promise: true.
