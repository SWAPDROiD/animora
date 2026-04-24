import * as React from "react";
import { motion } from "@animora/react";
import type { ExampleDefinition } from "../types";

function LayoutPreview() {
  const [open, setOpen] = React.useState(false);

  return (
    <motion.div
      autoAnimate
      layout
      onClick={() => setOpen((value) => !value)}
      style={{
        width: 280,
        minHeight: open ? 210 : 120,
        padding: 20,
        borderRadius: 28,
        cursor: "pointer",
        background: "linear-gradient(180deg, #fff7ee, #ffe0c0)"
      }}
    >
      <strong>Layout animation</strong>
      <p style={{ color: "#7a5a38" }}>Click to {open ? "collapse" : "expand"}.</p>
      {open && <div style={{ marginTop: 18, height: 80, borderRadius: 18, background: "rgba(255,255,255,0.65)" }} />}
    </motion.div>
  );
}

export const layoutExample: ExampleDefinition = {
  slug: "layout",
  category: "layout",
  title: "Auto Layout",
  description: "FLIP-style layout animation kicks in with `layout` or `autoAnimate`.",
  code: `import { motion } from "animora/react"

<motion.div autoAnimate layout style={{ height: open ? 210 : 120 }}>
  {open && <Content />}
</motion.div>`,
  Component: LayoutPreview
};
