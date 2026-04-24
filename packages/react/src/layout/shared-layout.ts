import { animate } from "@animora/core";

const layoutRegistry = new Map<string, DOMRect>();

export function animateSharedLayout(element: HTMLElement | SVGElement, layoutId: string): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  const next = element.getBoundingClientRect();
  const previous = layoutRegistry.get(layoutId);

  if (previous) {
    const deltaX = previous.left - next.left;
    const deltaY = previous.top - next.top;
    const scaleX = previous.width && next.width ? previous.width / next.width : 1;
    const scaleY = previous.height && next.height ? previous.height / next.height : 1;

    if (deltaX || deltaY || scaleX !== 1 || scaleY !== 1) {
      animate(
        element,
        {
          x: [deltaX, 0],
          y: [deltaY, 0],
          scaleX: [scaleX, 1],
          scaleY: [scaleY, 1]
        },
        { duration: 0.45, easing: "spring" }
      );
    }
  }

  return () => {
    layoutRegistry.set(layoutId, element.getBoundingClientRect());
  };
}

