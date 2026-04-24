import * as React from "react";

export function PreviewPanel({
  title,
  description,
  children
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="preview-panel">
      <div className="preview-panel__copy">
        <span className="eyebrow">Live preview</span>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      <div className="preview-panel__stage">{children}</div>
    </section>
  );
}

