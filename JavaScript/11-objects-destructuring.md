# JavaScript Lesson 11 — Objects and Destructuring

## 1. What is an object?
An object stores related data as key-value pairs. Keys are strings or symbols; values can be any JavaScript value, including functions and other objects.

```js
const user = {
  name: "Aman",
  age: 24,
  isActive: true
};
```

Use arrays for ordered collections and objects for describing an entity with named properties.

## 2. Creating and accessing properties
Object literals are the common choice. You can also use `new Object()` or a constructor function.

```js
const product = { title: "Keyboard", price: 1200 };
console.log(product.title);       // dot notation
console.log(product["price"]);    // bracket notation
const key = "title";
console.log(product[key]);        // dynamic key
```

Use bracket notation when the property name is dynamic or contains spaces/special characters.

## 3. Add, update and delete
```js
product.stock = 15;       // add
product.price = 999;      // update
delete product.stock;     // delete
```
A `const` object binding cannot be reassigned, but its properties can be changed. Prefer immutable updates in React state.

## 4. Nested objects and arrays of objects
```js
const customer = {
  name: "Sara",
  address: { city: "Delhi", pin: 110001 },
  orders: [{ id: 1, total: 500 }]
};
console.log(customer.address.city);
```
Use optional chaining (`customer.address?.city`) when an intermediate value may be null or undefined.

## 5. Methods, this and computed properties
A method is a function stored on an object.
```js
const account = {
  owner: "Sara",
  greet() { return `Hello, ${this.owner}`; }
};
const field = "email";
const profile = { name: "Sara", [field]: "sara@example.com" };
```
For a normal method call, `this` usually refers to the object before the dot. Arrow functions do not create their own `this`; a later lesson explores this in depth.

## 6. Destructuring
Destructuring extracts values into variables.
```js
const user = { name: "Aman", age: 24, role: "admin" };
const { name, age } = user;
const { name: displayName, city = "Unknown" } = { name: "Aman" };
const { address: { city: userCity } } = {
  address: { city: "Delhi" }
};
const [first, second] = ["red", "blue"];
```
The variable names normally match property names. Use a colon to rename and `=` to supply a default when the property is undefined.

Function parameters can be destructured too:
```js
function showUser({ name, role = "member" }) {
  return `${name} (${role})`;
}
```
This pattern is common with Express request objects and React props.

## 7. Spread and shallow copying
```js
const original = { name: "Aman", role: "user" };
const copy = { ...original, role: "admin" };
```
Spread copies enumerable own properties into a new object. It is a **shallow copy**: nested objects are still shared references.
```js
const updated = {
  ...customer,
  address: { ...customer.address, city: "Mumbai" }
};
```
Copy each changed nesting level when updating nested state immutably.

## 8. Useful object utilities
- `Object.keys(obj)`: array of own enumerable string keys.
- `Object.values(obj)`: array of corresponding values.
- `Object.entries(obj)`: array of [key, value] pairs.
- `Object.hasOwn(obj, key)`: checks an own property.
- `key in obj`: checks own or inherited properties.
- `Object.assign(target, source)`: copies properties into target; shallow.
- `Object.freeze(obj)`: prevents adding/removing/changing own properties (shallow).
- `Object.seal(obj)`: prevents adding/removing properties, but existing writable values can change.

```js
for (const [key, value] of Object.entries(user)) {
  console.log(key, value);
}
```

## 9. Objects in MERN applications
- Express: `const { email, password } = req.body` extracts request fields. Always validate and allow-list fields; never trust client input.
- MongoDB documents are represented in Node.js as object-like values.
- React: use spread to create updated state objects rather than mutating existing state.
- API responses: shape objects deliberately and avoid returning secrets such as password hashes.

## 10. Common mistakes
1. Using dot notation with a dynamic variable instead of brackets.
2. Assuming `const` makes an object immutable.
3. Assuming spread performs a deep clone.
4. Destructuring a possibly undefined object without a fallback.
5. Confusing `in` (includes prototype chain) with `Object.hasOwn`.
6. Mutating React state directly.

## Interview revision
1. Objects store named properties; arrays store ordered indexed elements.
2. Dot notation is concise; bracket notation supports dynamic keys.
3. Destructuring extracts object properties or array elements.
4. Spread creates a shallow copy.
5. Optional chaining safely short-circuits on nullish values.
6. `Object.keys/values/entries` support inspection and iteration.
7. `Object.freeze` is shallow, not a deep-freeze operation.
8. Validate request bodies and explicitly select accepted fields.

## Practice
Build `projects/object-practice/` with `index.html`, `css/style.css`, and `js/script.js`.
Create five user records with id, name, email, role and nested address. Render them with `map`, add a search filter, use destructuring and optional chaining, display property names with `Object.keys`, and implement an immutable user update with spread. Add a role filter. Test missing address data and explain why the spread copy is shallow.
