import { isBrowser } from "@animora/utils";

export function createScrollReveal(
  element: HTMLElement,
  threshold: number,
  onReveal: () => void
): () => void {
  if (!isBrowser || !("IntersectionObserver" in window)) {
    onReveal();
    return () => {};
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          onReveal();
          observer.disconnect();
        }
      });
    },
    { threshold }
  );

  observer.observe(element);

  return () => observer.disconnect();
}

