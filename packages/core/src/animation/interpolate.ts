import { clamp, lerp } from "@animora/utils";

export function interpolateNumber(from: number, to: number, progress: number): number {
  return lerp(from, to, clamp(progress));
}

function parseUnit(value: string): { number: number; unit: string } {
  const match = value.trim().match(/^(-?\d+(\.\d+)?)([a-z%]*)$/i);
  if (!match) {
    return { number: 0, unit: "" };
  }

  return {
    number: Number(match[1]),
    unit: match[3] ?? ""
  };
}

export function interpolateValue(from: string | number, to: string | number, progress: number): string | number {
  if (typeof from === "number" && typeof to === "number") {
    return interpolateNumber(from, to, progress);
  }

  const fromUnit = parseUnit(String(from));
  const toUnit = parseUnit(String(to));

  if (fromUnit.unit === toUnit.unit) {
    return `${interpolateNumber(fromUnit.number, toUnit.number, progress)}${toUnit.unit}`;
  }

  return progress < 1 ? from : to;
}

