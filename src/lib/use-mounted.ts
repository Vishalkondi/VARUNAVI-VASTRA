import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

/**
 * Returns true only after the component has mounted on the client.
 * Used to safely gate client-only UI (e.g. reading from localStorage-backed
 * state like the Zustand cart store) without a server/client hydration
 * mismatch — without the setState-in-useEffect pattern that
 * `react-hooks/set-state-in-effect` flags as a footgun.
 */
export function useMounted(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}
