import * as React from "react";
import { exampleGroups, examples } from "@animora/examples";
import { usePathname } from "../lib/router";
import { Link } from "./Link";

export function SidebarNavigation() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <div className="sidebar__section">
        <span className="eyebrow">Guides</span>
        <Link href="/docs" className={pathname === "/docs" ? "sidebar-link active" : "sidebar-link"}>
          Getting started
        </Link>
        <Link href="/playground" className={pathname === "/playground" ? "sidebar-link active" : "sidebar-link"}>
          Playground
        </Link>
      </div>

      {exampleGroups.map((group) => (
        <div key={group.id} className="sidebar__section">
          <span className="eyebrow">{group.label}</span>
          {examples
            .filter((example) => example.category === group.id)
            .map((example) => (
              <Link
                key={example.slug}
                href={`/examples/${example.slug}`}
                className={pathname === `/examples/${example.slug}` ? "sidebar-link active" : "sidebar-link"}
              >
                {example.title}
              </Link>
            ))}
        </div>
      ))}
    </aside>
  );
}

