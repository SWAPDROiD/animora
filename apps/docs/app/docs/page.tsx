import * as React from "react";
import { CodeBlock } from "../../components/CodeBlock";

const installCode = `pnpm add animora

import { motion } from "animora/react"
import { animate, timeline } from "animora/core"`;

export function DocsPage() {
  return (
    <div className="page-stack">
      <section className="section-block">
        <span className="eyebrow">Getting started</span>
        <h1>Ship motion without outsourcing your component tree to the animation runtime.</h1>
        <p className="lead">
          Animora keeps a thin React layer on top of a WAAPI-first core. The main path is declarative, but imperative
          control is one import away when the interaction needs it.
        </p>
        <CodeBlock code={installCode} />
      </section>

      <section className="docs-grid">
        <article className="feature-card">
          <h3>`motion.*` components</h3>
          <p>Use `from`, `animate`, `initial`, `whileHover`, `whileTap`, `whileInView`, `layout`, and `layoutId`.</p>
        </article>
        <article className="feature-card">
          <h3>Core utilities</h3>
          <p>`animate()` handles direct targets, while `timeline()` sequences entrances with predictable timing.</p>
        </article>
        <article className="feature-card">
          <h3>Animora extras</h3>
          <p>`autoAnimate`, scroll reveal, presets, and compact defaults cover the common UI cases with less setup.</p>
        </article>
      </section>

      <section className="section-block">
        <h2>Architecture</h2>
        <div className="architecture">
          <div>React Layer</div>
          <div>Core Engine</div>
          <div>Plugins</div>
          <div>Browser APIs</div>
        </div>
      </section>
    </div>
  );
}

