import * as React from "react";
import { motion } from "@animora/react";
import type { ExampleDefinition } from "../types";

function RotatePreview() {
  return (
    <motion.div
      from={{ opacity: 0, rotate: -18, scale: 0.92 }}
      animate={{ opacity: 1, rotate: 0, scale: 1 }}
      duration={0.6}
      easing="spring"
      style={{
        width: 144,
        height: 144,
        borderRadius: 32,
        background: "linear-gradient(135deg, #ff8452, #ffcc6f)",
        boxShadow: "0 24px 70px rgba(255, 132, 82, 0.28)"
      }}
    />
  );
}

export const rotateExample: ExampleDefinition = {
  slug: "rotate",
  category: "basic",
  title: "Rotate Into Place",
  description: "A one-line entrance animation using `from`, `animate`, and spring easing.",
  code: `import { motion } from "animora/react"

export function RotateCard() {
  return (
    <motion.div
      from={{ opacity: 0, rotate: -18, scale: 0.92 }}
      animate={{ opacity: 1, rotate: 0, scale: 1 }}
      duration={0.6}
      easing="spring"
    />
  )
}`,
  Component: RotatePreview
};
