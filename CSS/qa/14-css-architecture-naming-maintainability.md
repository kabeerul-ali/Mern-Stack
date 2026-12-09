# CSS Lesson 14 — Interview QA and Revision

## Interview questions with answers

### 1. What is CSS architecture?
A set of conventions and organization patterns for structuring styles, naming selectors, defining scope and sharing reusable values. It helps teams maintain and scale styles safely.

### 2. What does BEM stand for?
Block, Element, Modifier. Example: `.menu`, `.menu__item`, `.menu--compact`. The block is independent, an element belongs to its block, and a modifier represents a variation.

### 3. Why use CSS custom properties?
They centralize reusable values, can be inherited and changed at runtime, and support themes. Example: `color: var(--brand-color, blue)`.

### 4. What belongs in global CSS versus component CSS?
Global CSS should contain document defaults, resets, typography foundations and shared tokens. Component CSS should contain rules owned by a specific UI component.

### 5. What are CSS Modules?
A build-tool feature that scopes class names to a module, reducing global naming collisions. In Vite, use `Component.module.css` and import the generated class mapping.

### 6. Why should `!important` be avoided?
It disrupts normal cascade control and makes later overrides difficult. Diagnose specificity, layers, source order and component ownership instead.

### 7. What are utility classes?
Small classes that apply a single reusable concern, such as visually hiding content or aligning text. They can be convenient, but overuse can make markup hard to scan.

### 8. How can CSS themes be switched?
Define design tokens as custom properties and override them under a selector such as `[data-theme="dark"]`; change the root data attribute at runtime.

### 9. How do you prevent CSS naming collisions?
Use consistent conventions such as BEM, component-local styles, CSS Modules, or another explicit scoping strategy.

### 10. What makes CSS maintainable?
Clear naming, limited selector specificity, reusable tokens, small ownership boundaries, low duplication, intentional responsive rules, accessibility and regular removal of unused styles.

## Quiz — answer key

1. BEM = Block, Element, Modifier.
2. `.card__title` is an element; `.card--featured` is a modifier.
3. Custom properties are declared with `--name` and consumed with `var()`.
4. CSS Modules scope class names locally through the build pipeline.
5. `!important` should not be a routine specificity fix.
6. Theme tokens can be overridden with a root attribute selector.
7. Global CSS should stay foundational; component styles should stay component-specific.
8. Utility classes are focused, reusable single-purpose classes.

## Practice review
- Did you create shared tokens rather than repeating literal values?
- Are names based on component purpose?
- Can component CSS be found beside its component?
- Did you avoid unnecessary `!important`?
- Does light/dark mode preserve contrast and focus visibility?
