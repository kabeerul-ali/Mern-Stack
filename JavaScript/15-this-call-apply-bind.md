# JavaScript Lesson 15 — this, call, apply, bind and Arrow Function this

## this: call-site rules
For ordinary functions, `this` is determined by invocation:
- `obj.method()`: receiver is obj.
- standalone call: undefined in strict mode; global object in classic non-strict scripts.
- `new Fn()`: newly constructed instance (constructor rules).
- `call/apply`: explicit thisArg; primitive boxing/ignored nullish behavior can vary by strictness.
- `bind`: returns a new function with bound this and optional leading arguments.

```js
const person = { name: "Kabeer", show() { console.log(this.name); } };
person.show(); // Kabeer
const detached = person.show;
detached(); // undefined in strict mode (or global-this behavior in non-strict)
```

Detaching a method loses its receiver unless you bind it or call it with a receiver.

## Nested normal functions vs arrows
A nested normal function gets its own this based on how it is called:
```js
const obj = {
  name: "Ali",
  run() {
    function nested() { console.log(this); }
    nested(); // undefined in strict mode
  }
};
obj.run();
```
An arrow function has no own this; it captures lexical this:
```js
const obj = {
  name: "Ali",
  run() {
    const nested = () => console.log(this.name);
    nested(); // Ali
  }
};
obj.run();
```
Avoid arrow functions as object methods when you expect this to refer to that object.

## call
Invokes immediately, with explicit thisArg and individually supplied arguments:
```js
function greet(city, role) { console.log(this.name, city, role); }
greet.call({ name: "Kabeer" }, "Delhi", "Developer");
```

## apply
Invokes immediately; arguments supplied as array/array-like:
```js
greet.apply({ name: "Ali" }, ["Faridabad", "Engineer"]);
```

## bind
Returns a new function; does not invoke immediately:
```js
const bound = greet.bind({ name: "Kabeer" }, "Delhi");
bound("Developer");
```
Bound functions can preset leading arguments (partial application). Binding this again generally cannot replace the already bound this. When a bound function is used with new, constructor semantics take precedence over the bound this.

## Comparison
| API | Invokes now? | this | Argument style |
|---|---|---|---|
| call | Yes | Explicit | Separate |
| apply | Yes | Explicit | Array-like |
| bind | No | Bound for returned function | Separate / preset |

## Common traps
- Arrow functions do not own this; call/apply/bind cannot change their lexical this.
- `const fn = obj.method; fn()` detaches receiver.
- `setTimeout(obj.method, ...)` can lose method receiver; bind or wrapper may be required.
- In ES modules and class bodies, strict semantics apply.
- this is not the same as lexical scope or closure variables.

## Practice
Create an object method, detach it, then restore context using bind. Invoke a function via call/apply and compare output. Make an arrow callback nested inside a method and show lexical this. Add a button handler that safely invokes a bound method.

Suggested:
```text
JavaScript/projects/this-call-apply-bind/
├── index.html
├── css/style.css
└── js/script.js
```
