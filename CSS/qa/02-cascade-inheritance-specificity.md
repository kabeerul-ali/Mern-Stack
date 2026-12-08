# CSS Lesson 02 — Interview QA

1. **What is the cascade?**  
   The algorithm that resolves competing CSS declarations using cascade precedence, including origin/importance, layers, specificity and source order.

2. **What is specificity?**  
   A selector weight compared when declarations compete at the relevant cascade stage. It is represented as a tuple rather than a decimal score.

3. **Does an ID selector always win?**  
   No. Origin, importance and cascade layers can take precedence; specificity only resolves competition at its stage.

4. **What is the usual specificity of an ID selector?**  
   1-0-0 in the common tuple notation.

5. **What is the specificity of a class selector?**  
   0-1-0.

6. **What is the specificity of a type selector?**  
   0-0-1.

7. **Name commonly inherited CSS properties.**  
   color, font-family, font-size and line-height.

8. **Does margin inherit by default?**  
   No, margin is not inherited by default.

9. **What does inherit do?**  
   Forces the property to take the parent's computed value.

10. **What does unset do?**  
    It acts as inherit for inherited properties and initial for non-inherited properties.

11. **Is !important a specificity score?**  
    No. It changes declaration importance in cascade resolution.

12. **How can DevTools help debug cascade conflicts?**  
    Inspect matching and crossed-out declarations, selector specificity, layers and source order to identify the winning rule.
