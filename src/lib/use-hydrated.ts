import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * False on the server and during hydration, true afterwards. Use it when client-only
 * data changes what renders, so the first client render matches the server HTML.
 */
export const useHydrated = () => useSyncExternalStore(subscribe, () => true, () => false);