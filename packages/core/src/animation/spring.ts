import { clamp } from "@animora/utils";
import type { SpringOptions } from "../types";

const defaults: Required<SpringOptions> = {
  stiffness: 170,
  damping: 26,
  mass: 1,
  restSpeed: 0.01,
  restDelta: 0.01
};

export function createSpring(options: SpringOptions = {}) {
  const config = { ...defaults, ...options };

  return (elapsed: number): number => {
    const time = elapsed / 1000;
    const dampingRatio = config.damping / (2 * Math.sqrt(config.stiffness * config.mass));
    const angular = Math.sqrt(config.stiffness / config.mass);

    if (dampingRatio < 1) {
      const envelope = Math.exp(-dampingRatio * angular * time);
      const frequency = angular * Math.sqrt(1 - dampingRatio * dampingRatio);
      return clamp(1 - envelope * (Math.cos(frequency * time) + ((dampingRatio * angular) / frequency) * Math.sin(frequency * time)));
    }

    return clamp(1 - Math.exp(-angular * time));
  };
}

