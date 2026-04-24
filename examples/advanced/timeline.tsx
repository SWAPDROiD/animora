import * as React from "react";
import { motion } from "@animora/react";
import { timeline } from "@animora/core";
import type { ExampleDefinition } from "../types";

function TimelinePreview() {
  React.useEffect(() => {
    timeline()
      .add("#timeline-one", { opacity: [0, 1], y: [24, 0] }, { duration: 0.32 })
      .add("#timeline-two", { opacity: [0, 1], y: [24, 0] }, { duration: 0.32, delay: 0.04 })
      .add("#timeline-three", { opacity: [0, 1], y: [24, 0] }, { duration: 0.32, delay: 0.04 })
      .play();
  }, []);

  return (
    <div style={{ display: "grid", gap: 12 }}>
      {["First", "Second", "Third"].map((label, index) => (
        <motion.div
          key={label}
          id={`timeline-${["one", "two", "three"][index]}`}
          style={{
            padding: "0.85rem 1rem",
            borderRadius: 20,
            background: "white",
            border: "1px solid rgba(19,34,56,0.08)"
          }}
        >
          {label} step
        </motion.div>
      ))}
    </div>
  );
}

export const timelineExample: ExampleDefinition = {
  slug: "timeline",
  category: "advanced",
  title: "Timeline Sequencing",
  description: "Chain imperative steps when one-shot storytelling matters more than component state.",
  code: `import { timeline } from "animora/core"

timeline()
  .add("#one", { opacity: [0, 1], y: [24, 0] }, { duration: 0.32 })
  .add("#two", { opacity: [0, 1], y: [24, 0] }, { duration: 0.32, delay: 0.04 })
  .play()`,
  Component: TimelinePreview
};
