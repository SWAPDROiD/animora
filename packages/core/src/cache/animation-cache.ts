import type { AnimationTarget } from "../types";

export interface CacheEntry {
  key: string;
  keyframes: Keyframe[];
  timestamp: number;
  target: AnimationTarget;
}

export class AnimationCache {
  private entries = new Map<string, CacheEntry>();

  get(key: string): CacheEntry | undefined {
    return this.entries.get(key);
  }

  set(key: string, entry: Omit<CacheEntry, "timestamp">): CacheEntry {
    const value = {
      ...entry,
      timestamp: Date.now()
    };
    this.entries.set(key, value);
    return value;
  }

  clear(): void {
    this.entries.clear();
  }
}

export const animationCache = new AnimationCache();

