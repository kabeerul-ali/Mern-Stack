# CSS Lesson 14 — CSS Architecture, Naming and Maintainability

## 1. What is CSS architecture?
CSS architecture is the way styles are organized, named, scoped and reused so a codebase remains understandable as it grows. Good architecture reduces accidental overrides, duplication and regression risk.

## 2. Suggested project structure
```
src/
  styles/
    reset.css
    tokens.css
    global.css
  components/
    Button/
      Button.jsx
      Button.css
    Navbar/
      Navbar.jsx
      Navbar.css
  pages/
    Home/
      Home.jsx
      Home.css
```
Keep global styles for document-wide defaults and component styles close to the component that owns them. Avoid one enormous stylesheet and avoid scattering unrelated rules.

## 3. Naming conventions and BEM
BEM means **Block, Element, Modifier**:
- Block: independent component, e.g. `.card`
- Element: a part of that block, e.g. `.card__title`
- Modifier: a variation/state, e.g. `.card--featured`

```html
<article class="card card--featured">
  <h2 class="card__title">Starter plan</h2>
  <p class="card__description">Useful for learning.</p>
</article>
```
```css
.card { padding: 1.25rem; border-radius: 1rem; }
.card__title { margin: 0; }
.card--featured { border: 2px solid var(--color-accent); }
```
Use names that describe purpose, not visual accidents such as `.red-text` or `.left-box`.

## 4. Design tokens with custom properties
```css
:root {
  --color-text: #172033;
  --color-surface: #fff;
  --color-accent: #6d4aff;
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 1rem;
  --radius-card: 1rem;
}
.card { color: var(--color-text); background: var(--color-surface); padding: var(--space-3); border-radius: var(--radius-card); }
.button { background: var(--color-accent, rebeccapurple); }
```
Tokens make consistent global adjustments easier. A fallback in `var(--token, fallback)` is used if the custom property is invalid/unavailable.

## 5. Reset, global and component styles
```css
*, *::before, *::after { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; font-family: system-ui, sans-serif; }
img, video { max-width: 100%; }
```
A reset/normalization establishes predictable defaults. Global styles should remain small; component styles should own component-specific presentation.

## 6. Utility classes
Utilities express one focused rule (for example `.sr-only`, `.text-center`, `.mt-2`). They can speed composition, but an excessive utility vocabulary may make markup noisy. Choose a consistent strategy instead of mixing arbitrary approaches.

## 7. CSS Modules in React/Vite
A CSS Module locally scopes class names and reduces collisions.
```jsx
import styles from './Button.module.css';

export default function Button() {
  return <button className={styles.button}>Save</button>;
}
```
```css
.button { padding: .75rem 1rem; border-radius: .5rem; }
```
Vite supports CSS Modules when the filename uses `.module.css`. Use global selectors intentionally, not accidentally.

## 8. Cascade and avoiding !important
The cascade considers origin/importance, layers, specificity and source order. Prefer fixing the responsible selector, component boundary or load order. `!important` can make future overrides harder; reserve it for exceptional cases such as carefully controlled utility overrides.

## 9. Theme switching
```css
:root { --page-bg: #f7f8fc; --page-text: #171923; }
[data-theme="dark"] { --page-bg: #10121a; --page-text: #f5f5f7; }
body { background: var(--page-bg); color: var(--page-text); }
```
Changing a data attribute on a root element switches token values. Ensure contrast and focus indicators remain accessible in every theme.

## 10. Maintainability checklist
- Keep selectors predictable and avoid deeply nested selectors.
- Prefer classes for component styling; avoid styling by incidental DOM structure.
- Reuse tokens for repeated colors, spacing and radii.
- Remove dead CSS and duplicate declarations.
- Keep responsive rules near the component or in a documented breakpoint strategy.
- Document unusual hacks and their reason; do not document obvious declarations.
- Check keyboard focus, reduced-motion preferences and contrast.
- Review styles in more than one viewport and browser.

## Practice
Create a reusable card and button using tokens and BEM naming. Split global tokens/reset from component CSS, add a dark theme token override, and demonstrate one CSS Module in a Vite React component. Refactor duplicate declarations without changing appearance.

## Quick recap
Architecture is about boundaries and consistency. BEM is a naming convention, custom properties are reusable runtime values, CSS Modules provide local scoping, and maintainable CSS minimizes unintended cascade interactions.
