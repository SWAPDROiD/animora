import type * as React from "react";
import { animate, timeline, createPlugin, presets, viewTransitionStyles } from "@animora/core";
import { createMotionComponent } from "./components/create-motion-component";
import { AnimatePresence } from "./presence/animate-presence";
import { useScroll } from "./scroll/use-scroll";

type MotionFactory = {
  [K in keyof React.JSX.IntrinsicElements]: ReturnType<typeof createMotionComponent<K>>;
};

export const motion = new Proxy({} as MotionFactory, {
  get(_, tag: string) {
    return createMotionComponent(tag as keyof React.JSX.IntrinsicElements);
  }
});

export { AnimatePresence, animate, createPlugin, presets, timeline, viewTransitionStyles };
export type { MotionProps } from "./hooks/use-motion";
export type { AnimationOptions, AnimationTarget, Variants } from "@animora/core";
export { useScroll };
