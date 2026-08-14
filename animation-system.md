# Animation System

CelestialEve uses motion as part of the storytelling.

Motion should feel:

- slow
- smooth
- natural
- cinematic
- deliberate

Never animate elements simply because they can be animated.

---

## Page Entrance

When a page loads:

1. Establish visual background
2. Reveal primary heading
3. Reveal supporting content
4. Reveal navigation / controls

Use subtle staggered timing.

---

## Scroll Reveal

Elements should enter the viewport naturally.

Preferred effects:

- opacity
- translate
- scale
- clip-path reveals
- image masks

Avoid aggressive bouncing.

---

## Images

Large images may use:

- subtle scale
- parallax
- masked reveal
- horizontal movement

Avoid excessive parallax because it can feel artificial.

---

## Navigation

Navigation should respond subtly to scrolling.

Example:

Top of page:
transparent / integrated

After scrolling:
more readable / slightly solidified

The transition should be smooth.

---

## Page Transitions

Transitions between major pages should feel connected.

Avoid default browser-like jumps.

---

## Hover

Interactive elements should have subtle feedback:

- image movement
- text shift
- underline animation
- scale
- cursor interaction

Avoid excessive scaling.

---

## Performance

Animations must remain smooth on lower-end devices.

Prefer GPU-friendly transforms and opacity.

Avoid continuously animating expensive properties.

Respect prefers-reduced-motion.
