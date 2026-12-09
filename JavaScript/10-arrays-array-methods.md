# JavaScript Lesson 10 — Arrays and Array Methods

## 1. What is an array?
An array is an ordered collection of values stored in one variable. JavaScript arrays are zero-indexed, dynamic, and mutable. They can contain mixed types, though application code is usually easier to maintain when arrays contain a consistent kind of value.

```js
const fruits = ["Apple", "Mango", "Banana"];
fruits[0]; // "Apple"
fruits.length; // 3
```

The final valid index is `array.length - 1`. An out-of-range read returns `undefined`. Arrays are objects: `typeof [] === "object"`; use `Array.isArray(value)` to test for an array.

## 2. Creating, reading, and updating
```js
const numbers = [10, 20, 30];
const empty = [];
const fromValues = Array.of(5); // [5]
const fixedSlots = Array(3); // sparse array with length 3

numbers[1] = 25;
numbers.length; // 3
Array.isArray(numbers); // true
```
Prefer array literals for ordinary arrays. Increasing `length` or assigning a distant index can create sparse slots (empty positions), which are different from explicit `undefined` values.

## 3. Mutating methods
These methods change the original array:
- `push(value)`: append; returns new length.
- `pop()`: remove last; returns removed value.
- `unshift(value)`: prepend; returns new length.
- `shift()`: remove first; returns removed value.
- `splice(start, deleteCount, ...items)`: remove/insert/replace; returns removed items.
- `sort(compareFn)`: sort in place and return the same array.
- `reverse()`: reverse in place.

```js
const list = ["a", "b"];
list.push("c"); // ["a", "b", "c"]
list.pop(); // returns "c"
list.unshift("z"); // ["z", "a", "b"]
list.shift(); // returns "z"

const colors = ["red", "green", "blue"];
colors.splice(1, 1, "yellow"); // removes "green", inserts "yellow"
```

## 4. Non-mutating extraction and copying
`slice(start, end)` returns a shallow copy of a selected range; end is excluded. It does not change the source array. Negative indexes count from the end.

```js
const values = [10, 20, 30, 40];
values.slice(1, 3); // [20, 30]
values.slice(-2); // [30, 40]
```

Contrast:
- `slice()`: returns a selected shallow copy; source unchanged.
- `splice()`: changes source; returns removed elements.

Spread also makes a shallow array copy:
```js
const copy = [...values];
```
Nested objects are still shared references. Shallow copying is not deep cloning.

Modern non-mutating counterparts include `toSorted()`, `toReversed()`, and `toSpliced()`. When older runtime support matters, copy first (for example, `[...arr].sort(compareFn)`).

## 5. Searching and testing
```js
const names = ["Ali", "Kabeer", "Ali"];
names.includes("Kabeer"); // true
names.indexOf("Ali"); // 0
names.lastIndexOf("Ali"); // 2

const users = [{ id: 1 }, { id: 2 }];
users.find(user => user.id === 2); // { id: 2 }
users.findIndex(user => user.id === 2); // 1
```
- `includes(value)`: boolean membership test.
- `indexOf(value)`: first matching index, or -1.
- `find(callback)`: first matching element, or undefined.
- `findIndex(callback)`: first matching index, or -1.
- `some(callback)`: true if at least one element passes.
- `every(callback)`: true if all elements pass.

For an empty array, `some()` returns false and `every()` returns true (vacuous truth).

## 6. Iteration: forEach vs map
`forEach(callback)` invokes a callback for each present element and returns `undefined`. Use it for side effects, not to build a transformed array.

`map(callback)` returns a new array containing callback results, with the same length as the source's visited elements.

```js
const numbers = [1, 2, 3];
numbers.forEach(n => console.log(n));

const doubled = numbers.map(n => n * 2); // [2, 4, 6]
```

In React, map API data into elements and provide stable keys:
```jsx
{products.map(product => (
  <ProductCard key={product._id} product={product} />
))}
```
Do not use array index as a key when list items can be reordered, inserted, or removed.

## 7. filter
`filter(callback)` returns a new array containing elements for which the callback returns a truthy value. It can return an empty array.

```js
const prices = [100, 500, 1500, 2500];
const premium = prices.filter(price => price >= 1000);
```

## 8. reduce
`reduce(callback, initialValue)` processes elements into one accumulated result. The callback receives accumulator, current value, index, and source array. Provide an initial value in most application code, especially when an array might be empty.

```js
const cart = [
  { name: "Mouse", price: 500, quantity: 2 },
  { name: "Keyboard", price: 1200, quantity: 1 }
];
const total = cart.reduce(
  (sum, item) => sum + item.price * item.quantity,
  0
); // 2200
```
The accumulator can be a number, object, array, Map, or another value. Keep reducers understandable; a simple loop can be clearer for complex logic.

## 9. Sorting
Default `sort()` compares string representations, so it is not a numeric sort:
```js
[1, 20, 3, 100].sort(); // [1, 100, 20, 3]
[1, 20, 3, 100].sort((a, b) => a - b); // [1, 3, 20, 100]
[1, 20, 3, 100].sort((a, b) => b - a); // descending
```
A comparator should return a negative number when a should precede b, a positive number when b should precede a, and zero when their order is equivalent. `sort()` mutates. Use `toSorted()` or `[...arr].sort(...)` when preserving the original matters.

For objects:
```js
const byPrice = [...products].sort((a, b) => a.price - b.price);
```

## 10. Chaining methods
Because methods such as `filter()` and `map()` return arrays, they can be chained:
```js
const namesOfAffordable = products
  .filter(product => product.price < 2000)
  .map(product => product.name);
```
Typical data flow: filter the records, map them into the needed shape, then reduce if an aggregate is needed. Each pass is generally O(n); optimize only when measurement or scale justifies added complexity.

## 11. Immutable array updates (especially React)
Avoid mutating a state array and passing the same reference back:
```js
// Avoid:
items.push(newItem);
setItems(items);

// Add:
setItems(previous => [...previous, newItem]);

// Remove:
setItems(previous => previous.filter(item => item.id !== removeId));

// Update one record:
setItems(previous => previous.map(item =>
  item.id === updateId ? { ...item, title: "Updated" } : item
));
```
These patterns create a new outer array. Remember that copying is shallow; copy nested objects too when updating their properties.

## 12. Common pitfalls
1. Forgetting zero-based indexing.
2. Confusing `slice()` and `splice()`.
3. Expecting `forEach()` to return an array.
4. Using `sort()` without a numeric comparator.
5. Forgetting that `sort()`, `reverse()`, `push()`, and `splice()` mutate.
6. Assuming spread makes a deep copy.
7. Calling `map()` without returning a value from a block-bodied callback.
8. Forgetting stable React list keys.
9. Omitting an initial value from `reduce()` when the array may be empty.
10. Treating an array index as a stable identity.

## 13. Complexity overview
| Operation | Typical time |
|---|---|
| Index access | O(1) |
| push/pop | Amortized O(1) |
| shift/unshift | O(n) |
| includes/find/filter/map/reduce | O(n) |
| Comparison sort | Typically O(n log n) |

Actual performance depends on array size, runtime implementation, and callback work.

## Interview revision
- `map`: transform each element into a new array.
- `forEach`: perform a side effect for each element; returns undefined.
- `filter`: keep matching elements.
- `find`: first matching element.
- `reduce`: accumulate to one result.
- `some`: at least one passes.
- `every`: all pass.
- `slice`: non-mutating shallow extraction.
- `splice`: mutating removal/insertion.
- `sort`: in-place by default; provide a comparator for numbers.

## Practice assignment
Create `JavaScript/projects/array-methods-practice/` with an HTML page, CSS, and JS. Use a product array and:
1. Render all products.
2. Filter products below ₹2,000.
3. Search by product name.
4. Sort by price ascending and descending.
5. Calculate total inventory value with `reduce()`.
6. Check whether any product is out of stock with `some()`.
7. Check whether every product has a valid price with `every()`.
