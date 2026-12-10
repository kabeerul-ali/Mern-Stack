# JavaScript Lesson 13 — Interview QA

1. **What does Date store internally?** A timestamp in milliseconds relative to Unix epoch; methods expose local/UTC representations.
2. **Why is the month 0-based in Date constructor?** Legacy API convention: January=0 and December=11. Prefer clear ISO strings for unambiguous instants.
3. **What does toISOString return?** A UTC ISO-8601 string ending in Z; invalid Date causes RangeError.
4. **How compare two dates?** Compare timestamps, e.g. dateA.getTime() < dateB.getTime().
5. **JSON.stringify vs JSON.parse?** stringify serializes supported values to JSON text; parse turns valid JSON text into JS values.
6. **What values does JSON not represent?** Functions, undefined, symbols, BigInt and object identity/cycles; behavior varies (omit/null/error).
7. **What is try/catch/finally?** Exception handling: catch handles thrown errors, finally performs cleanup regardless of normal/exceptional completion.
8. **Why throw Error instead of a string?** Error carries name/message and typically stack trace, enabling better diagnostics.
9. **Does fetch throw on HTTP 404?** No. It resolves with a Response; check response.ok or status. Network-level failures reject.
10. **Does try/catch catch async rejection?** Only if the promise is awaited within try, or explicitly caught with .catch().
11. **What is a custom error?** A domain-specific class extending Error, such as ValidationError.
12. **Why avoid JSON stringify/parse as universal deep clone?** It drops or alters unsupported types and fails on circular structures/BigInt.

## Quick revision
- ISO serialization is UTC; locale formatting is for display.
- Invalid JSON throws SyntaxError.
- finally is cleanup, not a replacement for catch.
- fetch HTTP status failures need explicit checking.
