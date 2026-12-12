"use client";

import { useCallback, useSyncExternalStore } from "react";
import { seedData } from "./seed";
import type { AppData } from "./types";

const KEY = "envy:data:v1";

let cache: AppData | null = null;
let saveError: string | null = null;
const listeners = new Set<() => void>();

const isObj = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

/**
 * Accept anything that looks like our data and fill missing or malformed
 * top-level sections from the seed, so one bad field never blanks the app.
 */
export function normalize(raw: unknown): AppData {
  const seed = seedData();
  if (!isObj(raw)) return seed;
  // Keep only entries that are objects with an id; anything else in a backup is dropped.
  const pickArr = <K extends keyof AppData>(k: K): AppData[K] => {
    const v = raw[k];
    if (!Array.isArray(v)) return seed[k];
    return v.filter((e) => isObj(e) && typeof e.id === "string") as unknown as AppData[K];
  };

  const routine = isObj(raw.routine) && isObj(raw.routine.weekday) && isObj(raw.routine.weekend)
    ? (raw.routine as unknown as AppData["routine"])
    : seed.routine;
  for (const kind of ["weekday", "weekend"] as const) {
    for (const b of ["morning", "afternoon", "evening", "night"] as const) {
      if (!Array.isArray(routine[kind][b])) routine[kind][b] = seed.routine[kind][b];
    }
  }

  const checks = isObj(raw.checks) && typeof raw.checks.date === "string" && Array.isArray(raw.checks.done)
    ? (raw.checks as unknown as AppData["checks"])
    : seed.checks;

  return {
    version: 1,
    routine,
    situations: pickArr("situations").map((s) => ({
      ...s,
      steps: Array.isArray(s.steps) ? s.steps.filter((x) => isObj(x) && typeof x.id === "string") : [],
    })),
    checklist: pickArr("checklist"),
    reminders: pickArr("reminders"),
    drinks: pickArr("drinks"),
    dates: pickArr("dates"),
    loves: pickArr("loves"),
    checks,
  };
}

function load(): AppData {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return seedData();
    return normalize(JSON.parse(raw));
  } catch {
    return seedData();
  }
}

function emit() {
  listeners.forEach((l) => l());
}

export function save(next: AppData) {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
    saveError = null;
  } catch {
    saveError = "Couldn't save on this phone. Your changes will be lost when the app closes. Export a backup now.";
  }
  emit();
}

function subscribe(l: () => void) {
  listeners.add(l);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = load();
      emit();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(l);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): AppData {
  if (!cache) cache = load();
  return cache;
}

const getServerSnapshot = (): AppData | null => null;

/** Returns null during server render and the first hydration pass; callers render a blank frame. */
export function useData(): [AppData | null, (fn: (d: AppData) => AppData) => void] {
  const data = useSyncExternalStore<AppData | null>(subscribe, getSnapshot, getServerSnapshot);
  const update = useCallback((fn: (d: AppData) => AppData) => {
    save(fn(getSnapshot()));
  }, []);
  return [data, update];
}

export function useSaveError(): string | null {
  return useSyncExternalStore(subscribe, () => saveError, () => null);
}
