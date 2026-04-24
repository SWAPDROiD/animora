import type * as React from "react";
import { useRef } from "react";
import type { AnimationTarget } from "@animora/core";
import type { MotionProps } from "../hooks/use-motion";

export function useGestureBindings(
  animateTo: (target: AnimationTarget, options?: { duration?: number; easing?: "linear" | "easeInOut" | "easeOut" | "spring" }) => void,
  props: MotionProps,
  targets: { hoverTarget?: AnimationTarget; tapTarget?: AnimationTarget; dragTarget?: AnimationTarget }
) {
  const dragging = useRef(false);

  return {
    onPointerEnter() {
      if (targets.hoverTarget) {
        animateTo(targets.hoverTarget);
      }
    },
    onPointerDown(event: React.PointerEvent<Element>) {
      if (targets.tapTarget) {
        animateTo(targets.tapTarget);
      }

      if (!props.drag) {
        return;
      }

      dragging.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    },
    onPointerMove(event: React.PointerEvent<Element>) {
      if (!props.drag || !dragging.current || !targets.dragTarget) {
        return;
      }

      animateTo({
        ...targets.dragTarget,
        x: event.movementX * (1 + (props.dragElastic ?? 0)),
        y: event.movementY * (1 + (props.dragElastic ?? 0))
      });
    },
    onPointerUp() {
      dragging.current = false;

      if (props.drag && props.dragMomentum) {
        animateTo({ x: 0, y: 0 }, { duration: 0.4, easing: "spring" });
      }
    }
  };
}
