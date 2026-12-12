"use client";

import { Delete } from "lucide-react";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { Rosette } from "@/components/marks";
import { haptic } from "@/components/ui";
import {
  PASSCODE_LENGTH,
  canHash,
  checkPasscode,
  clearThrottle,
  hasPasscode,
  lockState,
  recordFailure,
  removePasscode,
  setPasscode,
  waitRemaining,
} from "@/lib/lock";
import { eraseAllData } from "@/lib/store";

/** Lock again after the app has been in the background this long. */
const RELOCK_AFTER_MS = 60_000;

type Step = "enter" | "verify-old" | "new" | "confirm";

const COPY: Record<Step, { title: string; sub: string }> = {
  enter: { title: "Welcome back.", sub: "Enter your passcode." },
  "verify-old": { title: "Change passcode", sub: "Enter your current passcode first." },
  new: { title: "Choose a passcode.", sub: "Six digits. It keeps Envy private on this phone." },
  confirm: { title: "Once more.", sub: "Enter the same six digits to confirm." },
};

export function LockGate({ children }: { children: React.ReactNode }) {
  const unlocked = useSyncExternalStore(lockState.subscribe, lockState.isUnlocked, () => false);
  const changing = useSyncExternalStore(lockState.subscribe, lockState.isChanging, () => false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // Relock when the app returns from the background after a while.
  useEffect(() => {
    let hiddenAt = 0;
    const onVis = () => {
      if (document.visibilityState === "hidden") hiddenAt = Date.now();
      else if (hiddenAt && Date.now() - hiddenAt > RELOCK_AFTER_MS) lockState.lock();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  if (!mounted) return <div className="min-h-svh" aria-busy="true" />;
  if (unlocked && !changing) return <>{children}</>;
  return <LockScreen key={changing ? "change" : "lock"} changing={changing} />;
}

function LockScreen({ changing }: { changing: boolean }) {
  const [step, setStep] = useState<Step>(() => (changing ? "verify-old" : hasPasscode() ? "enter" : "new"));
  const [digits, setDigits] = useState("");
  const [first, setFirst] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [wait, setWait] = useState(0);

  // Count down any lockout after repeated wrong passcodes.
  useEffect(() => {
    const tick = () => setWait(waitRemaining());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const submit = useCallback(
    async (code: string) => {
      setBusy(true);
      setError(null);
      try {
        if (step === "enter" || step === "verify-old") {
          if (waitRemaining() > 0) return;
          if (await checkPasscode(code)) {
            clearThrottle();
            if (step === "enter") lockState.unlock();
            else setStep("new");
          } else {
            const w = recordFailure();
            setWait(w);
            setError(w ? null : "That's not it. Try again.");
          }
        } else if (step === "new") {
          setFirst(code);
          setStep("confirm");
        } else if (code === first) {
          if (await setPasscode(code)) lockState.unlock();
          else setError("Couldn't save the passcode on this phone. Try again.");
        } else {
          setFirst("");
          setStep("new");
          setError("Those didn't match. Choose your passcode again.");
        }
      } finally {
        setDigits("");
        setBusy(false);
      }
    },
    [step, first],
  );

  const press = useCallback(
    (d: string) => {
      if (busy || wait > 0 || digits.length >= PASSCODE_LENGTH) return;
      haptic();
      setError(null);
      const next = digits + d;
      setDigits(next);
      if (next.length === PASSCODE_LENGTH) void submit(next);
    },
    [busy, wait, digits, submit],
  );

  const back = useCallback(() => setDigits((cur) => cur.slice(0, -1)), []);

  // Hardware keyboard support for desktop previews.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (/^\d$/.test(e.key)) press(e.key);
      else if (e.key === "Backspace") back();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [press, back]);

  const forgot = () => {
    if (
      !window.confirm(
        "Forgot your passcode? The only way back in is to erase everything Envy has stored on this phone, then start fresh. If you have a backup file, you can restore it afterwards.\n\nErase everything?",
      )
    )
      return;
    eraseAllData();
    removePasscode();
    setFirst("");
    setDigits("");
    setError(null);
    setStep("new");
  };

  if (!canHash()) {
    return (
      <main className="pt-safe flex min-h-svh flex-col justify-center px-8">
        <p className="font-display text-[32px] leading-tight">Envy needs a secure connection.</p>
        <p className="mt-3 text-[16px] text-fog">Open it from its https:// address to use the passcode.</p>
      </main>
    );
  }

  const copy = COPY[step];
  const showForgot = step === "enter";
  const showCancel = step !== "enter" && changing;

  return (
    <main className="pt-safe pb-safe flex min-h-svh flex-col px-8">
      <div className="flex items-center gap-2 pt-6 text-fog">
        <span className="label">Envy</span>
        <Rosette size={13} />
      </div>

      <div className="mt-[9vh]">
        <h1 className="font-display text-[40px] leading-[1.02]">{copy.title}</h1>
        <p className="mt-3 text-[16px] text-fog" aria-live="polite">
          {wait > 0
            ? `Too many tries. Wait ${Math.ceil(wait / 1000)} seconds.`
            : error ?? (busy ? "Checking…" : copy.sub)}
        </p>
      </div>

      <div className="mt-10 flex gap-4" role="img" aria-label={`${digits.length} of ${PASSCODE_LENGTH} digits entered`}>
        {Array.from({ length: PASSCODE_LENGTH }, (_, i) => (
          <span
            key={i}
            className={`size-3.5 rounded-full border ${i < digits.length ? "border-rose bg-rose" : "border-fog/50"}`}
          />
        ))}
      </div>

      <div className="mt-auto grid grid-cols-3 gap-x-6 gap-y-4 pt-10">
        {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((d) => (
          <Key key={d} onClick={() => press(d)} label={d} />
        ))}
        {showForgot ? (
          <button type="button" onClick={forgot} className="press min-h-[76px] text-[14px] text-fog">
            Forgot?
          </button>
        ) : showCancel ? (
          <button type="button" onClick={() => lockState.cancelChange()} className="press min-h-[76px] text-[14px] text-fog">
            Cancel
          </button>
        ) : (
          <span />
        )}
        <Key onClick={() => press("0")} label="0" />
        <button
          type="button"
          onClick={back}
          aria-label="Delete last digit"
          className="press flex min-h-[76px] items-center justify-center text-fog"
        >
          <Delete size={24} strokeWidth={1.5} />
        </button>
      </div>
    </main>
  );
}

function Key({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="press raised mx-auto flex size-[76px] items-center justify-center rounded-full font-display text-[34px] leading-none"
    >
      {label}
    </button>
  );
}
