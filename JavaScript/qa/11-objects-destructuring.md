# JavaScript Lesson 11 — Objects and Destructuring: Interview QA

## 1. What is an object?
An object is a collection of properties represented as key-value pairs. Values may be primitives, arrays, functions or other objects.

## 2. What is the difference between dot and bracket notation?
Dot notation uses a literal identifier, such as `user.name`. Bracket notation evaluates an expression, such as `user[field]`, and supports dynamic keys.

## 3. Can properties of a const object change?
Yes. `const` prevents reassignment of the variable binding, not mutation of the referenced object. Use immutable updates when working with React state.

## 4. What is object destructuring?
It extracts properties into variables: `const { name, email } = user`. Renaming uses `{ name: displayName }`; defaults use `{ role = "user" }`.

## 5. What is nested destructuring?
It extracts a property from a nested object, for example `const { address: { city } } = user`. The nested path must exist unless guarded with a default or optional access strategy.

## 6. What is the spread operator used for with objects?
`{ ...source }` copies enumerable own properties into a new object. Later properties override earlier properties with the same key.

## 7. Is object spread a deep copy?
No. It is shallow. Nested objects and arrays remain shared references unless separately copied.

## 8. How do you update a nested object immutably?
Copy every level along the path: `{ ...user, address: { ...user.address, city: "Mumbai" } }`.

## 9. What is optional chaining?
`user.address?.city` returns undefined if address is null or undefined instead of throwing an error.

## 10. Compare Object.keys, Object.values and Object.entries.
They return arrays of own enumerable string keys, values, and [key, value] pairs respectively.

## 11. Compare in and Object.hasOwn.
`key in obj` checks own and inherited properties. `Object.hasOwn(obj, key)` checks only an own property.

## 12. What do Object.freeze and Object.seal do?
Freeze prevents adding, deleting and changing own properties. Seal prevents adding and deleting, while existing writable properties can still change. Both are shallow.

## 13. Why destructure req.body in Express?
It makes selected request fields convenient to access. It does not validate them; validate input and allow-list accepted fields before using them.

## 14. How should React object state be updated?
Create a new object, commonly with spread, rather than mutating the existing state object. For nested data, copy each changed level.

## 15. What is a computed property name?
A property key written as an expression in brackets, e.g. `const key = "email"; const obj = { [key]: "a@example.com" }`.

## Quick code review
```js
const user = { name: "Aman", address: { city: "Delhi" } };
const copy = { ...user };
copy.address.city = "Pune";
console.log(user.address.city); // "Pune"
```
Why? The top-level object was copied, but both objects still reference the same nested address object.
