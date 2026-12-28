import { useRef } from "react";

/** Blocks a second submit at once; isPending re-renders too late for a double-click. */
export function useSingleFlight() {
  const busy = useRef(false);

  return {
    start: () => {
      if (busy.current) return false;
      busy.current = true;
      return true;
    },
    done: () => {
      busy.current = false;
    },
  };
}