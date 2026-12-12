"use client";

import { useCallback, useSyncExternalStore } from "react";
import { applyCorrections } from "./corrections";
import { CONTENT_VERSION, seedData } from "./seed";
import type { AppData, Situation } from "./types";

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

  const notes = (list: Situation[]): Situation[] =>
    list.map((s) => ({
      ...s,
      steps: Array.isArray(s.steps) ? s.steps.filter((x) => isObj(x) && typeof x.id === "string") : [],
    }));

  const ov = isObj(raw.overwhelm) ? raw.overwhelm : {};
  const ovArr = <T,>(v: unknown, fallback: T[]): T[] =>
    Array.isArray(v) ? (v.filter((e) => isObj(e) && typeof e.id === "string") as T[]) : fallback;
  const overwhelm: AppData["overwhelm"] = {
    goTo: typeof ov.goTo === "string" ? ov.goTo : seed.overwhelm.goTo,
    breakdown: ovArr(ov.breakdown, seed.overwhelm.breakdown),
    scripts: ovArr(ov.scripts, seed.overwhelm.scripts),
    fallShortAction: typeof ov.fallShortAction === "string" ? ov.fallShortAction : seed.overwhelm.fallShortAction,
  };

  const contentVersion = typeof raw.contentVersion === "number" ? raw.contentVersion : 1;

  return migrate({
    version: 1,
    contentVersion,
    routine,
    situations: notes(pickArr("situations")),
    guide: notes(pickArr("guide")),
    dateNotes: notes(pickArr("dateNotes")),
    answers: pickArr("answers"),
    overwhelm,
    checklist: pickArr("checklist"),
    reminders: pickArr("reminders"),
    drinks: pickArr("drinks"),
    dates: pickArr("dates"),
    loves: pickArr("loves"),
    checks,
  });
}

/**
 * Insert built-in items this phone doesn't have yet, each placed after the
 * seed item that precedes it, so new content lands where it belongs.
 */
function mergeNew<T extends { id: string }>(mine: T[], seed: T[], isNew: (id: string) => boolean): T[] {
  const out = mine.slice();
  const have = new Set(out.map((x) => x.id));
  seed.forEach((item, i) => {
    if (have.has(item.id) || !isNew(item.id)) return;
    let at = 0;
    for (let j = i - 1; j >= 0; j--) {
      const k = out.findIndex((x) => x.id === seed[j].id);
      if (k !== -1) {
        at = k + 1;
        break;
      }
    }
    out.splice(at, 0, item);
    have.add(item.id);
  });
  return out;
}

/**
 * One-time content upgrades. Runs only when the stored contentVersion is older
 * than the seed's, so anything the user deletes afterwards stays deleted.
 */
function migrate(d: AppData): AppData {
  if (d.contentVersion >= CONTENT_VERSION) return d;
  const seed = seedData();
  // An item is new to this phone if its "v<N>-" prefix is newer than the phone's stored content.
  const isNew = (id: string) => {
    const m = /^v(\d+)-/.exec(id);
    return !!m && Number(m[1]) > d.contentVersion;
  };
  const routine = { ...d.routine };
  for (const kind of ["weekday", "weekend"] as const) {
    routine[kind] = { ...routine[kind] };
    for (const b of ["morning", "afternoon", "evening", "night"] as const) {
      routine[kind][b] = mergeNew(routine[kind][b], seed.routine[kind][b], isNew);
    }
  }
  return applyCorrections({
    ...d,
    contentVersion: CONTENT_VERSION,
    routine,
    situations: mergeNew(d.situations, seed.situations, isNew),
    guide: mergeNew(d.guide, seed.guide, isNew),
    dateNotes: mergeNew(d.dateNotes, seed.dateNotes, isNew),
    answers: mergeNew(d.answers, seed.answers, isNew),
    checklist: mergeNew(d.checklist, seed.checklist, isNew),
    dates: mergeNew(d.dates, seed.dates, isNew),
    loves: mergeNew(d.loves, seed.loves, isNew),
  }, d.contentVersion);
}

function load(): AppData {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return seedData();
    const parsed: unknown = JSON.parse(raw);
    const data = normalize(parsed);
    // Persist content upgrades right away, so the stored copy matches what's shown.
    if (isObj(parsed) && parsed.contentVersion !== data.contentVersion) {
      try {
        localStorage.setItem(KEY, JSON.stringify(data));
      } catch {
        /* the next successful save will persist it */
      }
    }
    return data;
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

/** Erase everything this app stored on the phone (used by "forgot passcode"). */
export function eraseAllData() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* nothing to erase */
  }
  cache = null;
  saveError = null;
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
