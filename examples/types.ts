import type * as React from "react";

export interface ExampleDefinition {
  slug: string;
  category: "basic" | "gestures" | "scroll" | "layout" | "advanced";
  title: string;
  description: string;
  code: string;
  Component: React.ComponentType;
}

