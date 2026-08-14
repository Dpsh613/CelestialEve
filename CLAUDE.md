# CelestialEve — Development Context

## Project

CelestialEve is a premium resort / leisure destination website.

The goal is to transform the existing basic 2D website into a cinematic, immersive,
high-end resort experience.

The website should feel like entering the property itself rather than browsing
a conventional hotel website.

---

## Core Direction

The experience should be:

- Premium
- Cinematic
- Elegant
- Warm
- Immersive
- Sophisticated
- Calm
- Highly visual
- Motion-driven without becoming distracting

Avoid:

- Generic hotel templates
- Excessive cards
- Excessive rounded containers
- Cheap-looking gradients
- Random animations
- Overuse of glassmorphism
- Excessive text
- Template-like layouts
- Unnecessary UI elements

---

## Important Context

Before making major architectural or visual decisions, read:

- docs/01-product.md
- docs/02-design-system.md
- docs/03-visual-direction.md
- docs/04-site-architecture.md
- docs/05-animation-system.md

For page-specific work, also read:

- docs/06-page-specifications.md

For responsive behaviour:

- docs/09-responsive-behaviour.md

For performance-sensitive changes:

- docs/10-performance.md

---

## Development Rules

1. Do not rewrite working functionality unnecessarily.
2. Inspect the existing code before modifying it.
3. Reuse existing components when appropriate.
4. Create reusable components for repeated patterns.
5. Do not introduce dependencies without a reason.
6. Keep animations performant.
7. Respect mobile layouts.
8. Do not sacrifice usability for visual effects.
9. Do not use placeholder content when real project content already exists.
10. After implementing a feature, verify that existing pages still work.

---

## Design Philosophy

Every visual decision should support the feeling of:

"Where Every Stay Feels Like Home."

The website should communicate the experience of staying at CelestialEve,
not simply list its services.

---

## Implementation Philosophy

Build progressively.

Do not attempt to redesign the entire website in one pass.

Work page-by-page and system-by-system.

Prioritize:

1. Design foundation
2. Global navigation
3. Hero experience
4. Motion system
5. Homepage storytelling
6. Individual pages
7. Responsive behaviour
8. Performance refinement
