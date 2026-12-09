# JavaScript Lesson 03 — Interview QA

1. **What does dynamically typed mean?** Values have runtime types, and a variable can be assigned values of different types.
2. **Name the seven primitive types.** String, Number, BigInt, Boolean, Undefined, Symbol and Null.
3. **Why is typeof null "object"?** It is a historical JavaScript compatibility bug.
4. **How do you check an array?** Array.isArray(value).
5. **How should null be checked?** value === null.
6. **Is JavaScript pass-by-reference?** No; it passes values. For objects, the copied value is a reference to the same object.
7. **What is NaN?** A special numeric value indicating an invalid numeric result; check with Number.isNaN.
8. **Is NaN equal to itself?** No, NaN === NaN is false.
9. **Are empty arrays and objects falsy?** No, both are truthy.
10. **What does const guarantee for an object?** The binding cannot be reassigned; its properties may still mutate.
11. **Difference between Number("25px") and parseInt("25px", 10)?** Number returns NaN; parseInt parses the leading integer 25.
12. **Why prefer ===?** It avoids implicit coercion in equality comparisons.
13. **What does "5" + 2 produce?** "52", because + concatenates when string conversion applies.
14. **What does "5" - 2 produce?** 3, because subtraction converts operands numerically.
15. **Can BigInt and Number be added directly?** No; mixed arithmetic throws TypeError.

## Output revision
```js
typeof null                 // "object"
typeof []                   // "object"
typeof NaN                  // "number"
"10" + 5                    // "105"
"10" - 5                    // 5
Boolean("0")                // true
Boolean("")                  // false
Boolean([])                  // true
const x = { score: 10 }; const y = x; y.score = 50; x.score // 50
Number.isNaN(Number("abc")) // true
```
