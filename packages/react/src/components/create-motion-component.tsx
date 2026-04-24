import * as React from "react";
import { useMotion } from "../hooks/use-motion";
import { useGestureBindings } from "../gestures/use-gesture-bindings";
import type { MotionProps } from "../hooks/use-motion";

export function createMotionComponent<T extends keyof React.JSX.IntrinsicElements>(tag: T) {
  type Props = React.ComponentPropsWithoutRef<T> & MotionProps;

  return React.forwardRef<HTMLElement | SVGElement, Props>(function MotionComponent(props, forwardedRef) {
    const { ref, animateTo, hoverTarget, tapTarget, dragTarget } = useMotion(props);
    const bindings = useGestureBindings(animateTo, props, { hoverTarget, tapTarget, dragTarget });

    return React.createElement(tag, {
      ...props,
      ...bindings,
      ref(node: HTMLElement | SVGElement | null) {
        ref.current = node;
        if (typeof forwardedRef === "function") {
          forwardedRef(node);
        } else if (forwardedRef && "current" in forwardedRef) {
          forwardedRef.current = node;
        }
      }
    });
  });
}
