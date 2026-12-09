# JavaScript Lesson 04 — Interview QA

1. **What are arithmetic operators?** Operators such as +, -, *, /, %, and ** used for numeric calculations.
2. **What is the difference between == and ===?** == allows equality coercion; === compares without coercion.
3. **What does the modulo operator return?** The remainder after division.
4. **Prefix vs postfix increment?** ++x increments before returning; x++ returns the old value and then increments.
5. **What does && return?** The first falsy operand, or the last operand if all are truthy.
6. **What does || return?** The first truthy operand, or the last operand if all are falsy.
7. **Do logical operators always return booleans?** No, && and || return one of their operands.
8. **What is short-circuit evaluation?** Evaluation stops when the left operand determines the result of && or ||.
9. **Difference between || and ???** || falls back for any falsy value; ?? falls back only for null and undefined.
10. **What does optional chaining do?** It returns undefined instead of throwing when the value before ?. is nullish.
11. **What is a ternary operator?** A conditional expression: condition ? valueIfTrue : valueIfFalse.
12. **Why use parentheses in expressions?** They make intended grouping explicit and prevent precedence mistakes.
13. **What is the result of 0 || 10?** 10, because zero is falsy.
14. **What is the result of 0 ?? 10?** 0, because zero is not null or undefined.
15. **What is the result of "hello" && 42?** 42, because the left operand is truthy and && returns the right operand.

## Output revision
```js
0 || 100                 // 100
0 ?? 100                 // 0
"hello" && 42            // 42
null && "test"           // null
let x = 5; x++           // 5; x becomes 6
++x                      // 7
null?.profile?.name      // undefined
2 + 3 * 4                // 14
(2 + 3) * 4              // 20
```
