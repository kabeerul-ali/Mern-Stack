# JavaScript Lesson 09 — Functions

## 1. What is a function?
A function is a reusable block of code designed to perform a task. It can accept input (parameters), execute logic, and optionally return a value. Functions help organize behavior, reduce duplication, and make code testable.

## 2. Function declaration
```js
function greet(name) {
  return `Hello, ${name}!`;
}
console.log(greet("Kabeer"));
```
Declarations are hoisted with their function body in their scope, so they can generally be called before their declaration.

## 3. Function expression
```js
const add = function (a, b) {
  return a + b;
};
```
The function is assigned to a variable. The variable's initialization rules apply; calling it before initialization throws.

## 4. Arrow functions
```js
const multiply = (a, b) => a * b;
const makeUser = name => ({ name });
const logMessage = message => {
  console.log(message);
};
```
Arrow functions have concise syntax and lexical `this`. They do not have their own `this`, `arguments`, or a constructible function behavior; do not use them as object methods when a dynamic receiver is required.

## 5. Parameters, arguments, and return
- **Parameter:** variable in the function definition.
- **Argument:** actual value passed during a call.
- **return:** sends a result to the caller and ends that function invocation.
- `console.log` displays a value; it does not return that value.
- If execution reaches the end without a return, the result is `undefined`.

```js
function calculateTotal(price, quantity) { // parameters
  return price * quantity;
}
calculateTotal(250, 3); // arguments: 250, 3
```

## 6. Default and rest parameters
```js
function welcome(name = "Guest") {
  return `Welcome, ${name}`;
}
function sum(...numbers) {
  return numbers.reduce((total, n) => total + n, 0);
}
```
Rest collects remaining arguments into an array and must be last in the parameter list.

## 7. Callback functions
A callback is a function passed to another function to be invoked later or during its work.
```js
function processUser(name, callback) {
  callback(name);
}
processUser("Ali", name => console.log(name));
```
Callbacks are common in event handlers, array methods, and asynchronous APIs.

## 8. Higher-order functions
A higher-order function accepts a function, returns a function, or both. For example, `Array.prototype.map` accepts a callback; a function factory can return a configured function.

## 9. Scope and closures preview
Functions can access variables in their lexical outer scope. A closure is the function together with the lexical environment it retains access to.
```js
function createCounter() {
  let count = 0;
  return () => ++count;
}
const counter = createCounter();
counter(); // 1
counter(); // 2
```
Closures are useful for encapsulation, callbacks, and state; they are covered deeply in a later lesson.

## 10. Hoisting distinctions
- Function declarations can be called before their declaration in the same scope.
- Function expressions and arrow functions are not independently hoisted as callable values; their binding is subject to `let`/`const` initialization and TDZ.
- Avoid relying on confusing declaration order; prefer clear structure.

## 11. Practical MERN example
```js
const calculateDiscountedPrice = (price, discountPercent = 0) => {
  if (price < 0 || discountPercent < 0 || discountPercent > 100) {
    throw new RangeError("Invalid price or discount");
  }
  return price * (1 - discountPercent / 100);
};
calculateDiscountedPrice(1200, 15); // 1020
```
This pure helper can be reused in UI display logic or backend business rules. Important business calculations should still be validated and authoritative on the server.

## 12. Common mistakes
1. Logging instead of returning a value.
2. Forgetting to invoke a function: `fn` vs `fn()`.
3. Assuming arrow functions have their own `this`.
4. Putting rest parameter before another parameter.
5. Mutating outer state unintentionally.
6. Passing a callback's result when you meant to pass the callback itself.
7. Using a function expression before its variable is initialized.

## 13. Quick revision
- Function declaration: named reusable behavior, declaration hoisting.
- Function expression: function value stored in a variable.
- Arrow: concise syntax, lexical `this`.
- Callback: function passed as an argument.
- Return: produces a result for caller.
- Rest: collects arguments; spread (different syntax context) expands iterable values.
- Pure function: same inputs yield same output and no externally visible side effects.

## Practice
1. Write `isEven(number)` returning a boolean.
2. Write `formatFullName(first, last)` with a default for missing last name.
3. Write `average(...numbers)`; return 0 for an empty input.
4. Pass a callback to a function that transforms a supplied string.
5. Create a counter using a closure and explain why its count persists.

## Extended lesson: Default, rest, spread and callbacks
Default initializers run for omitted or undefined arguments, not null, false or zero. They are evaluated left to right at call time. Example: `function f(a=10,b=a*2){return a+b}` returns 30 with no arguments.

Rest parameters collect remaining arguments into a real array, must be last, and cannot have a default. Unlike the arguments object, rest works in arrow functions. Destructuring rest collects remaining elements or own enumerable properties.

Spread expands iterables in array literals and calls, and copies own enumerable properties in object literals. Examples: `[...a,...b]`, `Math.max(...numbers)`, `({...user, age:26})`. Later object properties win. Spread is shallow: nested references remain shared. Copy nested objects separately or use structuredClone for supported data.

Callbacks may run synchronously (map, filter, reduce) or asynchronously (timers, Node I/O). Pass fn rather than fn() when a function reference is required. Higher-order functions accept or return functions. Deeply nested dependent callbacks can cause callback hell; promises help flatten it. Node error-first callbacks conventionally receive (error, result).

### Practice solutions
```js
function average(...nums){return nums.length ? nums.reduce((a,b)=>a+b,0)/nums.length : 0;}
const mergeUnique=(a,b)=>[...new Set([...a,...b])];
const updateUser=(user,updates)=>({...user,...updates});
function customMap(arr,cb){const result=[]; for(const x of arr) result.push(cb(x)); return result;}
function customFilter(arr,cb){const result=[]; for(const x of arr) if(cb(x)) result.push(x); return result;}
function calculateCart(discount=0,...prices){return prices.reduce((a,b)=>a+b,0)*(1-discount/100);}
console.log(calculateCart(10,...[500,1000,1500])); // 2700
```
React state updates commonly use spread: `setUser(prev=>({...prev,age:26}))`. Avoid direct state mutation. Express route handlers are callbacks. Validate pagination inputs and authorization on the server.
