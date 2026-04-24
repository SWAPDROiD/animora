import type * as React from "react";
import { useContext, useMemo, useRef } from "react";
import {
  animate,
  autoAnimate as enableAutoAnimate,
  createScrollReveal,
  presets,
  viewTransitionStyles
} from "@animora/core";
import type { AnimationController, AnimationOptions, AnimationTarget, Variants } from "@animora/core";
import { PresenceContext } from "../context/presence-context";
import { animateSharedLayout } from "../layout/shared-layout";
import { useIsomorphicLayoutEffect } from "./use-isomorphic-layout-effect";

export interface MotionProps extends Omit<React.HTMLAttributes<HTMLElement>, "onDrag" | "onAnimationStart"> {
  from?: AnimationTarget;
  animate?: AnimationTarget | string;
  exit?: AnimationTarget;
  initial?: string | false;
  variants?: Variants;
  whileHover?: AnimationTarget | string;
  whileTap?: AnimationTarget | string;
  whileDrag?: AnimationTarget | string;
  whileInView?: AnimationTarget | string;
  drag?: boolean;
  dragElastic?: number;
  dragMomentum?: boolean;
  layout?: boolean;
  layoutId?: string;
  autoAnimate?: boolean;
  scrollReveal?: boolean;
  threshold?: number;
  preset?: keyof typeof presets;
  duration?: number;
  easing?: AnimationOptions["easing"];
}

function injectGlobalStyles(): void {
  if (typeof document === "undefined" || document.getElementById("animora-view-transitions")) {
    return;
  }

  const style = document.createElement("style");
  style.id = "animora-view-transitions";
  style.textContent = viewTransitionStyles;
  document.head.appendChild(style);
}

function resolveVariant(
  value: MotionProps["animate"] | MotionProps["whileHover"] | MotionProps["whileTap"] | MotionProps["whileDrag"],
  variants?: Variants
): AnimationTarget | undefined {
  if (!value) {
    return undefined;
  }

  if (typeof value === "string") {
    const variant = variants?.[value];
    return typeof variant === "function" ? variant() : variant;
  }

  return value;
}

export function useMotion(props: MotionProps) {
  const ref = useRef<HTMLElement | SVGElement | null>(null);
  const controllerRef = useRef<AnimationController | null>(null);
  const presence = useContext(PresenceContext);
  const preset = props.preset ? presets[props.preset] : undefined;

  const resolved = useMemo(
    () => ({
      from:
        props.initial === false
          ? undefined
          : props.from ??
            (typeof props.initial === "string" ? resolveVariant(props.initial, props.variants) : undefined) ??
            preset?.from,
      animate: resolveVariant(props.animate, props.variants) ?? preset?.animate,
      exit: props.exit,
      hover: resolveVariant(props.whileHover, props.variants),
      tap: resolveVariant(props.whileTap, props.variants),
      drag: resolveVariant(props.whileDrag, props.variants),
      inView: resolveVariant(props.whileInView, props.variants),
      duration: props.duration ?? preset?.options?.duration,
      easing: props.easing ?? preset?.options?.easing ?? "easeInOut"
    }),
    [
      preset,
      props.animate,
      props.duration,
      props.easing,
      props.exit,
      props.from,
      props.initial,
      props.preset,
      props.variants,
      props.whileDrag,
      props.whileHover,
      props.whileInView,
      props.whileTap
    ]
  );

  useIsomorphicLayoutEffect(() => {
    injectGlobalStyles();

    const element = ref.current;
    if (!element) {
      return;
    }

    if (resolved.from) {
      controllerRef.current?.stop();
      controllerRef.current = animate(element, resolved.from, {
        duration: 0,
        autoplay: true
      });
    }

    const runMainAnimation = () => {
      const nextTarget = resolved.animate ?? resolved.inView;
      if (!nextTarget) {
        return;
      }

      controllerRef.current?.stop();
      controllerRef.current = animate(element, nextTarget, {
        duration: resolved.duration,
        easing: resolved.easing
      });
    };

    if (!presence.isPresent && resolved.exit) {
      controllerRef.current?.stop();
      controllerRef.current = animate(element, resolved.exit, {
        duration: resolved.duration,
        easing: resolved.easing
      });
      controllerRef.current.finished.then(() => {
        presence.onExitComplete?.();
      });
      return;
    }

    const htmlElement = element instanceof HTMLElement ? element : null;

    const cleanupReveal = (props.scrollReveal || Boolean(resolved.inView)) && htmlElement
      ? createScrollReveal(htmlElement, props.threshold ?? 0.2, runMainAnimation)
      : (runMainAnimation(), () => {});

    const cleanupAutoAnimate =
      (props.autoAnimate || props.layout) && htmlElement
        ? enableAutoAnimate(htmlElement, (styles) => {
            htmlElement.style.transition = "transform 250ms cubic-bezier(0.19, 1, 0.22, 1)";
            Object.assign(htmlElement.style, styles);
            requestAnimationFrame(() => {
              htmlElement.style.transform = "";
            });
          })
        : () => {};

    const cleanupSharedLayout = props.layoutId ? animateSharedLayout(element, props.layoutId) : () => {};

    return () => {
      cleanupReveal();
      cleanupAutoAnimate();
      cleanupSharedLayout();
    };
  }, [
    props.autoAnimate,
    props.layoutId,
    props.layout,
    props.scrollReveal,
    props.threshold,
    presence,
    resolved.animate,
    resolved.duration,
    resolved.easing,
    resolved.exit,
    resolved.from,
    resolved.inView
  ]);

  return {
    ref,
    animateTo(target: AnimationTarget, options?: AnimationOptions) {
      const element = ref.current;
      if (!element) {
        return;
      }

      controllerRef.current?.stop();
      controllerRef.current = animate(element, target, options);
    },
    hoverTarget: resolved.hover,
    tapTarget: resolved.tap,
    dragTarget: resolved.drag
  };
}
