import { useEffect, useState } from "react";

/**
 * Checks whether the current browser actually has at least one local TTS voice.
 * On some Linux desktops `window.speechSynthesis` exists but `getVoices()` is empty,
 * which would make an "Escuchar" button silently do nothing.
 */
export function hasCalmSpeechVoices(): boolean {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return false;
  }
  try {
    return window.speechSynthesis.getVoices().length > 0;
  } catch {
    return false;
  }
}

export function useSpeechAvailable(): boolean {
  const [available, setAvailable] = useState<boolean>(() => hasCalmSpeechVoices());

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }
    const update = () => setAvailable(hasCalmSpeechVoices());
    update();
    window.speechSynthesis.addEventListener?.("voiceschanged", update);
    return () => {
      window.speechSynthesis.removeEventListener?.("voiceschanged", update);
    };
  }, []);

  return available;
}

/**
 * Local browser-only Spanish speech helper for pre-readers (ages 2–5).
 * Speaks only on explicit button tap, never auto-plays, and makes zero network requests.
 */
export function speakCalmSpanish(text: string): boolean {
  if (!hasCalmSpeechVoices()) {
    return false;
  }
  const trimmed = text.trim();
  if (!trimmed) return false;

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(trimmed);
    utterance.lang = "es-ES";
    utterance.rate = 0.85;
    utterance.pitch = 1.02;
    const voices = window.speechSynthesis.getVoices();
    const spanishVoice = voices.find((v) => v.lang.toLowerCase().startsWith("es"));
    if (spanishVoice) utterance.voice = spanishVoice;
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    return false;
  }
}
