"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

const noop = () => () => {};
const hasSpeech = () => "speechSynthesis" in window;

/** Reads English text aloud with the browser's own voice (Web Speech API). */
export default function SpeakButton({ text, label = "تلفظ" }: { text: string; label?: string }) {
  // false on the server, true in browsers with speech synthesis
  const supported = useSyncExternalStore(noop, hasSpeech, () => false);
  const [speaking, setSpeaking] = useState(false);
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    return () => {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, []);

  if (!supported) return null;

  const speak = (rate: number) => {
    const synth = window.speechSynthesis;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = rate;
    const voice =
      synth.getVoices().find((v) => v.lang === "en-US" && /Google|Samantha|Natural/i.test(v.name)) ??
      synth.getVoices().find((v) => v.lang.startsWith("en"));
    if (voice) u.voice = voice;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    setSpeaking(true);
    synth.speak(u);
  };

  return (
    <span className="inline-flex items-center gap-2">
      <button
        type="button"
        onClick={() => speak(slow ? 0.6 : 0.9)}
        className="inline-flex items-center gap-1.5 rounded-full bg-[#1d6fc4] px-4 py-2 text-sm text-white transition hover:bg-[#185a9f]"
        aria-label={`${label}: ${text}`}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M11 5 6 9H2v6h4l5 4V5z" />
          {speaking ? <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" /> : <path d="M15.5 8.5a5 5 0 0 1 0 7" />}
        </svg>
        {label}
      </button>
      <label className="inline-flex cursor-pointer items-center gap-1 text-xs text-gray-600">
        <input type="checkbox" checked={slow} onChange={(e) => setSlow(e.target.checked)} className="accent-[#1d6fc4]" />
        آهسته
      </label>
    </span>
  );
}
