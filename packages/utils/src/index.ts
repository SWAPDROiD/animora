export const isBrowser = typeof window !== "undefined";

export const noop = () => {};

export function clamp(value: number, min = 0, max = 1): number {
  return Math.min(max, Math.max(min, value));
}

export function lerp(from: number, to: number, progress: number): number {
  return from + (to - from) * progress;
}

export function mixArray(from: number[], to: number[], progress: number): number[] {
  return from.map((value, index) => lerp(value, to[index] ?? value, progress));
}

export function resolveElements(target: string | Element | Element[] | NodeListOf<Element>): Element[] {
  if (!isBrowser) {
    return [];
  }

  if (typeof target === "string") {
    return Array.from(document.querySelectorAll(target));
  }

  if (target instanceof Element) {
    return [target];
  }

  if (Array.isArray(target)) {
    return target;
  }

  return Array.from(target);
}

export function rafThrottle<T extends (...args: never[]) => void>(fn: T): T {
  let frame = 0;
  return ((...args: never[]) => {
    if (frame) {
      return;
    }

    frame = requestAnimationFrame(() => {
      frame = 0;
      fn(...args);
    });
  }) as T;
}

export function toArray<T>(value: T | T[] | undefined): T[] {
  if (value === undefined) {
    return [];
  }

  return Array.isArray(value) ? value : [value];
}

