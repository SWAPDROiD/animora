import { rafThrottle } from "@animora/utils";

export function autoAnimate(
  element: HTMLElement,
  animateLayout: (next: Partial<CSSStyleDeclaration>) => void
): () => void {
  let previous = element.getBoundingClientRect();

  const measureAndAnimate = rafThrottle(() => {
    const next = element.getBoundingClientRect();
    const deltaX = previous.left - next.left;
    const deltaY = previous.top - next.top;
    const scaleX = previous.width ? previous.width / next.width : 1;
    const scaleY = previous.height ? previous.height / next.height : 1;

    if (deltaX || deltaY || scaleX !== 1 || scaleY !== 1) {
      animateLayout({
        transformOrigin: "top left",
        transform: `translate(${deltaX}px, ${deltaY}px) scale(${scaleX}, ${scaleY})`
      });
    }

    previous = next;
  });

  const observer = new MutationObserver(measureAndAnimate);
  observer.observe(element, { attributes: true, childList: true, subtree: true });

  const resizeObserver = new ResizeObserver(measureAndAnimate);
  resizeObserver.observe(element);

  return () => {
    observer.disconnect();
    resizeObserver.disconnect();
  };
}

