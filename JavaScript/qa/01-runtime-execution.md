# JavaScript Lesson 01 — Runtime and Execution Interview QA

## Questions with answers

### 1. What is the difference between a JavaScript engine and runtime?
An engine parses/executes JavaScript and manages language-level operations. A runtime combines the engine with host APIs and environment integration such as browser DOM APIs or Node filesystem/network APIs.

### 2. Is the DOM part of JavaScript?
No. The DOM is a web platform API exposed by browsers. JavaScript can use it because the browser host provides it.

### 3. What is ECMAScript?
The standardized language specification that defines core JavaScript syntax and semantics. Browser and Node APIs are specified by other platform/runtime standards.

### 4. What does defer do?
For external classic scripts, it downloads without blocking parsing, runs after document parsing, and preserves order among deferred scripts.

### 5. How does async differ from defer?
Async scripts execute as soon as they finish downloading; order is not guaranteed and execution may interrupt parsing. Defer waits until parsing is complete and preserves order among deferred classic scripts.

### 6. Are ES modules deferred by default?
Yes, module scripts are deferred by default in browser documents and support import/export. They execute in module scope and are strict automatically.

### 7. What is strict mode?
A stricter language mode that disallows or changes selected legacy behaviors and makes certain errors visible. It is not a security sandbox or static type system.

### 8. Are classic scripts strict by default?
No. A classic script needs a `"use strict"` directive (or strict function body). ES modules are strict automatically.

### 9. What is an execution context?
The engine's evaluation state for executing code, including its bindings and relevant execution information. Global, function and module contexts are useful categories.

### 10. Why can a script fail to find an element?
It may execute before the relevant markup is parsed, the selector may be incorrect, or the element may not exist in that document. Choose suitable placement/defer/module loading or wait for DOMContentLoaded when appropriate.

## Quick revision
- Engine executes language; runtime supplies environment APIs.
- `document` is browser-hosted, not core ECMAScript.
- `defer`: after parsing, order preserved among deferred classic scripts.
- `async`: readiness-based execution, ordering not guaranteed.
- Modules: strict automatically, deferred, module-scoped.
- Strict mode: catches some errors; not security/type checking.
