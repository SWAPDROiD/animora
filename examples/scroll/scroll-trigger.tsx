import * as React from "react";
import { motion } from "@animora/react";
import type { ExampleDefinition } from "../types";

function ScrollTriggerPreview() {
  return (
    <div style={{ display: "grid", gap: 14 }}>
      <div style={{ height: 90, borderRadius: 24, background: "rgba(19,34,56,0.06)" }} />
      <motion.section
        from={{ opacity: 0, y: 42 }}
        whileInView={{ opacity: 1, y: 0 }}
        threshold={0.3}
        style={{
          padding: "1rem 1.1rem",
          borderRadius: 24,
          background: "linear-gradient(135deg, #172a46, #23436d)",
          color: "white"
        }}
      >
        Revealed when the section enters view.
      </motion.section>
    </div>
  );
}

export const scrollTriggerExample: ExampleDefinition = {
  slug: "scroll-trigger",
  category: "scroll",
  title: "Scroll Triggered Reveal",
  description: "IntersectionObserver-powered `whileInView` covers the common in-view case without extra hooks.",
  code: `import { motion } from "animora/react"

<motion.section
  from={{ opacity: 0, y: 42 }}
  whileInView={{ opacity: 1, y: 0 }}
  threshold={0.3}
>
  Revealed when the section enters view.
</motion.section>`,
  Component: ScrollTriggerPreview
};
