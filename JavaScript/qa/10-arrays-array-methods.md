# JavaScript Lesson 10 — Arrays: Interview Questions and Answers

## 1. What is an array in JavaScript?
An ordered, zero-indexed collection. Arrays are objects, dynamic, and mutable. Use `Array.isArray(value)` to check whether a value is an array.

## 2. What is the difference between length and the last index?
Length is the number of array slots; the last index of a non-empty dense array is `length - 1`.

## 3. What is the difference between slice and splice?
`slice()` returns a shallow selected copy without changing the source. `splice()` mutates the source by removing, inserting, or replacing items and returns removed items.

## 4. What is the difference between map and forEach?
`map()` returns a new array of callback results. `forEach()` returns undefined and is generally used for side effects.

## 5. What does filter do?
It returns a new array containing elements whose callback result is truthy.

## 6. What does find return?
The first matching element, or undefined if no element matches.

## 7. Difference between find and findIndex?
`find()` returns the element; `findIndex()` returns its index or -1.

## 8. What is reduce used for?
To accumulate array values into one result, such as a total, grouped object, or frequency map. Supplying an initial value avoids empty-array edge cases and clarifies the accumulator type.

## 9. Why does default sort give unexpected numeric order?
Default sort compares string representations. Use `arr.sort((a, b) => a - b)` for ascending numeric order.

## 10. Does sort mutate the array?
Yes. It sorts the array in place. Use `toSorted()` or a copied array when you need to preserve the source.

## 11. What is the difference between some and every?
`some()` checks whether at least one element passes; `every()` checks whether all elements pass.

## 12. What does includes return?
A boolean indicating whether the array contains the specified value (using SameValueZero equality semantics).

## 13. Is spread a deep copy?
No. `[...array]` makes a shallow copy. Nested object references are shared.

## 14. Why should React state arrays be updated immutably?
A new array reference makes state changes predictable and supports React's reference-based update behavior. Use map/filter/spread rather than mutating and reusing the same array.

## 15. What is the time complexity of map and filter?
Typically O(n), because each element is visited once. Callback work adds to the cost.

## Output-based question
```js
const values = [1, 2, 3];
const result = values.map(n => n * 2).filter(n => n > 2);
console.log(result);
console.log(values);
```
Answer:
```text
[4, 6]
[1, 2, 3]
```
Both methods return new arrays; the original remains unchanged.

## Quick quiz answer key
1. map() returns a new array.
2. splice() mutates the original.
3. Numeric ascending comparator: (a, b) => a - b.
4. find() returns undefined when no match exists.
5. Spread array copy is shallow, not deep.
