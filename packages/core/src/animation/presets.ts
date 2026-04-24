import type { AnimationOptions, AnimationTarget } from "../types";

export interface PresetDefinition {
  from?: AnimationTarget;
  animate?: AnimationTarget;
  options?: AnimationOptions;
}

export const presets: Record<string, PresetDefinition> = {
  smoothFade: {
    from: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    options: { duration: 0.35, easing: "easeOut" }
  },
  heroEntrance: {
    from: { opacity: 0, y: 48, scale: 0.98 },
    animate: { opacity: 1, y: 0, scale: 1 },
    options: { duration: 0.6, easing: "spring", stiffness: 140, damping: 18 }
  },
  naturalSpring: {
    options: { duration: 0.55, easing: "spring", stiffness: 180, damping: 20 }
  },
  popIn: {
    from: { opacity: 0, scale: 0.88 },
    animate: { opacity: 1, scale: 1 },
    options: { duration: 0.28, easing: "spring", stiffness: 220, damping: 16 }
  }
};

