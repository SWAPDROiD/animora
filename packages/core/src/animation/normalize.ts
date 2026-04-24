import type { AnimationTarget } from "../types";

const transformKeys = new Set(["x", "y", "scale", "scaleX", "scaleY", "rotate"]);

export function isTransformKey(key: string): boolean {
  return transformKeys.has(key);
}

export function normalizeValue(key: string, value: string | number): string | number {
  if (typeof value === "string") {
    return value;
  }

  if (key === "x" || key === "y") {
    return `${value}px`;
  }

  if (key === "rotate") {
    return `${value}deg`;
  }

  return value;
}

export function buildKeyframes(target: AnimationTarget): Keyframe[] {
  const styles: Record<string, string | number> = {};
  const transforms: string[] = [];

  Object.entries(target).forEach(([key, value]) => {
    const resolved = Array.isArray(value) ? value[value.length - 1] : value;
    const normalized = normalizeValue(key, resolved as string | number);

    if (isTransformKey(key)) {
      if (key === "x") transforms.push(`translateX(${normalized})`);
      if (key === "y") transforms.push(`translateY(${normalized})`);
      if (key === "scale") transforms.push(`scale(${normalized})`);
      if (key === "scaleX") transforms.push(`scaleX(${normalized})`);
      if (key === "scaleY") transforms.push(`scaleY(${normalized})`);
      if (key === "rotate") transforms.push(`rotate(${normalized})`);
      return;
    }

    styles[key] = normalized;
  });

  if (transforms.length) {
    styles.transform = transforms.join(" ");
  }

  return [styles];
}

export function readCurrentStyles(element: HTMLElement | SVGElement, target: AnimationTarget): AnimationTarget {
  const computed = getComputedStyle(element);
  const current: AnimationTarget = {};

  Object.keys(target).forEach((key) => {
    if (isTransformKey(key)) {
      if (key === "scale" || key === "scaleX" || key === "scaleY") {
        current[key] = 1;
      } else {
        current[key] = 0;
      }
      return;
    }

    const raw = computed.getPropertyValue(key);
    const numeric = Number.parseFloat(raw);
    current[key] = Number.isFinite(numeric) ? numeric : raw.trim();
  });

  return current;
}

