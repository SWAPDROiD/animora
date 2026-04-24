# Animora

**Motion, simplified.**

Animora is a modern React animation library built for developers who want expressive motion without heavy config, verbose orchestration, or frame-by-frame React re-renders.

It gives you declarative `motion.*` components, imperative `animate()` and `timeline()` APIs, built-in scroll and layout animation tools, and Animora-specific shortcuts like `autoAnimate` and presets.

- Simple API that stays readable as animations grow
- WAAPI-first, React-friendly runtime
- Built-in scroll reveal, layout animation, drag, and presence
- Copy-paste examples that map directly to real UI work

```bash
pnpm add animora
```

## ✨ Why Animora?

A lot of animation libraries get powerful by becoming complicated.

That usually means:

- too many props for simple fades and lifts
- too much orchestration for common UI transitions
- larger mental overhead than the animation itself deserves
- React components doing more animation bookkeeping than UI work

Animora takes a different approach:

- start with `from` and `animate`
- reach for `whileHover`, `whileTap`, `whileInView`, `layout`, and `exit` when needed
- use `animate()` or `timeline()` only when imperative control is actually the better tool
- keep the public API smaller, clearer, and easier to teach

If Framer Motion feels powerful but heavier than you want for everyday product UI, Animora aims to feel like the version you reach for first.

## ⚡ Quick Example

```tsx
import { motion } from "animora/react";

export function FadeInCard() {
  return <motion.div from={{ opacity: 0 }} animate={{ opacity: 1 }} />;
}
```

Expected result:

- the element renders hidden
- Animora animates it to full opacity on mount
- no variants, keyframes, or extra setup required

## Installation

```bash
pnpm add animora
```

```tsx
import { motion, AnimatePresence, useScroll } from "animora/react";
import { animate, timeline } from "animora/core";
```

## Core Ideas

### Declarative when possible

```tsx
<motion.div from={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} />
```

### Imperative when it helps

```tsx
animate("#badge", { scale: [0.8, 1], rotate: [0, 12, 0] }, { duration: 0.45 });
```

### Sensible shortcuts for product UI

```tsx
<motion.div autoAnimate preset="smoothFade" />
```

## Features

- `motion.div`, `motion.button`, `motion.svg`, and the rest of the intrinsic element set
- `from`, `animate`, `initial`, `exit`, and variants
- `whileHover`, `whileTap`, `whileDrag`, `whileInView`
- drag gestures with elastic and momentum options
- layout animation with `layout` and shared transitions with `layoutId`
- `AnimatePresence` for exit transitions
- `useScroll` for scroll-linked UI
- `animate()` and `timeline()` for imperative control
- `autoAnimate` for low-friction DOM/layout transitions
- presets like `smoothFade`, `heroEntrance`, `naturalSpring`, `popIn`

## Examples

### Fade in

```tsx
import { motion } from "animora/react";

<motion.div
  from={{ opacity: 0, y: 16 }}
  animate={{ opacity: 1, y: 0 }}
  duration={0.4}
/>;
```

Expected result:

- fades from transparent to visible
- lifts into place as it enters

### Hover interaction

```tsx
import { motion } from "animora/react";

<motion.button
  whileHover={{ scale: 1.04, y: -4 }}
  whileTap={{ scale: 0.96 }}
>
  Hover me
</motion.button>;
```

Expected result:

- lifts slightly on hover
- compresses on press

### Variants

```tsx
import { motion } from "animora/react";

const card = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1 },
  hover: { scale: 1.02 }
};

<motion.div
  variants={card}
  initial="hidden"
  animate="visible"
  whileHover="hover"
/>;
```

Expected result:

- clean state-based animation mapping
- readable transitions without nested config objects

### AnimatePresence

```tsx
import { AnimatePresence, motion } from "animora/react";

<AnimatePresence>
  {open && (
    <motion.div
      key="modal"
      preset="smoothFade"
      exit={{ opacity: 0, y: 16 }}
    />
  )}
</AnimatePresence>;
```

Expected result:

- the element animates in when mounted
- it stays mounted long enough to animate out on removal

### Drag

```tsx
import { motion } from "animora/react";

<motion.div
  drag
  dragElastic={0.18}
  dragMomentum
  whileDrag={{ scale: 1.06 }}
/>;
```

Expected result:

- follows pointer movement
- stretches slightly with drag elasticity
- springs back with momentum

### Scroll reveal

```tsx
import { motion } from "animora/react";

<motion.section
  from={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  threshold={0.25}
/>;
```

Expected result:

- remains in its initial state until it enters view
- animates once the section crosses the threshold

### Scroll-linked UI

```tsx
import { motion, useScroll } from "animora/react";

function ProgressBar() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      animate={{ scaleX: Math.max(scrollYProgress, 0.04) }}
      style={{ transformOrigin: "left center" }}
    />
  );
}
```

Expected result:

- progress value tracks page scroll
- the bar scales as the user moves down the page

### Layout animation

```tsx
import { motion } from "animora/react";

<motion.div autoAnimate layout style={{ height: open ? 240 : 120 }}>
  {open && <Content />}
</motion.div>;
```

Expected result:

- height and child changes animate smoothly
- common layout transitions work without manual measurement

### Timeline

```tsx
import { timeline } from "animora/core";

timeline()
  .add("#hero", { opacity: [0, 1], y: [24, 0] }, { duration: 0.4 })
  .add("#subtitle", { opacity: [0, 1] }, { duration: 0.3, delay: 0.1 })
  .add("#cta", { scale: [0.9, 1] }, { duration: 0.25 })
  .play();
```

Expected result:

- hero content enters in sequence
- each step starts after the previous timing window

## Animora Extras

### `autoAnimate`

For simple list, layout, and DOM transitions:

```tsx
<motion.ul autoAnimate>
  {items.map((item) => (
    <li key={item.id}>{item.label}</li>
  ))}
</motion.ul>
```

### Presets

For faster polish with fewer knobs:

```tsx
<motion.div preset="heroEntrance" />
<motion.div preset="smoothFade" />
<motion.button preset="popIn" />
```

Included presets:

- `smoothFade`
- `heroEntrance`
- `naturalSpring`
- `popIn`

## API Overview

### React

```tsx
import { motion, AnimatePresence, useScroll } from "animora/react";
```

### Core

```ts
import { animate, timeline } from "animora/core";
```

### Plugins

```ts
import { createPlugin } from "animora/plugins";

createPlugin("example", {
  onStart(ctx) {},
  onFrame(ctx, progress) {},
  onComplete(ctx) {}
});
```

## Comparison Mindset

### Framer Motion

- broad, mature, feature-rich
- powerful for complex animation systems
- can feel heavier for simple product UI

### Animora

- optimized for the common path first
- fewer concepts to remember
- built-in shortcuts for scroll, presets, and auto-layout animation
- easier to scan in code review

Animora is not trying to be a clone with renamed props. It is trying to make the 80% case faster to build and easier to maintain.

## Monorepo Structure

```text
animora/
├── apps/
│   ├── docs/
│   └── playground/
├── examples/
│   ├── basic/
│   ├── gestures/
│   ├── scroll/
│   ├── layout/
│   └── advanced/
├── packages/
│   ├── animora/
│   ├── core/
│   ├── react/
│   ├── plugins/
│   ├── utils/
│   └── devtools/
└── package.json
```

## Local Development

```bash
pnpm install
pnpm dev
pnpm dev:docs
pnpm dev:playground
pnpm check
```

## Status

Animora already includes:

- a working React binding
- routeable example demos
- a docs app and standalone playground
- a core animation engine with timelines, scroll helpers, and presets

If you want to explore the project locally, the docs app is the best starting point because it doubles as the live example browser.

