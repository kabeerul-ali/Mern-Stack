# JavaScript Lesson 13 — Dates, JSON and Error Handling

## 1. Date fundamentals
JavaScript's `Date` represents a point in time as milliseconds from the Unix epoch (1970-01-01T00:00:00Z).

```js
const now = new Date();
const fromTimestamp = new Date(0);
const date = new Date("2026-12-10T08:30:00Z");
console.log(now.getTime()); // milliseconds
console.log(date.toISOString()); // UTC, stable machine-readable form
console.log(date.toLocaleDateString("en-IN")); // localized display
```

Important:
- `new Date()` means current instant.
- `getTime()` returns epoch milliseconds; compare dates numerically.
- Month in multi-argument constructor is zero-based: 0 January, 11 December.
- Local getters (getHours) and UTC getters (getUTCHours) represent different zones.
- `toISOString()` always serializes in UTC and can throw RangeError for invalid dates.
- Avoid ambiguous date strings; use ISO formats with timezone where possible.
- Calendar arithmetic can be tricky around month lengths and daylight-saving zones.

```js
const start = new Date("2026-12-10T00:00:00Z");
const end = new Date("2026-12-20T00:00:00Z");
const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
```

## 2. JSON serialization
JSON is a text format for exchanging data, not a JavaScript object.

```js
const user = { name: "Kabeer", active: true };
const text = JSON.stringify(user);
const parsed = JSON.parse(text);
```

- stringify converts supported JS data into JSON text.
- parse converts valid JSON text into a JS value.
- JSON does not support functions, undefined, symbols, BigInt, or circular references.
- Object properties containing undefined/functions/symbols are omitted; in arrays they become null.
- BigInt and circular references make stringify throw unless custom handling is provided.
- JSON.parse throws SyntaxError on malformed JSON.
- JSON cloning loses non-JSON types and is not a general deep-cloning strategy.

## 3. Errors and exception handling
Common built-in errors include SyntaxError, TypeError, ReferenceError, RangeError and URIError.

```js
try {
  const data = JSON.parse('{"ok": true}');
  console.log(data.ok);
} catch (error) {
  console.error("Could not parse:", error.message);
} finally {
  console.log("Cleanup runs whether success or failure");
}
```

- `throw` raises an exception; thrown values should generally be Error objects.
- catch handles synchronous exceptions in its try block.
- finally executes during normal completion or exception (unless process termination).
- Don't silently swallow errors; add context or handle meaningfully.
- Custom errors can extend Error.

```js
class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}
```

## 4. Async error handling and fetch
A rejected promise is not caught by a surrounding synchronous try/catch unless awaited inside it.

```js
async function loadUser() {
  try {
    const response = await fetch("/api/user");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("User load failed:", error);
    throw error; // preserve failure for caller
  }
}
```

fetch normally rejects for network failures, not for HTTP 404/500; inspect response.ok/status.

## Practice
Build a Date/JSON utility page:
1. Show current date/time in local display and ISO UTC.
2. Accept a future event date and calculate remaining days; validate invalid/past input.
3. Textarea: parse JSON and show formatted output or friendly error.
4. Serialize an object to JSON.
5. Create and catch a custom ValidationError.
6. Bonus: async function that awaits a rejected promise and handles it.

Suggested layout:
```text
JavaScript/projects/dates-json-errors/
├── index.html
├── css/style.css
└── js/script.js
```
