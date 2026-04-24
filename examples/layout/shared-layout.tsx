import * as React from "react";
import { motion } from "@animora/react";
import type { ExampleDefinition } from "../types";

function SharedLayoutPreview() {
  const [active, setActive] = React.useState<"left" | "right">("left");

  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {(["left", "right"] as const).map((side) => (
          <button
            key={side}
            onClick={() => setActive(side)}
            style={{
              padding: "0.8rem 1rem",
              borderRadius: 18,
              border: "1px solid rgba(19,34,56,0.12)",
              background: "white",
              color: "#122034"
            }}
          >
            Move to {side}
          </button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        <div style={{ minHeight: 110, borderRadius: 28, background: "rgba(19,34,56,0.05)", padding: 16 }}>
          {active === "left" && (
            <motion.div layoutId="shared-pill" style={{ height: 72, borderRadius: 22, background: "#2b7fff" }} />
          )}
        </div>
        <div style={{ minHeight: 110, borderRadius: 28, background: "rgba(19,34,56,0.05)", padding: 16 }}>
          {active === "right" && (
            <motion.div layoutId="shared-pill" style={{ height: 72, borderRadius: 22, background: "#2b7fff" }} />
          )}
        </div>
      </div>
    </div>
  );
}

export const sharedLayoutExample: ExampleDefinition = {
  slug: "shared-layout",
  category: "layout",
  title: "Shared Layout Transition",
  description: "A shared `layoutId` transfers geometry between positions for stateful UI hops.",
  code: `import { motion } from "animora/react"

{active === "left" && <motion.div layoutId="shared-pill" />}
{active === "right" && <motion.div layoutId="shared-pill" />}`,
  Component: SharedLayoutPreview
};
