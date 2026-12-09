# JavaScript Lesson 07 — Interview QA: Conditions

1. **What does an if statement do?**  
   It evaluates a condition and executes its block when the condition is truthy.

2. **What is the difference between else-if and separate if statements?**  
   An else-if chain selects at most one matching branch. Separate if statements are evaluated independently and multiple blocks may run.

3. **Name JavaScript's falsy values.**  
   false, 0, -0, 0n, empty string, null, undefined, and NaN.

4. **Is an empty array falsy?**  
   No. Arrays and objects are truthy, even when empty. Check length when testing array contents.

5. **When is switch useful?**  
   For multiple discrete values of a single expression, such as order status or command type.

6. **Why is break commonly used in switch?**  
   It prevents execution from falling through into subsequent cases.

7. **What does a ternary expression return?**  
   The value of one of its two expressions, selected by the condition.

8. **Difference between || and ?? for fallback?**  
   || uses truthiness, so it replaces 0 and ''. ?? replaces only null or undefined.

9. **What is a guard clause?**  
   An early return that handles invalid or exceptional prerequisites, reducing nested branching.

10. **Can React-side role checks secure an API?**  
    No. The server must verify authentication and authorization on every protected request.
