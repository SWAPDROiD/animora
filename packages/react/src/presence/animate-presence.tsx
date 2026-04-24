import * as React from "react";
import { PresenceContext } from "../context/presence-context";

export interface AnimatePresenceProps {
  children: React.ReactNode;
}

export function AnimatePresence({ children }: AnimatePresenceProps) {
  const validChildren = React.Children.toArray(children).filter(React.isValidElement) as React.ReactElement[];
  const [tracked, setTracked] = React.useState(validChildren);
  const currentKeys = new Set(validChildren.map((child) => child.key));

  React.useEffect(() => {
    setTracked((previous) => {
      const next = [...validChildren];
      previous.forEach((child) => {
        if (!currentKeys.has(child.key)) {
          next.push(child);
        }
      });
      return next;
    });
  }, [children]);

  const handleExitComplete = React.useCallback((key: React.Key | null) => {
    setTracked((previous) => previous.filter((child) => child.key !== key));
  }, []);

  return (
    <>
      {tracked.map((child) => (
        <PresenceContext.Provider
          key={child.key ?? "animora-presence"}
          value={{
            isPresent: currentKeys.has(child.key),
            onExitComplete: () => handleExitComplete(child.key)
          }}
        >
          {child}
        </PresenceContext.Provider>
      ))}
    </>
  );
}
