import * as React from "react";
import { exampleGroups, examples } from "@animora/examples";
import { ExampleCard } from "../../components/ExampleCard";

export function ExamplesPage() {
  return (
    <div className="page-stack">
      <section className="section-block">
        <span className="eyebrow">Example gallery</span>
        <h1>Feature-first demos, each with live preview and source.</h1>
      </section>

      {exampleGroups.map((group) => (
        <section key={group.id} className="section-block">
          <div className="section-block__header">
            <span className="eyebrow">{group.label}</span>
            <h2>{group.label}</h2>
          </div>
          <div className="examples-grid">
            {examples
              .filter((example) => example.category === group.id)
              .map((example) => (
                <ExampleCard key={example.slug} example={example} />
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}

