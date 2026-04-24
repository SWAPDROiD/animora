import * as React from "react";
import { motion } from "@animora/react";
import type { ExampleDefinition } from "../types";

function DragPreview() {
  return (
    <div
      style={{
        width: 260,
        padding: 16,
        borderRadius: 32,
        background: "rgba(255,255,255,0.72)",
        border: "1px solid rgba(19,34,56,0.08)"
      }}
    >
      <motion.div
        drag
        dragElastic={0.18}
        dragMomentum
        whileDrag={{ scale: 1.06 }}
        style={{
          width: 96,
          height: 96,
          borderRadius: 24,
          background: "linear-gradient(135deg, #2b7fff, #59d6ff)",
          cursor: "grab"
        }}
      />
    </div>
  );
}

export const dragExample: ExampleDefinition = {
  slug: "drag",
  category: "gestures",
  title: "Elastic Drag",
  description: "Dragging uses direct pointer bindings and springs back with momentum.",
  code: `import { motion } from "animora/react"

<motion.div drag dragElastic={0.18} dragMomentum whileDrag={{ scale: 1.06 }} />`,
  Component: DragPreview
};
