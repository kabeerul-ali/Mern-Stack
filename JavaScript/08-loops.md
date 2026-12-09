# JavaScript Lesson 08 — Loops

## Looping
Loops repeat a block while a condition holds or while an iterable has values. They help process collections, perform searches, calculate totals, and automate repetitive work.

## for
Syntax: `for (initialization; condition; update) { body }`. Initialization executes once; condition is tested before each pass; update executes after the body.

```js
for (let i = 0; i < 5; i++) console.log(i); // 0..4
```
Use `i < array.length`, because arrays are zero-indexed and their last index is length - 1.

## while
Condition is checked before the body. It may execute zero times.
```js
let n = 3;
while (n > 0) {
  console.log(n);
  n--;
}
```
Make sure state changes so the condition eventually becomes false.

## do...while
Body executes first, then condition is checked; therefore it always executes at least once.
```js
let value = 8;
do { console.log(value); } while (value < 2);
```

## break and continue
- `break` exits the nearest loop.
- `continue` skips the rest of the current iteration.
In a `for` loop, continue still proceeds to the update expression. In a `while` loop, ensure manually managed increments are not skipped, or an infinite loop may result.

## for...of: iterable values
```js
for (const product of ["Phone", "Tablet"]) console.log(product);
```
Works with iterables such as arrays, strings, Sets, and Maps. Use it when values matter more than indexes.

## for...in: enumerable keys
```js
const profile = { name: "Kabeer", role: "developer" };
for (const key in profile) console.log(key, profile[key]);
```
It enumerates enumerable string keys and can include inherited enumerable properties. For arrays, prefer `for...of` or array methods; for object own keys use `Object.keys`, `Object.values`, or `Object.entries`.

## Object.entries
```js
for (const [key, value] of Object.entries(profile)) {
  console.log(key, value);
}
```
Destructuring makes key/value iteration convenient.

## Nested loops and complexity
A loop scanning n elements is typically O(n). Two full nested loops over n elements are typically O(n²). Consider whether a Map/Set can avoid repeated searching.

## Examples
Sum:
```js
const values = [10, 20, 30];
let sum = 0;
for (const value of values) sum += value;
```
Find first admin:
```js
let admin = null;
for (const user of users) {
  if (user.role === "admin") { admin = user; break; }
}
```
Skip unavailable inventory:
```js
for (const item of inventory) {
  if (!item.available) continue;
  console.log(item.name);
}
```

## Common pitfalls
- Off-by-one bounds (using <= length).
- Missing update causing infinite loops.
- Skipping update in a while-loop with continue.
- Using for...in expecting values.
- Avoiding needless nested loops on large collections.
- Be mindful of mutation while iterating.

## MERN relevance
Loops can process API data, but React list rendering normally uses `map()` to produce JSX. Server-side loops can transform records; for larger datasets, use database queries/aggregation and pagination rather than loading everything into memory.

## Recap
Choose `for` when index/control is useful, `while` for condition-driven repetition, `do...while` when one execution is required, `for...of` for iterable values, and `for...in` for enumerable keys.
