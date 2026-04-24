import * as React from "react";
import { motion } from "@animora/react";
import type { ExampleDefinition } from "../types";

function HoverPreview() {
  return (
    <motion.div
      whileHover={{ scale: 1.04, y: -6 }}
      preset="smoothFade"
      style={{
        width: 220,
        padding: "1.25rem",
        borderRadius: 28,
        background: "linear-gradient(180deg, #f8fafc, #d9e7ff)",
        boxShadow: "0 20px 45px rgba(19, 34, 56, 0.12)"
      }}
    >
      <strong>Hover state</strong>
      <p style={{ margin: "0.6rem 0 0", color: "#48617a" }}>Lift, fade, and move without variant ceremony.</p>
    </motion.div>
  );
}

export const hoverExample: ExampleDefinition = {
  slug: "hover",
  category: "gestures",
  title: "Hover Lift",
  description: "Hover interactions can be single-prop and still feel premium.",
  code: `import { motion } from "animora/react"

<motion.div whileHover={{ scale: 1.04, y: -6 }} preset="smoothFade">
  Hover state
</motion.div>`,
  Component: HoverPreview
};
