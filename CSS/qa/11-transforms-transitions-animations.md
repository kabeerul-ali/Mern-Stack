# CSS Lesson 11 — Interview QA and Quiz

## Interview questions with answers

### 1. What does CSS transform do?
It visually translates, scales, rotates or skews an element without changing its normal-flow layout slot.

### 2. Explain translate, scale and rotate.
Translate moves an element, scale changes its visual dimensions, and rotate turns it around its transform origin.

### 3. What is transform-origin?
It defines the pivot point used by transforms, such as `center`, `top left`, or custom length/percentage values.

### 4. What is a CSS transition?
A transition smoothly interpolates a property between its old and new values after a state change. It needs a trigger and compatible values.

### 5. What is the transition shorthand?
`transition: property duration timing-function delay;` Example: `transition: opacity 200ms ease 50ms;`.

### 6. How are transitions different from keyframe animations?
Transitions generally animate between states; keyframe animations describe multiple timeline points and can start automatically, repeat, reverse and pause.

### 7. Which properties are often preferable to animate?
Transform and opacity are often efficient choices because they can avoid layout recalculation. Always profile actual behavior.

### 8. Why use prefers-reduced-motion?
It honors users who request less motion for comfort, accessibility or vestibular reasons.

## Quiz
1. Does `transform: translateY(-10px)` move other elements to close the gap?
2. Which property sets a transform's pivot point?
3. Can a transition run without a value/state change?
4. Which feature defines explicit 0%, 50%, 100% stages?
5. Name two properties often suitable for performant UI motion.
6. Which media query detects reduced-motion preference?

## Answer key
1. No; the element is visually shifted while its original flow space remains.
2. `transform-origin`.
3. No; a transition interpolates a change between states.
4. `@keyframes`.
5. `transform` and `opacity` (profile in context).
6. `@media (prefers-reduced-motion: reduce)`.

## Review task
Implement a hover/focus button, one entrance animation, a loader, and reduced-motion support. Explain why you chose the properties you animated.
