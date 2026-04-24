import * as React from "react";
import { motion } from "@animora/react";
import type { ExampleDefinition } from "../types";

function ScalePreview() {
  return (
    <motion.button
      whileTap={{ scale: 0.92, rotate: -2 }}
      preset="popIn"
      style={{
        border: "none",
        borderRadius: 999,
        padding: "0.95rem 1.4rem",
        background: "#14243a",
        color: "white",
        cursor: "pointer",
        fontWeight: 700
      }}
    >
      Press me
    </motion.button>
  );
}

export const scaleExample: ExampleDefinition = {
  slug: "scale",
  category: "basic",
  title: "Scale On Tap",
  description: "Micro-interactions stay declarative with `whileTap` and presets.",
  code: `import { motion } from "animora/react"

<motion.button whileTap={{ scale: 0.92, rotate: -2 }} preset="popIn">
  Press me
</motion.button>`,
  Component: ScalePreview
};
