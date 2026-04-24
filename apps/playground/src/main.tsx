import * as React from "react";
import ReactDOM from "react-dom/client";
import { PlaygroundEditor } from "../../docs/components/PlaygroundEditor";
import "../../docs/src/styles.css";

function StandalonePlayground() {
  return (
    <main className="content" style={{ maxWidth: 1100, margin: "0 auto" }}>
      <div className="page-stack">
        <section className="section-block">
          <span className="eyebrow">Standalone playground</span>
          <h1>Animora playground</h1>
          <p className="lead">Tune a motion config and export the snippet when it feels right.</p>
        </section>
        <PlaygroundEditor />
      </div>
    </main>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <StandalonePlayground />
  </React.StrictMode>
);
