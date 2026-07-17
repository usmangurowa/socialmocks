import { useEffect, useState } from "react";
import { useEditorStore } from "@/store/editor-store";

/**
 * Ensures the persisted Zustand store is only read after client-side
 * hydration completes, avoiding SSR/CSR markup mismatches.
 *
 * The store's `persist` API must only be touched on the client - it is
 * accessed exclusively inside the effect below, which never runs during
 * server rendering.
 */
export function useHydration() {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const unsubscribe = useEditorStore.persist.onFinishHydration(() =>
      setHydrated(true),
    );

    // Always (re)hydrate on mount - `onFinishHydration` fires the callback
    // above once storage has been read, which is the only place we update
    // state, avoiding synchronous setState calls inside the effect body.
    void useEditorStore.persist.rehydrate();

    return unsubscribe;
  }, []);

  return hydrated;
}
