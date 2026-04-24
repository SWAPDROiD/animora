import * as React from "react";
import { PlaygroundEditor } from "../../components/PlaygroundEditor";

export function PlaygroundPage() {
  return (
    <div className="page-stack">
      <section className="section-block">
        <span className="eyebrow">Playground</span>
        <h1>Edit a motion config and watch the preview update live.</h1>
        <p className="lead">This keeps the friction low when you want to tune easing, duration, or a preset entrance.</p>
      </section>
      <PlaygroundEditor />
    </div>
  );
}

