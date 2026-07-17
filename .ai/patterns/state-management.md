# Pattern: State Management

## Overview

State is split by concern:

| Type         | Tool                | Usage                                 |
| ------------ | ------------------- | ------------------------------------- |
| Server state | TanStack Query      | API data, caching, synchronization    |
| Client state | Zustand             | UI state, preferences, ephemeral data |
| Form state   | react-hook-form     | Form inputs, validation, submission   |
| URL state    | Next.js/Expo Router | Route params, search params           |

## Server State (TanStack Query)

- Use `useQuery` for reads, `useMutation` for writes.
- Query keys follow the pattern: `[resource, ...params]`.
- Invalidate related queries after mutations.
- See: `.agents/skills/tanstack-query/` for detailed patterns.

## Client State (Zustand)

- Create stores in dedicated files.
- Keep stores small and focused on a single concern.
- Example: `apps/web/src/store/editor-store.ts` (SocialMocks editor state).

### Persisted stores with SSR-safe hydration

For client state that should survive reloads (e.g. `localStorage`-backed
editors), use `zustand/middleware`'s `persist` with `skipHydration: true` so
the store never touches `localStorage` during server rendering:

```ts
export const useEditorStore = create<FullStore>()(
  persist(
    (set, get) => ({
      /* state + actions */
    }),
    {
      name: "socialmocks-editor",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: (state) => ({
        /* only the fields that should be persisted */
      }),
    },
  ),
);
```

Pair this with a `useHydration()` hook (see
`apps/web/src/hooks/use-hydration.ts`) that calls `persist.rehydrate()` and
listens to `persist.onFinishHydration()` **inside a `useEffect`, never during
initial render** - reading `useEditorStore.persist` while a "use client"
component is server-rendered can throw (`persist` is not guaranteed to be
populated during SSR/Turbopack's server render pass), so:

- Never call `.persist.hasHydrated()` or friends in a `useState` initializer
  or during the render body — only inside `useEffect`.
- Gate any UI that reads persisted state behind the hydration flag, rendering
  a loading state until `useHydration()` returns `true`.
- Keep transient/non-persisted fields (like undo/redo history stacks) out of
  `partialize` so they don't bloat `localStorage`.

### Undo/redo without extra dependencies

When a full undo/redo library (e.g. `zundo`) isn't installed, track history
manually inside the store: keep `_past`/`_future` arrays of state snapshots
(excluded from `partialize`), push a snapshot before every mutating action,
and implement `undo`/`redo` actions that pop/push between the stacks. See
`apps/web/src/store/editor-store.ts` for the full implementation.

## Form State (react-hook-form)

- Use `useForm` with `@hookform/resolvers` for Zod validation.
- Integrate with `@turbo/ui` form components.
- Reference current form usage in app features rather than a shared `form.tsx` component.

## Anti-patterns

- Do not use React Context for server state — use TanStack Query.
- Do not use `useState` for data that should be in a store.
- Do not create global state for data that is URL-derivable.
- Do not mix server and client state in the same store.
