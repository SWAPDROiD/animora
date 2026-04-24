export type { ExampleDefinition } from "./types";
export { rotateExample } from "./basic/rotate";
export { fadeExample } from "./basic/fade";
export { scaleExample } from "./basic/scale";
export { hoverExample } from "./gestures/hover";
export { dragExample } from "./gestures/drag";
export { scrollTriggerExample } from "./scroll/scroll-trigger";
export { scrollLinkedExample } from "./scroll/scroll-linked";
export { layoutExample } from "./layout/layout";
export { sharedLayoutExample } from "./layout/shared-layout";
export { timelineExample } from "./advanced/timeline";
export { autoAnimateExample } from "./advanced/auto-animate";
export { exitExample } from "./advanced/exit";

import { autoAnimateExample } from "./advanced/auto-animate";
import { exitExample } from "./advanced/exit";
import { timelineExample } from "./advanced/timeline";
import { fadeExample } from "./basic/fade";
import { rotateExample } from "./basic/rotate";
import { scaleExample } from "./basic/scale";
import { dragExample } from "./gestures/drag";
import { hoverExample } from "./gestures/hover";
import { layoutExample } from "./layout/layout";
import { sharedLayoutExample } from "./layout/shared-layout";
import { scrollLinkedExample } from "./scroll/scroll-linked";
import { scrollTriggerExample } from "./scroll/scroll-trigger";

export const examples = [
  rotateExample,
  fadeExample,
  scaleExample,
  hoverExample,
  dragExample,
  scrollTriggerExample,
  scrollLinkedExample,
  layoutExample,
  sharedLayoutExample,
  timelineExample,
  autoAnimateExample,
  exitExample
];

export const exampleGroups = [
  { id: "basic", label: "Basics" },
  { id: "gestures", label: "Gestures" },
  { id: "scroll", label: "Scroll" },
  { id: "layout", label: "Layout" },
  { id: "advanced", label: "Advanced" }
] as const;

export function findExample(slug: string) {
  return examples.find((example) => example.slug === slug);
}
