import * as React from "react";
import { motion, useScroll } from "@animora/react";
import type { ExampleDefinition } from "../types";

function ScrollLinkedPreview() {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll(ref);

  return (
    <div ref={ref} style={{ display: "grid", gap: 16 }}>
      <div
        style={{
          height: 8,
          borderRadius: 999,
          background: "rgba(19,34,56,0.08)",
          overflow: "hidden"
        }}
      >
        <motion.div
          animate={{ scaleX: Math.max(scrollYProgress, 0.08) }}
          style={{
            height: "100%",
            transformOrigin: "left center",
            borderRadius: 999,
            background: "linear-gradient(90deg, #ff8452, #ffd26f)"
          }}
        />
      </div>
      <p style={{ margin: 0, color: "#4b6177" }}>Scroll progress: {(scrollYProgress * 100).toFixed(0)}%</p>
    </div>
  );
}

export const scrollLinkedExample: ExampleDefinition = {
  slug: "scroll-linked",
  category: "scroll",
  title: "Scroll Linked Progress",
  description: "The `useScroll` hook exposes a lightweight progress value for linked effects.",
  code: `import { motion, useScroll } from "animora/react"

const ref = useRef(null)
const { scrollYProgress } = useScroll(ref)

<motion.div animate={{ scaleX: Math.max(scrollYProgress, 0.08) }} />`,
  Component: ScrollLinkedPreview
};
