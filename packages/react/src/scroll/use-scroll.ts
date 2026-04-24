import type * as React from "react";
import { useState } from "react";
import { clamp, isBrowser } from "@animora/utils";
import { useIsomorphicLayoutEffect } from "../hooks/use-isomorphic-layout-effect";

export interface ScrollState {
  scrollY: number;
  scrollYProgress: number;
}

export function useScroll(target?: React.RefObject<HTMLElement | null>): ScrollState {
  const [state, setState] = useState<ScrollState>({ scrollY: 0, scrollYProgress: 0 });

  useIsomorphicLayoutEffect(() => {
    if (!isBrowser) {
      return;
    }

    const update = () => {
      if (target?.current) {
        const rect = target.current.getBoundingClientRect();
        const total = window.innerHeight + rect.height;
        const progress = clamp((window.innerHeight - rect.top) / total);
        setState({
          scrollY: window.scrollY,
          scrollYProgress: progress
        });
        return;
      }

      const total = document.documentElement.scrollHeight - window.innerHeight;
      setState({
        scrollY: window.scrollY,
        scrollYProgress: total > 0 ? clamp(window.scrollY / total) : 0
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [target]);

  return state;
}

