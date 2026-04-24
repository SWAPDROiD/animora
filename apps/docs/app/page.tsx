import * as React from "react";
import { examples } from "@animora/examples";
import { motion } from "@animora/react";
import { ExampleCard } from "../components/ExampleCard";
import { Link } from "../components/Link";
import { PreviewPanel } from "../components/PreviewPanel";

export function HomePage() {
  return (
    <div className="page-stack">
      <section className="hero">
        <div className="hero__copy">
          <span className="eyebrow">Animora 0.1</span>
          <h1>Modern motion for React, with fewer props and more momentum.</h1>
          <p>
            Animora packages motion components, timelines, scroll reveal, auto-animate, and presets into a smaller,
            cleaner API designed for shipping interfaces, not wiring animation state machines all day.
          </p>
          <div className="hero__actions">
            <Link href="/docs" className="button button--primary">
              Read the docs
            </Link>
            <Link href="/examples/rotate" className="button button--ghost">
              Browse examples
            </Link>
          </div>
        </div>

        <PreviewPanel
          title="Interactive demo"
          description="The homepage preview uses the same public API as every example in the docs."
        >
          <div style={{ display: "grid", gap: 16 }}>
            <motion.div preset="heroEntrance" style={{ height: 96, borderRadius: 28, background: "#132238" }} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <motion.div whileHover={{ y: -6, scale: 1.03 }} preset="smoothFade" style={{ height: 84, borderRadius: 24, background: "#dcecff" }} />
              <motion.div whileTap={{ scale: 0.94 }} preset="popIn" style={{ height: 84, borderRadius: 24, background: "#ffe1c7" }} />
            </div>
          </div>
        </PreviewPanel>
      </section>

      <section className="feature-grid">
        {[
          ["Zero-config first", "Use `from`, `animate`, presets, and autoAnimate before you reach for orchestration objects."],
          ["WAAPI-first runtime", "Animations run outside React renders with requestAnimationFrame fallback and built-in caching."],
          ["Docs-grade examples", "Every feature has a routeable demo, preview panel, and copy-ready source snippet."]
        ].map(([title, body]) => (
          <article key={title} className="feature-card">
            <h3>{title}</h3>
            <p>{body}</p>
          </article>
        ))}
      </section>

      <section className="section-block">
        <div className="section-block__header">
          <span className="eyebrow">Examples</span>
          <h2>Browse feature-focused demos</h2>
        </div>
        <div className="examples-grid">
          {examples.slice(0, 6).map((example) => (
            <ExampleCard key={example.slug} example={example} />
          ))}
        </div>
      </section>
    </div>
  );
}
