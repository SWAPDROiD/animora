import * as React from "react";
import { motion } from "@animora/react";
import type { ExampleDefinition } from "../types";

function FadePreview() {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0, y: 24 },
        visible: { opacity: 1, y: 0 }
      }}
      style={{
        padding: "1rem 1.25rem",
        borderRadius: 22,
        background: "rgba(255,255,255,0.9)",
        color: "#132238",
        fontWeight: 600
      }}
    >
      Initial variants without setup ceremony.
    </motion.div>
  );
}

export const fadeExample: ExampleDefinition = {
  slug: "fade",
  category: "basic",
  title: "Fade With Initial",
  description: "The `initial` prop resolves a named variant and keeps the entrance state readable.",
  code: `import { motion } from "animora/react"

const copy = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 }
}

<motion.div initial="hidden" animate="visible" variants={copy}>
  Initial variants without setup ceremony.
</motion.div>`,
  Component: FadePreview
};
