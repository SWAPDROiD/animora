import type { AnimationPlugin } from "../types";

class PluginRegistry {
  private plugins = new Map<string, AnimationPlugin>();

  register(plugin: AnimationPlugin): AnimationPlugin {
    this.plugins.set(plugin.name, plugin);
    return plugin;
  }

  list(): AnimationPlugin[] {
    return Array.from(this.plugins.values());
  }
}

export const pluginRegistry = new PluginRegistry();

