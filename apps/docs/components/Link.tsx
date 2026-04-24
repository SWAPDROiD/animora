import * as React from "react";
import { useRouter } from "../lib/router";

export function Link({
  href,
  children,
  className,
  style
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  const { navigate } = useRouter();

  return (
    <a
      href={href}
      className={className}
      style={style}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey) {
          return;
        }

        event.preventDefault();
        navigate(href);
      }}
    >
      {children}
    </a>
  );
}

