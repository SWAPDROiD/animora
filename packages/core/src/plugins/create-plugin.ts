import { pluginRegistry } from "./registry";
import type { AnimationPlugin } from "../types";

export function createPlugin(name: string, hooks: Omit<AnimationPlugin, "name">): AnimationPlugin {
  return pluginRegistry.register({
    name,
    ...hooks
  });
}

