# Animora Architecture

React layer -> core engine -> plugins -> browser APIs

- React layer generates `motion.*` components and maps declarative props to imperative controllers.
- Core engine resolves targets, caches keyframes, and chooses WAAPI or the RAF scheduler.
- Plugins receive lifecycle callbacks for instrumentation, custom effects, and devtools.
- Browser APIs provide the last-mile primitives: WAAPI, IntersectionObserver, ResizeObserver, MutationObserver, and `prefers-reduced-motion`.

Core runtime modules:

- `scheduler.ts`: central RAF loop for manual fallbacks without React re-renders.
- `interpolate.ts`: normalized interpolation helpers for numeric and unit values.
- `spring.ts`: critically damped spring progress generator with tunable physics.
- `tween.ts`: cubic easing-driven progress for predictable timelines.
- `animation-cache.ts`: memoizes resolved keyframes to avoid rebuilding repeated animations.
- `auto-animate.ts`: FLIP-style DOM mutation animation for layout changes.

