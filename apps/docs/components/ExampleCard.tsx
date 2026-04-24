import * as React from "react";
import type { ExampleDefinition } from "@animora/examples";
import { Link } from "./Link";

export function ExampleCard({ example }: { example: ExampleDefinition }) {
  return (
    <Link href={`/examples/${example.slug}`} className="example-card">
      <div className="example-card__header">
        <span className="eyebrow">{example.category}</span>
        <strong>{example.title}</strong>
      </div>
      <p>{example.description}</p>
      <span className="example-card__cta">Open example</span>
    </Link>
  );
}

