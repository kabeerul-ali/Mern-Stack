# CSS Lesson 11 — Transforms, Transitions and Animations

## Learning objectives
- Apply 2D transforms and understand transform order.
- Smoothly interpolate state changes with transitions.
- Create timeline-based motion with keyframes.
- Respect reduced-motion preferences and avoid unnecessary layout work.

## 1. Transform: change visual geometry
The `transform` property changes an element's rendered position, size, rotation or skew without changing its normal-flow space. Nearby elements generally do not move to fill the transformed visual space.

```css
.card { transform: translateX(12px); }
.card { transform: scale(1.05); }
.card { transform: rotate(-3deg); }
.card { transform: skewX(8deg); }
.card { transform: translateY(-8px) scale(1.02) rotate(1deg); }
```

Common functions:
- `translate(x, y)`: move along axes; percentages are relative to the element's own dimensions.
- `scale(x, y)`: resize visually; values below 1 shrink, above 1 enlarge.
- `rotate(angle)`: rotate clockwise for positive angles in the usual CSS coordinate system.
- `skew(x, y)`: slant.
- `transform-origin`: pivot point, e.g. `transform-origin: top left;`.

**Order matters:** transform functions compose in sequence; changing their order can produce a different result because rotation, translation and scaling are not generally commutative.

Transforms can create stacking contexts and affect containing-block behavior for positioned descendants. Avoid using transforms as a substitute for layout tools such as Flexbox/Grid.

## 2. Transition: animate a change between states
Transitions interpolate a property's value when a state changes—often on hover, focus, class change or interaction.

```css
.button {
  background: #6d4aff;
  transform: translateY(0);
  transition: transform 180ms ease, background-color 180ms ease;
}
.button:hover,
.button:focus-visible {
  background: #5433d6;
  transform: translateY(-3px);
}
```

Shorthand: `transition: property duration timing-function delay;`
- `property`: which properties transition; prefer listing properties instead of `all`.
- `duration`: e.g. `180ms` or `0.2s`.
- `timing-function`: `ease`, `linear`, `ease-in`, `ease-out`, `ease-in-out`, or `cubic-bezier()`.
- `delay`: optional wait before starting.

A transition needs a change between states and compatible/interpolable values. It does not automatically animate an element into existence.

## 3. Keyframe animation
Use `@keyframes` for a defined timeline, repeated motion, or multiple stages.

```css
@keyframes float-in {
  0% { opacity: 0; transform: translateY(16px); }
  100% { opacity: 1; transform: translateY(0); }
}
.panel { animation: float-in 500ms ease-out both; }
```

Animation controls:
- `animation-name`, `animation-duration`, `animation-timing-function`
- `animation-delay`, `animation-iteration-count`
- `animation-direction`, `animation-fill-mode`, `animation-play-state`

`both` applies backwards and forwards fill behavior; `infinite` repeats forever. Use looping motion only when it conveys meaning or is subtle and appropriate.

## 4. Transition vs animation
- **Transition:** typically reacts to a state change; specify start/end states.
- **Animation:** keyframes define one or more timeline stages; can run on page load, repeat, reverse, or pause.

## 5. Performance and accessibility
- Prefer animating `transform` and `opacity` for many UI effects; they often avoid layout recalculation, though performance must be profiled.
- Animating `width`, `height`, `top`, `left`, margins, etc. can trigger layout/paint and may be more expensive.
- Do not blanket-apply `will-change`; use it sparingly after measuring a real issue.
- Provide reduced-motion alternatives:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

For production, scope this thoughtfully; don't remove meaningful feedback or make content inaccessible.

## 6. Premium hover card example

```css
.card {
  transform: translateY(0);
  box-shadow: 0 8px 24px rgb(0 0 0 / 12%);
  transition: transform 220ms ease, box-shadow 220ms ease;
}
.card:hover {
  transform: translateY(-6px);
  box-shadow: 0 18px 42px rgb(0 0 0 / 20%);
}
```

Ensure keyboard users receive comparable feedback using `:focus-visible` where the element is interactive.

## Common mistakes
- Expecting transform to change surrounding document flow.
- Writing `transition: all` without considering unwanted properties.
- Assuming transition works without a state/value change.
- Animating many expensive layout properties simultaneously.
- Using continuous decorative motion without reduced-motion support.
- Using `will-change` everywhere.

## Practice
1. Make a button lift and change color on hover and keyboard focus.
2. Animate a card entrance with keyframes.
3. Build a rotating loader and pause it when appropriate.
4. Change `transform-origin` to create a hinge/swing effect.
5. Add a reduced-motion media query and test the browser preference.

## Interview quick answers
1. **Does transform affect normal flow?** No; it changes visual rendering while the original layout slot remains.
2. **Transition vs animation?** Transition interpolates state changes; animation follows explicit keyframes and can repeat.
3. **Why transform/opacity?** They often avoid layout work and can be composited efficiently; verify with profiling.
4. **What is transform-origin?** The reference/pivot point around which transforms operate.
5. **What is reduced motion?** A user preference exposed by media query so motion can be reduced or disabled.
