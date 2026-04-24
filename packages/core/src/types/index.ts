export type EasingName = "linear" | "easeInOut" | "easeOut" | "spring";

export type AnimatableValue = number | string | number[] | [number, number];

export type AnimationTarget = Record<string, AnimatableValue>;

export type VariantDefinition = AnimationTarget | ((custom?: unknown) => AnimationTarget);

export type Variants = Record<string, VariantDefinition>;

export interface SpringOptions {
  stiffness?: number;
  damping?: number;
  mass?: number;
  restSpeed?: number;
  restDelta?: number;
}

export interface AnimationOptions extends SpringOptions {
  duration?: number;
  delay?: number;
  easing?: EasingName;
  autoplay?: boolean;
  fill?: FillMode;
  at?: number;
  threshold?: number;
  reducedMotion?: "always" | "never" | "user";
}

export interface TimelineStep {
  target: string | Element | Element[] | NodeListOf<Element>;
  keyframes: AnimationTarget;
  options?: AnimationOptions;
}

export interface AnimationController {
  play(): void;
  pause(): void;
  stop(): void;
  finished: Promise<void>;
}

export interface ResolvedAnimation {
  element: HTMLElement | SVGElement;
  keyframes: Keyframe[];
  options: KeyframeAnimationOptions;
  target: AnimationTarget;
}

export interface PluginContext {
  element: HTMLElement | SVGElement;
  target: AnimationTarget;
  options: Required<AnimationOptions>;
  cacheKey: string;
}

export interface AnimationPlugin {
  name: string;
  onStart?(context: PluginContext): void;
  onFrame?(context: PluginContext, progress: number): void;
  onComplete?(context: PluginContext): void;
}

export interface AutoAnimateOptions extends AnimationOptions {
  easing?: EasingName;
}

