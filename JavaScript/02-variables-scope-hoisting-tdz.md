# JavaScript Lesson 02 — Variables, Scope, Hoisting and Temporal Dead Zone

## Learning objectives
- Distinguish declaration, initialization, assignment and reassignment.
- Explain the practical differences among `var`, `let` and `const`.
- Understand global, function, block and lexical scope.
- Describe hoisting and the Temporal Dead Zone (TDZ) accurately.
- Recognize shadowing and the classic loop-closure issue.

## 1. Variables
A variable is a named binding through which a program refers to a value.

```js
let score;          // declaration
score = 100;        // assignment
let level = 1;      // declaration + initialization
level = 2;          // reassignment
```

- **Declaration:** introduces a binding.
- **Initialization:** gives it its initial value.
- **Assignment:** stores a value in a binding.
- **Reassignment:** assigns another value to an existing binding.

## 2. var, let and const

```js
var oldValue = 1;
var oldValue = 2; // redeclaration allowed in the same scope
oldValue = 3;     // reassignment allowed

let counter = 0;
counter = 1;      // reassignment allowed
// let counter = 2; // SyntaxError in the same lexical scope

const API_VERSION = 1;
// API_VERSION = 2; // TypeError
// const endpoint;  // SyntaxError: initializer required
```

| Behavior | var | let | const |
|---|---|---|---|
| Same-scope redeclaration | Allowed | Not allowed | Not allowed |
| Reassignment | Allowed | Allowed | Not allowed |
| Scope | Function or global-script | Block | Block |
| Hoisted | Yes; initialized to undefined | Binding created, uninitialized until declaration | Binding created, uninitialized until declaration |
| Access before declaration | undefined (when in same var scope) | ReferenceError (TDZ) | ReferenceError (TDZ) |
| Initializer required | No | No | Yes |

Prefer **const by default**, **let when reassignment is needed**, and avoid var in new code. This is a convention, not a claim that const makes referenced objects deeply immutable.

## 3. const and object mutation
`const` protects the binding from reassignment; it does not freeze the referenced object.

```js
const profile = { name: "Kabeer" };
profile.name = "Ali"; // valid: mutate a property
// profile = {};      // invalid: reassign the binding
```

Use `Object.freeze()` for shallow freezing when appropriate; nested objects remain mutable unless separately handled.

## 4. Scope
Scope determines where a binding can be accessed.

### Global / top-level scope
Top-level behavior differs between classic browser scripts, modules and Node environments. In a browser classic script, top-level var can become a property of the global object; top-level let/const do not. ES module top-level declarations are module-scoped.

### Function scope
`var` is function-scoped:

```js
function example() {
  var message = "inside";
}
// message is not accessible here
```

### Block scope
`let` and `const` are scoped to their nearest enclosing block:

```js
if (true) {
  let local = 10;
  const fixed = 20;
  var leaksOut = 30;
}
// local and fixed are inaccessible here
console.log(leaksOut); // 30 (assuming same containing function/global script)
```

### Lexical scope and shadowing
Nested code can access bindings in its enclosing lexical environment. An inner declaration can shadow an outer name.

```js
const label = "outer";
{
  const label = "inner";
  console.log(label); // inner
}
console.log(label); // outer
```

Shadowing is legal for nested lexical scopes, but confusing or accidental shadowing should be avoided.

## 5. Hoisting
“Hoisting” is a useful descriptive mental model for declaration processing during environment setup; engines do not literally move source lines upward.

```js
console.log(status); // undefined
var status = "ready";
```

A simplified mental model is:

```js
var status;          // binding initialized to undefined
console.log(status);
status = "ready";
```

Lexical declarations using let/const are also established before execution reaches their declaration, but remain uninitialized during the TDZ.

```js
// console.log(total); // ReferenceError
let total = 5;
```

Function declarations have their own hoisting behavior; do not assume that function expressions assigned to variables can be called before initialization.

## 6. Temporal Dead Zone (TDZ)
The TDZ is the interval from entering a lexical binding's scope until that binding is initialized. Accessing it during this interval throws ReferenceError.

```js
{
  // TDZ for account begins
  // console.log(account); // ReferenceError
  let account = "active";
  console.log(account); // active
}
```

A shadowing binding can create a TDZ even when an outer binding with the same name exists:

```js
const value = "outer";
{
  // console.log(value); // ReferenceError: inner value is in TDZ
  let value = "inner";
}
```

## 7. var and loop callbacks
```js
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}
// commonly prints 3, 3, 3
```

All callbacks close over the same function-scoped var binding. With let, the loop creates a per-iteration binding:

```js
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}
// prints 0, 1, 2
```

## 8. Practical guidance
- Choose const unless reassignment is genuinely needed.
- Use let for reassigned values and loop counters.
- Avoid var in modern code.
- Declare bindings near their first use and initialize before reading.
- Keep scopes small and names descriptive.
- Remember const is not deep immutability.
- Avoid relying on obscure hoisting behavior.

## 9. Interview recap
1. **Is let hoisted?** Its lexical binding is created during scope setup, but it cannot be accessed before initialization because of the TDZ.
2. **Does const make an object immutable?** No; it prevents reassignment of the binding, not mutation of object properties.
3. **Why does var escape an if block?** It is not block-scoped; it is function-scoped (or global-script scoped).
4. **What is shadowing?** A nested binding with the same identifier temporarily takes precedence over an outer binding.
5. **Why can let fix loop callback output?** It supplies a distinct per-iteration binding captured by each callback.
6. **Does hoisting literally move declarations?** No; it describes observable behavior resulting from declaration instantiation and execution.

## 10. Practice
1. Predict the output and explain each line:

```js
console.log(a);
var a = 1;
{
  // console.log(b);
  let b = 2;
  b = 3;
  const user = { name: "Kabeer" };
  user.name = "Ali";
  console.log(b);
  console.log(user.name);
}
console.log(a);
```

2. Explain why uncommenting the TDZ access causes the block to throw.
3. Write a loop that schedules output of 0, 1 and 2 using let.
4. Create a small example showing legal nested shadowing and explain which binding each console.log resolves to.
