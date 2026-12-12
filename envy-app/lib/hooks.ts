"use client";

import { useEffect, useState } from "react";
import { dateKey } from "./time";
import type { AppData } from "./types";

/**
 * Current time, refreshed every minute and whenever the app comes back to the
 * foreground, since a home-screen app can sit suspended for hours.
 */
export function useNow(): Date {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const tick = () => setNow(new Date());
    const id = window.setInterval(tick, 60_000);
    const onVis = () => document.visibilityState === "visible" && tick();
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("focus", tick);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("focus", tick);
    };
  }, []);
  return now;
}

/** Ids checked today. Yesterday's checks are simply ignored, which is the daily reset. */
export function doneToday(data: AppData, now: Date): Set<string> {
  return data.checks.date === dateKey(now) ? new Set(data.checks.done) : new Set();
}

export function toggleCheck(data: AppData, id: string, now: Date): AppData {
  const done = doneToday(data, now);
  if (done.has(id)) done.delete(id);
  else done.add(id);
  return { ...data, checks: { date: dateKey(now), done: [...done] } };
}
