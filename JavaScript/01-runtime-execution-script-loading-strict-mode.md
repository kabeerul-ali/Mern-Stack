# JavaScript Lesson 01 — Runtime, Execution, Script Loading and Strict Mode

## 1. What is JavaScript?
JavaScript is a high-level programming language used to add behavior to web pages and also to build servers, tools and applications. In a browser it can interact with the DOM, respond to events, request data and update UI. Outside browsers, runtimes such as Node.js expose APIs for filesystem, networking and process operations.

HTML describes structure, CSS controls presentation, and JavaScript expresses behavior and logic. These roles overlap through APIs but are useful mental starting points.

## 2. JavaScript engine vs runtime
An **engine** parses and executes JavaScript and commonly includes a compiler/interpreter and garbage collector. Examples include V8 and SpiderMonkey.
A **runtime environment** includes the engine plus host-provided APIs and integration:
- Browser runtime: DOM, events, fetch, timers, browser storage and other web APIs.
- Node.js runtime: process, filesystem, networking, modules and server-side APIs.

The ECMAScript specification defines language behavior; the host environment supplies many APIs. For example, `document` is a browser API, not a core JavaScript language object.

## 3. How source code is executed (mental model)
A simplified path:
1. Source text is parsed and syntax is checked.
2. The engine creates internal representations/bytecode and may compile hot code.
3. Execution creates and uses execution contexts and lexical environments.
4. Runtime operations interact with host APIs as needed.
5. Memory that is no longer reachable may eventually be reclaimed by garbage collection.

Engines optimize dynamically; do not assume every engine follows one exact internal pipeline. Syntax errors prevent the affected script/module from executing as valid code.

## 4. Execution context basics
An execution context is the engine's bookkeeping for evaluating code. A useful beginner model distinguishes:
- Global execution context.
- Function execution contexts created when functions are invoked.
- Module execution contexts for ES modules.

Contexts track such things as lexical bindings and execution state. The call stack represents active execution flow; deeper stack and scope details will be studied with functions, closures and the event loop later.

## 5. Adding JavaScript to HTML
### Inline script (generally avoid for larger code)
```html
<button onclick="alert('Hi')">Say hi</button>
```
Inline event handlers mix behavior with markup and are harder to maintain; use event listeners instead.

### External script
```html
<script src="./app.js"></script>
```
Without `defer` or `async`, a classic external script encountered during parsing can pause HTML parsing while it is fetched and executed. Placement and loading attributes matter.

### Deferred classic script
```html
<script src="./app.js" defer></script>
```
A deferred external classic script downloads without blocking parsing, executes after parsing completes, and preserves document order among deferred classic scripts.

### Async script
```html
<script src="./analytics.js" async></script>
```
An async external script executes as soon as it is ready; execution order is not guaranteed. Use when order/dependency on DOM parsing is not required (often independent scripts).

### ES module
```html
<script type="module" src="./main.js"></script>
```
Modules are deferred by default, use strict mode automatically, and support import/export. Module code has its own scope rather than creating ordinary global bindings for top-level declarations.

## 6. DOM readiness
A classic script placed near the end of body often runs after the preceding markup has been parsed:
```html
<body>
  <button id="save">Save</button>
  <script src="./app.js"></script>
</body>
```
A deferred script is another common approach. If code needs to wait for DOMContentLoaded:
```js
document.addEventListener("DOMContentLoaded", () => {
  const saveButton = document.querySelector("#save");
  console.log(saveButton);
});
```
Do not use readiness handlers as ritual; choose loading strategy based on dependencies.

## 7. Strict mode
Strict mode enables stricter parsing/runtime behavior and catches some silent mistakes.
```js
"use strict";

function createUser() {
  // Assigning to an undeclared identifier throws ReferenceError in strict mode.
  // userName = "Kabeer"; // intentionally invalid
  const userName = "Kabeer";
  return userName;
}
```
For classic scripts, place `"use strict";` at the beginning of the script or function body. ES modules are strict automatically. Strict mode does not make code secure or type-safe.

Some strict-mode differences include:
- Accidental assignment to undeclared identifiers throws instead of creating a global.
- Certain duplicate parameter names are disallowed.
- Plain-function `this` is not automatically substituted with the global object; it remains `undefined`.
- Some legacy syntax is prohibited.

## 8. Browser global environment
Browsers expose host globals such as `window`, `document`, `navigator` and `location`. Availability differs by environment and security context. Avoid assuming browser globals exist in Node.js or server-side code.

## 9. Common beginner mistakes
- Treating JavaScript engine and runtime as identical.
- Assuming `document` is part of the ECMAScript language itself.
- Using `async` when script execution order matters.
- Assuming a classic script is automatically strict.
- Writing inline event handlers in production markup.
- Forgetting that module top-level declarations are module-scoped.
- Depending on implementation-specific engine internals as guaranteed language rules.

## Practice
Create a small HTML page with an external script. Log a message, select a button and attach a click listener. Try loading the script with no attribute, `defer`, `async` and `type="module"`; explain which option fits when script order and DOM access matter. Add strict mode to a classic script and observe an undeclared assignment error.

## Key takeaway
JavaScript is the language; an engine executes it; a runtime adds host APIs. Script-loading strategy determines when code executes relative to parsing and dependencies. Strict mode catches selected mistakes and is automatic for modules.
