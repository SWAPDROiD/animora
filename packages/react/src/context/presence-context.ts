import { createContext } from "react";

export interface PresenceValue {
  isPresent: boolean;
  onExitComplete?: () => void;
}

export const PresenceContext = createContext<PresenceValue>({ isPresent: true });
