# JavaScript Lesson 16 — Interview QA

1. **Is JavaScript prototype-based or class-based?** JavaScript uses prototype-based inheritance. Class syntax is a higher-level syntax over that mechanism.
2. **What is a prototype?** An object used as the next link for property lookup when a property is not found on the current object.
3. **What is the prototype chain?** The sequence of prototype links followed during property lookup, ending at null.
4. **How do you inspect an object's prototype?** `Object.getPrototypeOf(obj)`.
5. **How do you create an object with a specific prototype?** `Object.create(proto)`.
6. **What is an own property?** A property directly defined on the object itself.
7. **Difference between `in` and `Object.hasOwn`?** `in` checks own and inherited properties; `Object.hasOwn` checks only own properties.
8. **What is property shadowing?** A child object's own property takes precedence over an inherited property with the same key.
9. **What is a constructor function?** A function conventionally used with `new` to initialize newly created instances.
10. **What does `new` do?** Creates an object, links its prototype, calls the constructor with that object as this, and returns the instance unless an object is explicitly returned.
11. **What is `Constructor.prototype`?** The object that instances created with `new Constructor()` use as their prototype.
12. **Where are class instance methods stored?** On the class's prototype, so instances share the method.
13. **What does `extends` do?** Establishes inheritance between a subclass and superclass.
14. **Why call `super()`?** It invokes the parent constructor and initializes this in a derived constructor.
15. **What is a static method?** A method on the class itself, called as `ClassName.method()`, not normally through an instance.
16. **What is method overriding?** A subclass provides its own implementation of an inherited method name.
17. **What is composition?** Building behavior by combining objects/capabilities rather than relying on an inheritance hierarchy.
18. **Are JavaScript classes separate from prototypes?** No. Class syntax uses prototype-based inheritance under the hood.
