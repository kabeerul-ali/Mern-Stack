# JavaScript Lesson 09 — Functions: Interview Questions and Answers

## 1. What is a function?
A reusable unit of code that may receive inputs, perform work, and return a result.

## 2. Parameter vs argument?
A parameter is a named placeholder in the definition; an argument is the actual value supplied during invocation.

## 3. Function declaration vs function expression?
A declaration defines a function directly and is hoisted with its body. An expression creates a function value assigned or otherwise used in an expression; its availability follows the surrounding binding's initialization rules.

## 4. What is an arrow function?
A compact function expression. It captures `this` lexically and has no own `arguments`; it cannot be called with `new`.

## 5. What does a function return if no return statement executes?
`undefined`.

## 6. Does console.log return the displayed value?
No. It logs to the console; its return value is `undefined`.

## 7. What is a callback?
A function passed to another function so that the receiving function can invoke it, often to customize behavior or respond to an event.

## 8. What is a higher-order function?
A function that accepts one or more functions as arguments and/or returns a function.

## 9. What is a default parameter?
A parameter initializer used when the corresponding argument is omitted or is `undefined`.

## 10. What is a rest parameter?
The `...name` parameter syntax that gathers remaining arguments into an array. It must be the final parameter.

## 11. Is rest the same as spread?
No. Rest gathers values into an array/parameter; spread expands an iterable or object into individual values/properties in supported contexts.

## 12. Are arrow functions suitable as object methods?
Usually not when the method needs its receiver as `this`, because arrow functions inherit `this` from their surrounding lexical scope.

## 13. What is a closure?
A function retaining access to lexical variables from the scope where it was created, even after that outer function has returned.

## 14. Can a function declaration be called before it appears in source?
Generally yes within its scope due to declaration hoisting. Do not confuse this with calling a `const`-bound arrow/function expression before initialization.

## 15. What is a pure function?
A function whose result depends only on its inputs and which causes no observable side effects. Pure functions are easier to test and reason about.

## Output check
```js
function test() { console.log("A"); }
const result = test();
console.log(result);
```
Output: A, then undefined. The function has no explicit return.

## Quiz key from the lesson
1. Calling a function expression before its const initialization: ReferenceError (TDZ).
2. Callback: a function passed to another function.
3. Rest parameter: collects remaining arguments into an array.
4. Arrow function's this: lexical; it does not create its own this.

## Extended interview Q&A
- Does null trigger a default? No; only omitted or undefined arguments do.
- Can a default reference an earlier parameter? Yes, defaults evaluate left to right.
- Can rest have a default or appear before another parameter? No.
- Rest versus arguments? Rest is a real array of remaining arguments; arguments is array-like and contains all supplied arguments in ordinary functions.
- What does object spread copy? Own enumerable properties, not the prototype.
- What happens with duplicate spread keys? The last value wins.
- Is spread a deep copy? No; nested references are shared.
- Are all callbacks asynchronous? No; map and filter invoke callbacks synchronously, while timers schedule them later.
- What is callback hell? Deeply nested dependent callbacks that complicate maintenance and error handling.
- What is an error-first callback? A Node convention with error first and successful result next.
- Why pass fn instead of fn()? fn passes a reference; fn() invokes it immediately.
- Output of sum(...[10,20,30]) with sum(...nums) reducing by addition? 60. The call spreads; the parameter collects.
- Output of a default parameter of 10 with null and undefined? null and 10 respectively.
- How do you implement a custom filter? Iterate over elements, call the predicate, and append elements for which it returns a truthy value.
- How do you implement a custom map? Iterate over elements and append each callback return value.
