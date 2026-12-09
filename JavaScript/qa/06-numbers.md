# JavaScript Lesson 06 — Interview QA

1. **What is JavaScript's Number type?** A double-precision IEEE 754 floating-point numeric type used for integers and decimals.
2. **Why can 0.1 + 0.2 produce 0.30000000000000004?** Binary floating-point cannot exactly represent some decimal fractions.
3. **What is NaN?** A special numeric value indicating an invalid numeric result.
4. **Why is typeof NaN "number"?** NaN is defined as a special value within the Number type.
5. **How should NaN be checked?** Use Number.isNaN(value), which does not coerce its argument.
6. **Number() vs parseInt()?** Number converts the whole input; parseInt parses an integer prefix and stops at a non-digit.
7. **parseInt() vs parseFloat()?** parseInt returns an integer prefix; parseFloat can parse a decimal prefix.
8. **What does Number("") return?** 0; explicitly validate empty form values before conversion.
9. **What is Number.isFinite()?** It returns true only for finite numeric values and does not coerce strings.
10. **isInteger vs isSafeInteger?** Safe integer additionally must lie within the exact safe integer range.
11. **floor vs ceil?** floor toward negative infinity; ceil toward positive infinity.
12. **What does toFixed return?** A formatted string with requested fractional digits.
13. **Is Math.random secure for OTPs?** No; use cryptographic randomness from Node crypto.
14. **Can Number and BigInt be mixed in arithmetic?** Not directly; convert deliberately or use matching types.
15. **How should currency be represented?** Commonly integer minor units (paise/cents) or a decimal library, with authoritative server-side calculations.

## Output review
```js
typeof NaN                    // "number"
Number("250px")               // NaN
parseInt("250px", 10)         // 250
Number("")                    // 0
Math.floor(-4.1)              // -5
Math.ceil(-4.1)                // -4
(99.4567).toFixed(2)          // "99.46" (string)
Number.isNaN("hello")         // false
Number.isNaN(Number("hello")) // true
```
