import { clamp } from "@animora/utils";
import { easings } from "./easings";
import type { EasingName } from "../types";

export function createTween(easing: EasingName = "easeInOut") {
  const fn = easing === "spring" ? easings.easeOut : easings[easing] ?? easings.easeInOut;

  return (elapsed: number, duration: number): number => {
    if (duration === 0) {
      return 1;
    }

    return clamp(fn(elapsed / duration));
  };
}

