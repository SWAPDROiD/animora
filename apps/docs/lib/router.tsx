import * as React from "react";

interface RouterValue {
  pathname: string;
  navigate: (href: string) => void;
}

const RouterContext = React.createContext<RouterValue>({
  pathname: "/",
  navigate() {}
});

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [pathname, setPathname] = React.useState(() => window.location.pathname);

  React.useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = React.useCallback((href: string) => {
    if (href === pathname) {
      return;
    }

    window.history.pushState({}, "", href);
    setPathname(href);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return <RouterContext.Provider value={{ pathname, navigate }}>{children}</RouterContext.Provider>;
}

export function useRouter() {
  return React.useContext(RouterContext);
}

export function usePathname() {
  return useRouter().pathname;
}

