import { isBrowser, resolveElements } from "@animora/utils";
import { animationCache } from "../cache/animation-cache";
import { buildKeyframes } from "./normalize";
import { scheduler } from "./scheduler";
import { createSpring } from "./spring";
import { createTween } from "./tween";
import { pluginRegistry } from "../plugins/registry";
import type { AnimationController, AnimationOptions, AnimationTarget, PluginContext } from "../types";

const defaultOptions: Required<AnimationOptions> = {
  duration: 0.4,
  delay: 0,
  easing: "easeInOut",
  autoplay: true,
  fill: "both",
  at: 0,
  threshold: 0.2,
  reducedMotion: "user",
  stiffness: 170,
  damping: 26,
  mass: 1,
  restSpeed: 0.01,
  restDelta: 0.01
};

function prefersReducedMotion(reducedMotion: Required<AnimationOptions>["reducedMotion"]): boolean {
  if (reducedMotion === "always") {
    return true;
  }

  if (reducedMotion === "never" || !isBrowser || !("matchMedia" in window)) {
    return false;
  }

  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function cacheKey(target: AnimationTarget, options: Required<AnimationOptions>): string {
  return JSON.stringify({ target, options });
}

function resolveFrames(target: AnimationTarget): Keyframe[] {
  const from: Record<string, string | number> = {};
  const to: Record<string, string | number> = {};

  Object.entries(target).forEach(([key, value]) => {
    if (Array.isArray(value)) {
      from[key] = value[0] as string | number;
      to[key] = value[value.length - 1] as string | number;
      return;
    }

    to[key] = value as string | number;
  });

  const start = buildKeyframes(from)[0] ?? {};
  const end = buildKeyframes(to)[0] ?? {};
  return [start, end];
}

function createManualAnimation(
  element: HTMLElement | SVGElement,
  target: AnimationTarget,
  options: Required<AnimationOptions>,
  plugins: ReturnType<typeof pluginRegistry.list>
): AnimationController {
  let resolveFinished = () => {};
  const finished = new Promise<void>((resolve) => {
    resolveFinished = resolve;
  });

  const keyframes = resolveFrames(target);
  const total = options.duration * 1000;
  const springProgress = createSpring(options);
  const tweenProgress = createTween(options.easing);
  const context: PluginContext = {
    element,
    target,
    options,
    cacheKey: cacheKey(target, options)
  };

  let startedAt = 0;
  let stopFrame = () => {};
  const finish = () => {
    plugins.forEach((plugin) => plugin.onComplete?.(context));
    resolveFinished();
  };

  const applyFrame = (progress: number) => {
    plugins.forEach((plugin) => plugin.onFrame?.(context, progress));
    if (progress >= 1) {
      Object.assign((element as HTMLElement).style, keyframes[1]);
      stopFrame();
      finish();
    }
  };

  return {
    play() {
      plugins.forEach((plugin) => plugin.onStart?.(context));
      startedAt = performance.now();
      stopFrame = scheduler.add((time) => {
        const elapsed = time - startedAt;
        const progress = options.easing === "spring" ? springProgress(elapsed) : tweenProgress(elapsed, total);
        applyFrame(progress);
      });
    },
    pause() {
      stopFrame();
    },
    stop() {
      stopFrame();
      finish();
    },
    finished
  };
}

export function animate(
  target: string | Element | Element[] | NodeListOf<Element>,
  keyframes: AnimationTarget,
  options: AnimationOptions = {}
): AnimationController {
  const resolvedOptions = { ...defaultOptions, ...options };
  const elements = resolveElements(target).filter(
    (element): element is HTMLElement | SVGElement => element instanceof HTMLElement || element instanceof SVGElement
  );
  const plugins = pluginRegistry.list();

  if (!elements.length || !isBrowser) {
    return {
      play() {},
      pause() {},
      stop() {},
      finished: Promise.resolve()
    };
  }

  const controllers = elements.map((element) => {
    if (prefersReducedMotion(resolvedOptions.reducedMotion)) {
      Object.assign((element as HTMLElement).style, buildKeyframes(keyframes)[0]);
      return {
        play() {},
        pause() {},
        stop() {},
        finished: Promise.resolve()
      } satisfies AnimationController;
    }

    const key = cacheKey(keyframes, resolvedOptions);
    const cached = animationCache.get(key);
    const frames = cached?.keyframes ?? resolveFrames(keyframes);
    if (!cached) {
      animationCache.set(key, { key, keyframes: frames, target: keyframes });
    }

    if ("animate" in element) {
      const context: PluginContext = {
        element,
        target: keyframes,
        options: resolvedOptions,
        cacheKey: key
      };

      const native = element.animate(frames, {
        duration: resolvedOptions.duration * 1000,
        delay: resolvedOptions.delay * 1000,
        easing: resolvedOptions.easing === "spring" ? "cubic-bezier(0.19, 1, 0.22, 1)" : "ease-in-out",
        fill: resolvedOptions.fill
      });

      native.pause();

      native.onfinish = () => {
        plugins.forEach((plugin) => plugin.onComplete?.(context));
      };

      return {
        play() {
          plugins.forEach((plugin) => plugin.onStart?.(context));
          native.play();
        },
        pause() {
          native.pause();
        },
        stop() {
          native.cancel();
        },
        finished: native.finished.then(() => undefined)
      } satisfies AnimationController;
    }

    return createManualAnimation(element, keyframes, resolvedOptions, plugins);
  });

  const finished = Promise.all(controllers.map((controller) => controller.finished)).then(() => undefined);

  const composed: AnimationController = {
    play() {
      controllers.forEach((controller) => controller.play());
    },
    pause() {
      controllers.forEach((controller) => controller.pause());
    },
    stop() {
      controllers.forEach((controller) => controller.stop());
    },
    finished
  };

  if (resolvedOptions.autoplay) {
    composed.play();
  }

  return composed;
}
