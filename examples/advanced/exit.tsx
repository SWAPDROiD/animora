import * as React from "react";
import { AnimatePresence, motion } from "@animora/react";
import type { ExampleDefinition } from "../types";

function ExitPreview() {
  const [show, setShow] = React.useState(true);

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <button
        onClick={() => setShow((value) => !value)}
        style={{
          justifySelf: "start",
          border: "1px solid rgba(19,34,56,0.12)",
          borderRadius: 999,
          padding: "0.75rem 1rem",
          background: "white"
        }}
      >
        Toggle presence
      </button>

      <AnimatePresence>
        {show && (
          <motion.div
            key="notice"
            preset="smoothFade"
            exit={{ opacity: 0, y: 18 }}
            style={{
              padding: "1rem 1.1rem",
              borderRadius: 20,
              background: "linear-gradient(135deg, #dff7eb, #b3f0d4)"
            }}
          >
            Exit animations stay mounted until completion.
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export const exitExample: ExampleDefinition = {
  slug: "exit",
  category: "advanced",
  title: "Exit Presence",
  description: "Presence-aware components get graceful exits without manual DOM cleanup.",
  code: `import { AnimatePresence, motion } from "animora/react"

<AnimatePresence>
  {show && <motion.div key="notice" preset="smoothFade" exit={{ opacity: 0, y: 18 }} />}
</AnimatePresence>`,
  Component: ExitPreview
};
