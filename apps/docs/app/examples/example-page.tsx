import * as React from "react";
import { findExample } from "@animora/examples";
import { CodeBlock } from "../../components/CodeBlock";
import { PreviewPanel } from "../../components/PreviewPanel";

export function ExampleDetailPage({ slug }: { slug: string }) {
  const example = findExample(slug);

  if (!example) {
    return (
      <section className="section-block">
        <h1>Example not found</h1>
        <p>Try one of the examples listed in the sidebar.</p>
      </section>
    );
  }

  return (
    <div className="page-stack">
      <section className="section-block">
        <span className="eyebrow">{example.category}</span>
        <h1>{example.title}</h1>
        <p className="lead">{example.description}</p>
      </section>

      <PreviewPanel title={example.title} description={example.description}>
        <example.Component />
      </PreviewPanel>

      <CodeBlock code={example.code} />
    </div>
  );
}

