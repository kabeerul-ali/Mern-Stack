# JavaScript Lesson 14 — Interview QA

1. **What is an execution context?** The environment/state in which JS evaluates code and maintains relevant bindings.
2. **What are global and function contexts?** Global code's context and a context created for each function invocation.
3. **What does hoisting mean?** Observable declaration/binding setup behavior before statement execution, not literal source movement.
4. **What is TDZ?** The period after lexical binding creation and before initialization; access throws ReferenceError.
5. **What is call stack?** LIFO structure tracking active function calls.
6. **What is lexical scope?** Scope determined by source definition/nesting location.
7. **What is scope chain?** Environments searched to resolve an identifier from inner to outer.
8. **Define closure.** A function that retains access to its lexical environment, even after outer execution returns.
9. **Give a closure use case.** Encapsulating private state, creating factories, event handlers or memoization.
10. **Why does var timer loop print same value?** All callbacks reference the same function-scoped var binding, read after loop ends.
11. **Why let works?** A per-iteration binding is created for loop iterations.
12. **Are closures memory leaks?** Not inherently; excessive long-lived references can retain memory.
13. **Does arrow function have its own this?** No; it captures lexical this.
14. **What can cause stack overflow?** Excessive recursion or nested calls without unwinding.

## Quick reminders
- Stack is LIFO.
- Closure retains environment access, not necessarily a frozen snapshot of values.
- Lexical scope follows definition location, not caller location.
- `this` is a separate rule from lexical variable lookup.
