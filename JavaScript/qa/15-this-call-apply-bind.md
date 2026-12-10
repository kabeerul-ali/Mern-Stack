# JavaScript Lesson 15 — Interview QA

1. **What determines this in a normal function?** Invocation/call-site rules.
2. **What is method invocation?** Calling as obj.method(), making obj the receiver.
3. **What happens when a method is detached?** The receiver is lost; standalone this follows strict/non-strict rules.
4. **Does an arrow function have its own this?** No, it captures surrounding lexical this.
5. **What does call do?** Invokes immediately with explicit thisArg and separate arguments.
6. **What does apply do?** Invokes immediately with explicit thisArg and array-like arguments.
7. **What does bind do?** Returns a new function with bound this and optionally preset leading arguments.
8. **Does bind invoke the function?** No.
9. **Can call/apply/bind change arrow this?** No, arrow's lexical this is not dynamically replaceable.
10. **Why bind a callback?** To preserve intended receiver when passed/detached.
11. **Can bound function be rebound to a different this?** Rebinding generally does not replace its already bound this.
12. **What happens with new on a bound constructor?** Construction uses the new instance; bound this is ignored for construction.
13. **Is this same as scope?** No. Lexical scope resolves variables; this is a function receiver/context rule.
