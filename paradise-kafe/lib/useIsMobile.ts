"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(max-width: 900px)";

function subscribe(callback: () => void) {
  const mql = window.matchMedia(QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getSnapshot() {
  return window.matchMedia(QUERY).matches;
}

// Default to "mobile" on the server and on first paint, before hydration
// confirms the real viewport. A desktop visitor briefly gets the lighter
// mobile encode before swapping up once confirmed; a mobile visitor gets
// the right (lighter) file from the very first render with no swap at all.
function getServerSnapshot() {
  return true;
}

export function useIsMobile() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
