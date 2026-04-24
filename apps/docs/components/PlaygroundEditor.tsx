import * as React from "react";
import { motion } from "@animora/react";
import { CodeBlock } from "./CodeBlock";
import { PreviewPanel } from "./PreviewPanel";

const initialConfig = `{
  from: { opacity: 0, y: 24, scale: 0.96 },
  animate: { opacity: 1, y: 0, scale: 1 },
  duration: 0.55,
  easing: "spring"
}`;

type ParsedConfig = {
  from?: Record<string, string | number>;
  animate?: Record<string, string | number>;
  duration?: number;
  easing?: "linear" | "easeInOut" | "easeOut" | "spring";
};

function parseConfig(source: string): { value: ParsedConfig | null; error: string | null } {
  try {
    const value = new Function(`return (${source})`)() as ParsedConfig;
    return { value, error: null };
  } catch (error) {
    return { value: null, error: error instanceof Error ? error.message : "Invalid config" };
  }
}

export function PlaygroundEditor() {
  const [source, setSource] = React.useState(initialConfig);
  const parsed = React.useMemo(() => parseConfig(source), [source]);

  const generatedCode = `import { motion } from "animora/react"

<motion.div
  from={${parsed.value?.from ? JSON.stringify(parsed.value.from, null, 2) : "{}"}}
  animate={${parsed.value?.animate ? JSON.stringify(parsed.value.animate, null, 2) : "{}"}}
  duration={${parsed.value?.duration ?? 0.55}}
  easing="${parsed.value?.easing ?? "spring"}"
/>`;

  return (
    <div className="playground">
      <div className="playground__editor">
        <div className="code-block__header">
          <span>Editable config</span>
        </div>
        <textarea value={source} onChange={(event) => setSource(event.target.value)} spellCheck={false} />
        {parsed.error && <p className="playground__error">{parsed.error}</p>}
      </div>

      <PreviewPanel
        title="Live motion sandbox"
        description="Edit the animation object and the preview updates immediately without leaving the docs."
      >
        {parsed.value ? (
          <motion.div
            from={parsed.value.from}
            animate={parsed.value.animate}
            duration={parsed.value.duration}
            easing={parsed.value.easing}
            style={{
              width: 180,
              height: 180,
              borderRadius: 36,
              background: "linear-gradient(135deg, #2b7fff, #6ff0d6)",
              boxShadow: "0 28px 80px rgba(43, 127, 255, 0.25)"
            }}
          />
        ) : (
          <div className="playground__empty">Fix the config to continue.</div>
        )}
      </PreviewPanel>

      <CodeBlock code={generatedCode} />
    </div>
  );
}
