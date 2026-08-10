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

// Default to the mobile (static-image) rendering on the server and on first
// paint before hydration confirms the real viewport. Getting this wrong for
// a desktop visitor just delays the video swap-in by a beat; getting it
// wrong for a mobile visitor is what caused the video to flash in and then
// break — so the safe default is "assume mobile."
function getServerSnapshot() {
  return true;
}

export function useIsMobile() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
