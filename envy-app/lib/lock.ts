"use client";

/**
 * Passcode lock. The passcode itself is never stored: only a random salt and a
 * PBKDF2-SHA256 hash of salt + passcode. This keeps casual eyes out of the app
 * on this phone. It does not encrypt the app's data, and the app's starting
 * content is public on the website regardless.
 */

const LOCK_KEY = "envy:lock:v1";
const THROTTLE_KEY = "envy:lock:throttle";
export const PASSCODE_LENGTH = 6;
const ITERATIONS = 210_000;

interface StoredLock {
  salt: string;
  hash: string;
  iterations: number;
}

interface Throttle {
  fails: number;
  until: number;
}

const b64 = (bytes: Uint8Array) => btoa(String.fromCharCode(...bytes));
const unb64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

export function canHash(): boolean {
  return typeof crypto !== "undefined" && !!crypto.subtle && typeof window !== "undefined" && window.isSecureContext;
}

async function derive(passcode: string, salt: Uint8Array, iterations: number): Promise<Uint8Array> {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(passcode), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: salt as BufferSource, iterations },
    key,
    256,
  );
  return new Uint8Array(bits);
}

function readLock(): StoredLock | null {
  try {
    const raw = localStorage.getItem(LOCK_KEY);
    if (!raw) return null;
    const v = JSON.parse(raw) as StoredLock;
    if (typeof v.salt !== "string" || typeof v.hash !== "string" || typeof v.iterations !== "number") return null;
    return v;
  } catch {
    return null;
  }
}

export function hasPasscode(): boolean {
  return readLock() !== null;
}

export async function setPasscode(passcode: string): Promise<boolean> {
  try {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const hash = await derive(passcode, salt, ITERATIONS);
    const value: StoredLock = { salt: b64(salt), hash: b64(hash), iterations: ITERATIONS };
    localStorage.setItem(LOCK_KEY, JSON.stringify(value));
    clearThrottle();
    return true;
  } catch {
    return false;
  }
}

export async function checkPasscode(passcode: string): Promise<boolean> {
  const stored = readLock();
  if (!stored) return false;
  try {
    const got = await derive(passcode, unb64(stored.salt), stored.iterations);
    const want = unb64(stored.hash);
    if (got.length !== want.length) return false;
    let diff = 0;
    for (let i = 0; i < got.length; i++) diff |= got[i] ^ want[i];
    return diff === 0;
  } catch {
    return false;
  }
}

function readThrottle(): Throttle {
  try {
    const v = JSON.parse(localStorage.getItem(THROTTLE_KEY) ?? "") as Throttle;
    if (typeof v.fails === "number" && typeof v.until === "number") return v;
  } catch {
    /* none yet */
  }
  return { fails: 0, until: 0 };
}

/** Milliseconds until another attempt is allowed (0 = now). */
export function waitRemaining(now = Date.now()): number {
  return Math.max(0, readThrottle().until - now);
}

/** After 5 wrong tries, wait 30 seconds, doubling with each further miss, up to 15 minutes. */
export function recordFailure(now = Date.now()): number {
  const t = readThrottle();
  const fails = t.fails + 1;
  const wait = fails >= 5 ? Math.min(30_000 * 2 ** (fails - 5), 15 * 60_000) : 0;
  try {
    localStorage.setItem(THROTTLE_KEY, JSON.stringify({ fails, until: now + wait }));
  } catch {
    /* best effort */
  }
  return wait;
}

export function clearThrottle() {
  try {
    localStorage.removeItem(THROTTLE_KEY);
  } catch {
    /* best effort */
  }
}

export function removePasscode() {
  try {
    localStorage.removeItem(LOCK_KEY);
  } catch {
    /* best effort */
  }
  clearThrottle();
}

// ---- Session state: unlocked lives in memory only, so a relaunch always locks. ----

type Listener = () => void;
let unlocked = false;
let changeRequested = false;
const listeners = new Set<Listener>();
const emit = () => listeners.forEach((l) => l());

export const lockState = {
  subscribe(l: Listener) {
    listeners.add(l);
    return () => listeners.delete(l);
  },
  isUnlocked: () => unlocked,
  isChanging: () => changeRequested,
  unlock() {
    unlocked = true;
    changeRequested = false;
    emit();
  },
  lock() {
    unlocked = false;
    changeRequested = false;
    emit();
  },
  /** Show the lock screen in "change passcode" mode. */
  requestChange() {
    changeRequested = true;
    emit();
  },
  cancelChange() {
    changeRequested = false;
    emit();
  },
};
