# JavaScript Lesson 05 — Interview QA

1. **What is a string?** A primitive value representing text.
2. **How can strings be created?** With single quotes, double quotes, or backticks.
3. **Are strings mutable?** No. String values are immutable; methods return new strings.
4. **What is a template literal?** A backtick-delimited string supporting interpolation, expressions and multiline text.
5. **How do you interpolate a variable?** Use `${variable}` inside a template literal.
6. **What does trim() do?** Removes whitespace from both ends, not from the middle.
7. **What does split() return?** An array of substrings.
8. **What is the difference between split() and join()?** split converts a string to an array; join converts array elements into a string.
9. **slice() vs substring()?** slice supports negative indexes and does not swap reversed bounds; substring treats negatives as zero and swaps reversed bounds.
10. **replace() vs replaceAll()?** replace with a string search value replaces the first occurrence; replaceAll replaces all occurrences.
11. **What does indexOf() return if no match exists?** -1.
12. **What does at(-1) return?** The final element/character.
13. **Why can an emoji have length 2?** JavaScript length counts UTF-16 code units.
14. **How do you safely convert null to a string?** String(null), which returns "null"; null.toString() throws.
15. **Does trim() validate an email?** No. It only removes outer whitespace; validation is a separate step.

## Output revision
```js
"JavaScript".slice(0, 4)       // "Java"
"JavaScript".slice(-6)         // "Script"
"  Kabeer  ".trim().length     // 6
"one one".replace("one", "two") // "two one"
"a,b,c".split(",").length      // 3
"😀".length                    // 2
Array.from("😀").length        // 1
`Total: ${5 + 5}`              // "Total: 10"
```
