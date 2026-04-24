import * as React from "react";
import { navigation } from "../lib/navigation";
import { usePathname } from "../lib/router";
import { Link } from "./Link";
import { SidebarNavigation } from "./SidebarNavigation";

export function AppFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="app-shell">
      <header className="topbar">
        <Link href="/" className="brand">
          <span className="brand__badge">A</span>
          <span>
            Animora
            <small>Motion without the ceremony</small>
          </span>
        </Link>

        <nav className="topbar__nav">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className={pathname === item.href ? "nav-link active" : "nav-link"}>
              {item.label}
            </Link>
          ))}
        </nav>
      </header>

      <div className="app-shell__body">
        <SidebarNavigation />
        <main className="content">{children}</main>
      </div>
    </div>
  );
}

