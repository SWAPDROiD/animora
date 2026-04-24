import * as React from "react";
import { AppFrame } from "../components/AppFrame";
import { usePathname } from "../lib/router";
import { DocsPage } from "./docs/page";
import { ExampleDetailPage } from "./examples/example-page";
import { ExamplesPage } from "./examples/page";
import { HomePage } from "./page";
import { PlaygroundPage } from "./playground/page";

function resolvePage(pathname: string) {
  if (pathname === "/") {
    return <HomePage />;
  }

  if (pathname === "/docs") {
    return <DocsPage />;
  }

  if (pathname === "/examples") {
    return <ExamplesPage />;
  }

  if (pathname.startsWith("/examples/")) {
    return <ExampleDetailPage slug={pathname.replace("/examples/", "")} />;
  }

  if (pathname === "/playground") {
    return <PlaygroundPage />;
  }

  return (
    <section className="section-block">
      <h1>Page not found</h1>
      <p>Animora only has a few routes for now, but the examples page is a good next stop.</p>
    </section>
  );
}

export function DocsRouter() {
  const pathname = usePathname();
  return <AppFrame>{resolvePage(pathname)}</AppFrame>;
}

