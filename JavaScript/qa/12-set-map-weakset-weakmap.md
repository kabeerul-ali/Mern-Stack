# JavaScript Lesson 12 — Set, Map, WeakSet and WeakMap: Interview QA

## 1. What is Set?
Set is a collection of unique values. It ignores duplicate primitive values and preserves insertion order.

## 2. How can you remove duplicates from an array?
```js
const unique = [...new Set(values)];
```

## 3. Does Set deduplicate objects by their properties?
No. Objects are compared by reference identity. Two distinct object literals remain separate entries even if their contents are identical.

## 4. What is Map?
Map is a key-value collection that supports keys of any type, preserves insertion order, is iterable and exposes its size.

## 5. How is Map different from a plain object?
Map allows arbitrary key types and has dedicated collection methods, direct iteration and a size property. Objects are convenient for structured records and use string/symbol property keys.

## 6. Can an object be a Map key?
Yes. Map keys can be objects and functions; object keys are compared by identity.

## 7. What is WeakSet?
WeakSet stores objects only through weak references. It has add/has/delete, but is neither iterable nor sized.

## 8. What is WeakMap?
WeakMap associates values with object keys through weak references. It supports set/get/has/delete and cannot be enumerated.

## 9. Why are WeakMap and WeakSet not iterable?
Their entries can disappear when keys/members become unreachable and are garbage-collected. Enumeration would expose a changing, nondeterministic collection; the API intentionally provides no iterator or size.

## 10. What does weak reference mean?
The reference itself does not keep an object alive for garbage collection. Collection timing is determined by the JavaScript engine and is not predictable.

## 11. Is WeakMap suitable for storing passwords privately?
No. WeakMap is not a security or encryption mechanism. Protect secrets through proper application security, access controls and secure storage.

## 12. Can an in-memory Set prevent duplicate orders in a horizontally scaled backend?
Not reliably. Each process has its own Set, it resets on restart, and concurrent instances don't share it. Use durable database constraints/atomic operations and idempotency handling.

## 13. What does Map.size return?
The number of entries currently in the Map. WeakMap has no size property.

## 14. How do you iterate Map entries?
```js
for (const [key, value] of map) {
  console.log(key, value);
}
```

## 15. What happens if Map.set is called with an existing key?
The value associated with that key is updated; the key is not duplicated.

## Output question
```js
const s = new Set([1, 2, 1, 3, 2]);
console.log(s.size); // 3
```
