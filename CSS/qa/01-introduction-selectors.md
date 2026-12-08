# CSS Lesson 01 — Interview QA

## Questions and answers

1. **What is CSS?**  
   Cascading Style Sheets; it describes the presentation of HTML.

2. **What are the three common ways to apply CSS?**  
   Inline, internal stylesheet and external stylesheet. External CSS is usually preferred for maintainability.

3. **How do class and ID selectors differ syntactically?**  
   Class uses `.` (for example, `.card`); ID uses `#` (for example, `#header`). IDs should be unique in a document.

4. **What does the universal selector match?**  
   All elements (`*`), subject to normal selector/cascade behavior.

5. **What is the difference between descendant and child selectors?**  
   `.box p` matches nested paragraphs at any depth; `.box > p` matches direct child paragraphs only.

6. **What is a grouping selector?**  
   A comma-separated selector list that shares declarations, such as `h1, h2, p`.

7. **What does an attribute selector do?**  
   Selects elements based on attributes or attribute values, e.g. `input[type="email"]`.

8. **What is a pseudo-class?**  
   A selector keyword describing an element state or position, such as `:hover`, `:focus` or `:first-child`.

9. **Does the last CSS rule always win?**  
   No. The cascade considers origin, importance, layers, specificity and source order. Source order resolves otherwise equal competing declarations.

10. **Why avoid routine use of `!important`?**  
    It can make overrides and maintenance harder; better to fix the cascade and selector strategy.

## Multiple-choice practice

1. CSS stands for:
   - A. Computer Style Syntax
   - B. Cascading Style Sheets
   - C. Creative Styling System
   - **Answer: B**

2. Class selector symbol:
   - A. #
   - B. .
   - C. @
   - **Answer: B**

3. ID selector symbol:
   - A. .
   - B. #
   - C. *
   - **Answer: B**

4. External stylesheet is attached using:
   - A. `<style>`
   - B. `<script>`
   - C. `<link>`
   - **Answer: C**

5. Direct-child combinator:
   - A. >
   - B. Space
   - C. +
   - **Answer: A**
