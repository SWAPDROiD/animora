import * as React from "react";

export function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = React.useState(false);

  return (
    <div className="code-block">
      <div className="code-block__header">
        <span>Code</span>
        <button
          onClick={async () => {
            await navigator.clipboard.writeText(code);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1200);
          }}
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}

