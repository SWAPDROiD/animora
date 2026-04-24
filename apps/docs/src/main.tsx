import * as React from "react";
import ReactDOM from "react-dom/client";
import { DocsRouter } from "../app/router";
import { RouterProvider } from "../lib/router";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <RouterProvider>
      <DocsRouter />
    </RouterProvider>
  </React.StrictMode>
);

