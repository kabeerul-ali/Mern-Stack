# JavaScript Lesson 16 — Prototype Chain, Constructor Functions, Classes and Inheritance

## 1. JavaScript uses prototype-based inheritance
Every ordinary object has an internal `[[Prototype]]` link (which may be null). When a property is not found directly on an object, JavaScript looks up that object's prototype, then the prototype's prototype, and so on. This lookup path is the prototype chain.

```js
const parent = { greet() { return "Hello"; } };
const child = Object.create(parent);
child.name = "Kabeer";

console.log(child.name);  // Kabeer (own property)
console.log(child.greet()); // Hello (inherited method)
console.log(Object.getPrototypeOf(child) === parent); // true
```

Prefer `Object.getPrototypeOf()` to inspect a prototype. `__proto__` is a legacy accessor and should generally be avoided in new code.

## 2. Own and inherited properties
```js
const parent = { role: "Developer" };
const child = Object.create(parent);
child.name = "Kabeer";

console.log(Object.hasOwn(child, "name")); // true
console.log(Object.hasOwn(child, "role")); // false
console.log("role" in child); // true: own OR inherited
```
- `Object.hasOwn(obj, key)` checks only own properties.
- `key in obj` checks own and inherited properties.
- If a child defines a property with the same name as an inherited one, it shadows the inherited property.

## 3. Constructor functions
Before class syntax, constructor functions were a common way to create similar objects. Naming convention: capitalize constructor names.

```js
function User(name, role) {
  this.name = name;
  this.role = role;
}
const first = new User("Kabeer", "Developer");
```

### What does new do?
Conceptually, `new User(...)`:
1. Creates a fresh object.
2. Links that object's internal prototype to `User.prototype`.
3. Calls `User` with the new object as `this`.
4. Returns the new object, unless the constructor explicitly returns another object.

If a constructor explicitly returns a primitive, that primitive is ignored and the new instance is returned.

## 4. Constructor prototype vs instance prototype
A normal constructor function has a `prototype` property. Instances created with `new` link their internal prototype to that object.

```js
function User(name) { this.name = name; }
User.prototype.greet = function () {
  return `Hi, ${this.name}`;
};

const a = new User("Kabeer");
const b = new User("Ali");

console.log(Object.getPrototypeOf(a) === User.prototype); // true
console.log(a.greet()); // Hi, Kabeer
console.log(a.greet === b.greet); // true: shared method
```

Important distinction:
- `User.prototype`: object used as the prototype for instances made by `new User()`.
- `Object.getPrototypeOf(a)`: the actual prototype linked to instance `a`.
- The function's own internal prototype is a separate concept.

## 5. ES classes
Class syntax provides a clearer way to define constructors and prototype methods.

```js
class User {
  constructor(name, role) {
    this.name = name;
    this.role = role;
  }

  greet() {
    return `Hi, ${this.name}`;
  }
}

const user = new User("Kabeer", "MERN Developer");
console.log(user.greet());
console.log(Object.getPrototypeOf(user) === User.prototype); // true
```

Key facts:
- `constructor()` initializes each instance.
- Ordinary class methods are placed on `User.prototype`, not copied into every instance.
- Class declarations are not callable without `new`.
- Class bodies execute in strict mode.
- Classes use JavaScript's prototype mechanism; they do not replace it.

## 6. Inheritance: extends and super
```js
class Person {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }
  introduce() {
    return `I'm ${this.name}`;
  }
}

class Developer extends Person {
  constructor(name, email, stack) {
    super(name, email);
    this.stack = stack;
  }
  showStack() {
    return this.stack;
  }
}

const dev = new Developer("Kabeer", "k@example.com", "MERN");
console.log(dev.introduce()); // inherited
console.log(dev.showStack()); // own class method
```

- `extends` establishes the subclass/superclass prototype relationships.
- `super(...args)` calls the parent constructor.
- In a derived constructor, call `super()` before accessing `this`.
- `super.method()` can call a parent implementation.
- A subclass can override a method by defining a method with the same name.

## 7. Static methods
Static methods belong to the class constructor itself, not to its instances.

```js
class User {
  static isValidName(name) {
    return typeof name === "string" && name.trim().length > 0;
  }
}
console.log(User.isValidName("Kabeer")); // true
const user = new User();
// user.isValidName("Kabeer"); // TypeError
```

## 8. Property lookup and shadowing
```js
const base = { status: "active" };
const item = Object.create(base);
console.log(item.status); // active (inherited)
item.status = "paused";
console.log(item.status); // paused (own property shadows inherited)
console.log(Object.hasOwn(item, "status")); // true
```
Deleting the own property reveals the inherited property again: `delete item.status`.

## 9. Inheritance vs composition
Inheritance models an "is-a" relationship (a Developer is a Person). Composition builds an object by combining smaller capabilities (a User has a Logger). Prefer composition when it avoids deep, tightly coupled class hierarchies.

## 10. Common mistakes
- Confusing `Constructor.prototype` with `Object.getPrototypeOf(instance)`.
- Assuming inherited methods are copied into each instance.
- Using `in` when only own properties should count.
- Forgetting `super()` before `this` in a derived constructor.
- Assuming static methods can be called on instances.
- Assuming classes are unrelated to prototypes.
- Using inheritance for every code-reuse problem instead of considering composition.

## Practice project — Employee Directory
Create:
```text
JavaScript/projects/prototypes-classes/
├── index.html
├── css/style.css
└── js/script.js
```
Requirements:
1. Create a `Person` class with name, email and `introduce()`.
2. Create `Developer extends Person` with stack and `showStack()`.
3. Create `Manager extends Person` with teamSize and `showTeam()`.
4. Add a static validation or factory method.
5. Create at least three instances and render them in the page.
6. Log own/inherited property checks using `Object.hasOwn` and `in`.
7. Inspect prototypes using `Object.getPrototypeOf`.
8. Demonstrate that instances share the same prototype method reference.
