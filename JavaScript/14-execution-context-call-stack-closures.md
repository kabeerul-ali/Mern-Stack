# JavaScript Lesson 14 — Execution Context, Call Stack, Lexical Environment and Closures

## Execution Context
An execution context is the conceptual environment in which JavaScript evaluates code. Commonly discussed contexts are the global context, function contexts, and eval contexts (avoid eval in normal application code).

A script begins with a global execution context. Calling a function creates a new function execution context; returning from it resumes the caller.

## Creation and execution phases
As a useful mental model, context setup establishes bindings before statements run:
- `var` bindings are initialized to `undefined`.
- Function declarations are available for calls before their textual position.
- `let` and `const` bindings exist but remain uninitialized until their declaration is evaluated; accessing them earlier throws ReferenceError (TDZ).

Hoisting describes observable binding behavior; it does not mean source code is literally moved.

## Call stack (LIFO)
The call stack tracks active execution frames. Last called function completes first (Last In, First Out).

```js
function alpha() { beta(); console.log("alpha"); }
function beta() { gamma(); console.log("beta"); }
function gamma() { console.log("gamma"); }
alpha();
// gamma, beta, alpha
```

Deep or unbounded recursion can exceed stack capacity and cause a stack overflow.

## Lexical environment and scope chain
Lexical scope is determined by where code is defined. Identifier lookup searches the current environment, then enclosing lexical environments, then outer/global environments.

```js
const city = "Delhi";
function outer() {
  const country = "India";
  function inner() { console.log(city, country); }
  inner();
}
outer();
```

## Closure
A closure is a function together with access to the lexical environment it was created in. It can keep access to outer bindings after the outer function has returned.

```js
function makeCounter() {
  let count = 0;
  return () => ++count;
}
const counter = makeCounter();
counter(); // 1
counter(); // 2
```

Each call to makeCounter creates a distinct environment. This pattern can encapsulate state: outside code can invoke the returned function but cannot directly access the local count binding.

Use cases: private state, function factories, callbacks, event handlers, memoization, and understanding React hooks.

## var vs let in asynchronous callbacks
```js
for (var i = 1; i <= 3; i++) setTimeout(() => console.log(i), 0);
// 4, 4, 4

for (let j = 1; j <= 3; j++) setTimeout(() => console.log(j), 0);
// 1, 2, 3
```
The var callbacks share one function-scoped binding; let provides per-iteration bindings.

## Memory note
Closures retain access to referenced lexical bindings. A closure is not automatically a leak, but long-lived callbacks/listeners that retain large or unnecessary objects can cause memory retention. Remove listeners and release references when no longer needed.

## this is distinct
Normal function `this` is determined by how it is called (call-site rules). Arrow functions do not create their own this; they capture surrounding lexical this. This is explored in the next lesson.

## Practice
- Implement a closure counter with increment/decrement/reset.
- Implement createBankAccount(balance) exposing deposit, withdraw and getBalance but not the raw balance.
- Compare var and let timer-loop output.
- Diagram three nested calls and identify push/pop sequence.
- Implement createMultiplier(n) returning a function that multiplies its argument.

Suggested project structure:
```text
JavaScript/projects/closures-execution/
├── index.html
├── css/style.css
└── js/script.js
```
