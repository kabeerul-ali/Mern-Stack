# JavaScript Lesson 04 — Operators, Comparisons, Short-Circuiting and Optional Chaining

## 1. Arithmetic operators
```js
console.log(10 + 3); // 13
console.log(10 - 3); // 7
console.log(10 * 3); // 30
console.log(10 / 3); // 3.333...
console.log(10 % 3); // 1 (remainder)
console.log(2 ** 3); // 8 (power)
```
The `+` operator can also concatenate strings. Other arithmetic operators generally perform numeric conversion.

## 2. Assignment operators
```js
let total = 10;
total += 5; // total = total + 5
total -= 2;
total *= 3;
total /= 2;
total %= 4;
```
Compound assignment updates the variable using the operation on its right-hand side.

## 3. Increment and decrement
```js
let count = 5;
console.log(count++); // 5: return old value, then increment
console.log(count);   // 6
console.log(++count); // 7: increment, then return new value
console.log(count--); // 7
console.log(--count); // 5
```
Avoid clever increment expressions in complex code; explicit updates are easier to read.

## 4. Comparison operators
`>`, `<`, `>=`, `<=`, `===`, `!==` compare values and produce booleans. Prefer strict equality (`===`) because it does not perform equality coercion.
```js
console.log(5 == "5");  // true
console.log(5 === "5"); // false
console.log(10 !== "10"); // true
```

## 5. Logical operators and short-circuiting
Logical operators can return an operand, not necessarily a boolean.
- `&&`: returns the first falsy operand, otherwise the last operand.
- `||`: returns the first truthy operand, otherwise the last operand.
- `!`: converts to boolean and negates it.
```js
console.log("hello" && 42); // 42
console.log(0 && "test");   // 0
console.log("" || "Guest"); // "Guest"
console.log(!"hello");      // false
```
Short-circuiting means the right side is evaluated only when needed.
```js
const user = null;
const name = user && user.name; // null; user.name is not evaluated
```

## 6. OR vs nullish coalescing
`||` falls back for every falsy value: `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, and `NaN`.
`??` falls back only for `null` and `undefined`.
```js
console.log(0 || 100);  // 100
console.log(0 ?? 100);  // 0
console.log("" || "Guest"); // Guest
console.log("" ?? "Guest"); // empty string
```
Use `??` when zero or an empty string may be a valid value.

## 7. Optional chaining
`?.` safely accesses a property or calls a method when the value before it is `null` or `undefined`. It returns `undefined` instead of throwing for that nullish access.
```js
const account = { profile: { name: "Kabeer" } };
console.log(account.profile?.name); // Kabeer
const missing = null;
console.log(missing?.profile?.name); // undefined
```
Optional chaining is not a substitute for validating required data before using it.

## 8. Ternary operator
A concise conditional expression:
```js
const age = 20;
const access = age >= 18 ? "Allowed" : "Denied";
console.log(access); // Allowed
```
Use it for simple choices; use if/else for complex branching.

## 9. Operator precedence
Multiplication has higher precedence than addition:
```js
console.log(2 + 3 * 4);   // 14
console.log((2 + 3) * 4); // 20
```
Use parentheses when they make intent clearer rather than relying on readers to memorize precedence.

## Interview recap
- `||` checks truthiness; `??` checks only nullish values.
- Short-circuiting skips evaluation of the unnecessary right operand.
- `&&` and `||` return operands.
- Prefix increment changes before returning; postfix returns before changing.
- Optional chaining protects a nullish property access.

## Practice
Predict each output, then run the code:
```js
console.log(0 || 100); // 100
console.log(0 ?? 100); // 0
console.log("hello" && 42); // 42
console.log(null && "test"); // null
let x = 5;
console.log(x++); // 5
console.log(++x); // 7
const user = null;
console.log(user?.profile?.name); // undefined
console.log(2 + 3 * 4); // 14
console.log((2 + 3) * 4); // 20
```
Build a price calculator using arithmetic, comparison, ternary, `??`, and `&&`.
