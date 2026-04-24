import * as React from "react";
import { motion } from "@animora/react";
import type { ExampleDefinition } from "../types";

function AutoAnimatePreview() {
  const [items, setItems] = React.useState(["Signal", "Layout", "Presence"]);

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <button
        onClick={() => setItems((current) => (current.length > 2 ? current.slice(0, -1) : [...current, "Timeline"]))}
        style={{
          justifySelf: "start",
          border: "none",
          borderRadius: 999,
          padding: "0.75rem 1rem",
          background: "#122034",
          color: "white"
        }}
      >
        Shuffle list
      </button>

      <motion.ul autoAnimate style={{ display: "grid", gap: 10, padding: 0, margin: 0, listStyle: "none" }}>
        {items.map((item) => (
          <li
            key={item}
            style={{
              padding: "0.85rem 1rem",
              borderRadius: 18,
              background: "rgba(255,255,255,0.9)"
            }}
          >
            {item}
          </li>
        ))}
      </motion.ul>
    </div>
  );
}

export const autoAnimateExample: ExampleDefinition = {
  slug: "auto-animate",
  category: "advanced",
  title: "Auto Animate Lists",
  description: "Simple DOM changes can animate without variants, timelines, or manual measurements.",
  code: `import { motion } from "animora/react"

<motion.ul autoAnimate>
  {items.map((item) => <li key={item}>{item}</li>)}
</motion.ul>`,
  Component: AutoAnimatePreview
};
