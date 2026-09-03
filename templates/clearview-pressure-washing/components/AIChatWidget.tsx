"use client";

import { useState } from "react";

/**
 * Visual demonstration of the Full Production tier's AI assistant, not a
 * working chatbot — this is a fictional showcase build, so the whole
 * conversation is scripted, not a live integration. The point is to show
 * a prospect what "trained on your actual FAQs" looks like in practice —
 * concrete pricing ranges, service-area specifics, real turnaround times —
 * rather than a generic "ask me anything" greeting with nothing behind it.
 * All figures below are illustrative example content for the demo, not
 * real ClearView pricing (there is no real ClearView).
 */
const SCRIPT: { from: "assistant" | "user"; text: string }[] = [
  {
    from: "assistant",
    text: "Hi! I'm the ClearView assistant, trained on the shop's real pricing and scheduling. Ask me anything.",
  },
  { from: "user", text: "How much for a driveway?" },
  {
    from: "assistant",
    text: "Most single driveways run $150–$300 depending on size and staining — we always confirm the exact price on-site, never a blind quote over the phone.",
  },
  { from: "user", text: "Do you come out to Whitehall?" },
  {
    from: "assistant",
    text: "Yes — Whitehall's in our regular service area, usually same-week scheduling.",
  },
];

export default function AIChatWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-50 md:bottom-8 md:right-8">
      {open && (
        <div className="mb-3 w-[calc(100vw-2.5rem)] max-w-sm overflow-hidden rounded-lg border border-concrete bg-white shadow-none">
          <div className="flex items-center justify-between bg-navy px-5 py-4">
            <p className="voice-label text-[12px] text-white">ClearView Assistant</p>
            <button
              type="button"
              aria-label="Close chat"
              onClick={() => setOpen(false)}
              className="flex h-8 w-8 items-center justify-center text-white/70 hover:text-white"
            >
              &times;
            </button>
          </div>
          <div className="flex max-h-[50vh] flex-col gap-3 overflow-y-auto p-5">
            {SCRIPT.map((message, i) => (
              <div
                key={i}
                className={`w-fit max-w-[85%] rounded-lg px-4 py-3 ${
                  message.from === "user" ? "self-end bg-navy text-white" : "bg-spray-tint text-navy"
                }`}
              >
                <p className="voice-body text-[14px] leading-relaxed">{message.text}</p>
              </div>
            ))}
          </div>
          <div className="border-t border-concrete p-3">
            <input
              type="text"
              disabled
              placeholder="Ask about pricing, availability..."
              className="w-full rounded-md border border-concrete bg-concrete/30 px-4 py-3 text-[14px] text-slate outline-none"
            />
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close AI assistant" : "Open AI assistant"}
        className="voice-label flex min-h-11 items-center gap-2 rounded-full bg-navy px-5 py-4 text-[12px] text-white transition-transform duration-300 ease-[var(--ease-mass)] active:scale-[0.98]"
      >
        <span
          className="h-2 w-2 rounded-full bg-spray"
          aria-hidden
        />
        {open ? "Close" : "Ask ClearView"}
      </button>
    </div>
  );
}
