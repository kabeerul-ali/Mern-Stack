# JavaScript Lesson 12 — Set, Map, WeakSet and WeakMap

## 1. Set
A Set stores unique values. Duplicate primitive values are ignored and insertion order is preserved.

```js
const ids = new Set([10, 20, 10, 30]);
console.log([...ids]); // [10, 20, 30]
ids.add(40);
ids.has(20); // true
ids.delete(10);
ids.size; // 3
// ids.clear();
```

Methods: `add(value)`, `has(value)`, `delete(value)`, `clear()`; property: `size`. Sets are iterable with `for...of`.

### Deduplicate an array
```js
const unique = [...new Set([1, 2, 1, 3, 2])]; // [1, 2, 3]
```
Set compares objects by identity, not structural/content equality. Two separately-created `{id:1}` objects are distinct values.

## 2. Map
Map stores key-value entries and accepts keys of any type (including objects and functions). It preserves insertion order and is directly iterable.

```js
const map = new Map();
map.set("name", "Aman");
map.set(101, "user id");
map.get("name"); // Aman
map.has(101); // true
map.delete(101);
map.size; // 1
// map.clear();
```

Methods: `set(key,value)`, `get(key)`, `has(key)`, `delete(key)`, `clear()`; property: `size`.

Iteration:
```js
for (const [key, value] of map) console.log(key, value);
map.keys();
map.values();
map.entries();
```

### Object vs Map
Objects are natural records with string/symbol property keys. Map is a dedicated key-value collection, supports arbitrary key types, direct iteration and a built-in size. Use an object for a user/product record; Map for dynamic lookups and keyed collections.

## 3. WeakSet
WeakSet stores object references only. It offers `add`, `has`, and `delete`, but is not iterable and has no `size`. Its references are weak: membership alone does not keep an otherwise-unreachable object alive.

```js
const processed = new WeakSet();
const record = { id: 1 };
processed.add(record);
processed.has(record); // true
```
Practical pattern: mark objects that have already been processed, without maintaining a strong collection of them.

## 4. WeakMap
WeakMap stores key-value pairs with object keys only. It offers `set`, `get`, `has`, and `delete`; it is not iterable and has no size property. Keys are weakly held.

```js
const metadata = new WeakMap();
const user = { id: 7 };
metadata.set(user, { verified: true });
metadata.get(user); // { verified: true }
```
Use it to associate auxiliary metadata with object instances without adding public properties to those objects. It is not an encryption or security boundary.

## 5. Weak vs regular collections
- Map and Set are iterable and expose `size`.
- WeakMap and WeakSet are not iterable and do not expose size.
- WeakMap keys and WeakSet members must be objects (functions are objects too).
- Weak references permit garbage collection when there are no remaining strong references; collection timing is not deterministic.

## 6. MERN / Node examples

### Unique product IDs
```js
const cart = [
  { productId: "p1", quantity: 1 },
  { productId: "p2", quantity: 2 },
  { productId: "p1", quantity: 3 }
];
const ids = [...new Set(cart.map(item => item.productId))];
```

### Lookup table
```js
const products = [{ id: 101, name: "Laptop" }, { id: 102, name: "Phone" }];
const byId = new Map(products.map(product => [product.id, product]));
byId.get(102); // { id: 102, name: "Phone" }
```

### Important server limitation
A Set in a Node process is only in-memory. It resets on restart and is not shared across multiple instances. Do not rely on it for durable order deduplication or distributed correctness. Use database constraints, atomic operations, transactions and idempotency keys as appropriate.

## 7. Common mistakes
1. Expecting Set to deduplicate separate objects by matching their properties.
2. Using Map bracket syntax (`map[key]`) instead of `map.set/get`.
3. Trying to iterate WeakMap/WeakSet or read their size.
4. Assuming WeakMap is a secure private storage mechanism.
5. Using process-local Sets as a database uniqueness guarantee.

## Interview quick answers
- Set: unique values collection.
- Map: iterable key-value collection with arbitrary key types.
- WeakSet: non-iterable weak collection of objects.
- WeakMap: weak object-keyed association for auxiliary metadata.
- Object identity: two separately created objects are different keys even if fields match.

## Practice project
Create `projects/set-map-practice/` with `index.html`, `css/style.css`, and `js/script.js`. Build a product explorer with duplicate IDs, unique-ID display, Map-based product lookup, category grouping, unique selected categories, WeakSet processed-object demo and WeakMap metadata demo. Explain why these in-memory collections cannot replace durable database constraints.
