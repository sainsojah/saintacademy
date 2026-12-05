import { lazy, Suspense, useEffect, useState } from "react";

const Background = lazy(() =>
  import("./Background").then((m) => ({ default: m.Background })),
);
const Cursor = lazy(() =>
  import("./Cursor").then((m) => ({ default: m.Cursor })),
);

/** Mount canvas background + custom cursor only after client hydration. */
export function ClientEffects() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  if (!ready) return null;
  return (
    <Suspense fallback={null}>
      <Background />
      <Cursor />
    </Suspense>
  );
}
