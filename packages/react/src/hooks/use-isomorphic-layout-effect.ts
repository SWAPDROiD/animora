import { useEffect, useLayoutEffect } from "react";
import { isBrowser } from "@animora/utils";

export const useIsomorphicLayoutEffect = isBrowser ? useLayoutEffect : useEffect;

