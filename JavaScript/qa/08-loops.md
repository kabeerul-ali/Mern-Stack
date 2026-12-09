# JavaScript Lesson 08 — Interview QA: Loops

1. **What is a loop?** A control-flow construct that repeats code based on a condition or iterable.
2. **What are the three parts of a for loop?** Initialization, condition, update.
3. **Difference between while and do...while?** while tests before its body; do...while tests after and executes at least once.
4. **break vs continue?** break exits the nearest loop; continue skips the current iteration.
5. **Does continue in a for loop skip its update expression?** No, the update expression executes before the next condition check.
6. **for...of vs for...in?** for...of iterates iterable values; for...in enumerates string keys.
7. **Why not normally use for...in for arrays?** It yields keys, may enumerate inherited properties, and isn't intended as array-value iteration.
8. **What is an off-by-one error?** A boundary mistake, such as iterating through index length when the last valid index is length - 1.
9. **What is the complexity of two full nested loops over n items?** Usually O(n²).
10. **How can a loop become infinite?** Its termination condition never becomes false, often because its state isn't updated.
11. **When might Object.entries be useful?** Iterating an object's own enumerable string-keyed key/value pairs.
12. **Should React lists generally be built using imperative loops?** Typically use array methods such as map to return declarative JSX; loops remain useful for general processing.
